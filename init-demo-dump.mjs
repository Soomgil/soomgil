#!/usr/bin/env node
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const rootDir = dirname(fileURLToPath(import.meta.url));
const tempRoot = '/tmp/soomgil-demo-init';
const dbService = process.env.DB_SERVICE || 'mysql';
// 첫 실행은 백엔드 컴파일까지 기다리므로 넉넉하게 둔다.
const maxWaitSeconds = Number(process.env.SEED_WAIT_SECONDS || 1200);

const files = {
  demoDump: join(rootDir, 'backend', 'seeds', 'generated', 'soomgil_demo_dashboard_dump.mysql.sql'),
  verifier: join(rootDir, 'backend', 'seeds', 'v2', 'verify_demo_v2.sql'),
};

const env = {
  ...parseEnvFile(join(rootDir, '.env')),
  ...process.env,
};

// compose.yaml의 MYSQL_USER와 같은 고정 계정이다.
const dbUser = 'soomgil';
const dbName = env.DB_NAME || 'soomgil';

main();

function main() {
  if (process.argv.includes('--help') || process.argv.includes('-h')) {
    printHelp();
    return;
  }

  for (const [label, path] of Object.entries(files)) {
    if (!existsSync(path)) {
      fail(`Required ${label} path was not found: ${path}`);
    }
  }

  const compose = resolveComposeCommand();
  step('Starting MySQL');
  run(compose[0], [...compose.slice(1), '--profile', 'full', 'up', '-d', dbService]);
  const containerId = getDatabaseContainerId(compose);

  step('Waiting for MySQL to accept connections (the first run can take a few minutes)');
  waitUntil(
    () => queryScalar(containerId, 'SELECT 1') === '1',
    `MySQL did not become ready within ${maxWaitSeconds} seconds.`,
  );

  resetDatabase(compose, containerId);

  step('Starting backend to apply Flyway migrations');
  run(compose[0], [...compose.slice(1), '--profile', 'full', 'up', '--build', '-d', 'backend']);

  step('Waiting for backend Flyway migrations on the empty database');
  // 테이블 몇 개가 보이는 시점은 마이그레이션 '도중'일 수 있다.
  // 저장소의 V*.sql 개수만큼 성공 기록이 쌓일 때까지 기다려 덤프가 완성된 스키마에 들어가게 한다.
  const migrationCount = readdirSync(join(rootDir, 'backend', 'src', 'main', 'resources', 'db', 'migration')).filter((name) => /^V\d+__.*\.sql$/.test(name)).length;
  waitUntil(
    () => queryScalar(containerId, `SELECT COUNT(*) >= ${migrationCount} FROM flyway_schema_history WHERE success AND version IS NOT NULL`, dbName) === '1',
    `Flyway did not finish ${migrationCount} migrations within ${maxWaitSeconds} seconds. Check that the backend service finished starting.`,
  );

  stageSqlFiles(containerId);

  runSqlFile(containerId, `${tempRoot}/seeds/soomgil_demo_dashboard_dump.mysql.sql`, 'Applying complete dashboard demo dump');
  runSqlFile(containerId, `${tempRoot}/seeds/verify_demo_v2.sql`, 'Verifying demo v2 data invariants');

  console.log('');
  console.log('Done. The previous database was removed and the demo dump was loaded from scratch.');
}

function printHelp() {
  console.log(`Usage:
  node init-demo-dump.mjs

Prerequisite:
  Docker Desktop must be running.

WARNING:
  This command deletes every Soomgil database in the MySQL container before loading the demo dump.

Environment overrides:
  DB_SERVICE=mysql
  DB_NAME=soomgil
  SEED_WAIT_SECONDS=1200

Runs in order:
  1. Stop the backend service
  2. Drop all Soomgil databases and recreate DB_NAME
  3. Start the backend and wait for Flyway
  4. Apply backend/seeds/generated/soomgil_demo_dashboard_dump.mysql.sql
  5. Apply backend/seeds/v2/verify_demo_v2.sql (quality checks)`);
}

function resolveComposeCommand() {
  if (run('docker', ['compose', 'version'], { allowFailure: true, quiet: true }).status === 0) {
    return ['docker', 'compose'];
  }
  if (run('docker-compose', ['version'], { allowFailure: true, quiet: true }).status === 0) {
    return ['docker-compose'];
  }
  fail('Docker Compose was not found. Install Docker Compose v2 or docker-compose v1.');
}

function getDatabaseContainerId(compose) {
  const result = run(compose[0], [...compose.slice(1), 'ps', '-q', dbService], { capture: true, allowFailure: true });
  const containerId = result.stdout.trim();
  if (result.status !== 0 || !containerId) {
    fail(`MySQL service "${dbService}" is not running. Start the stack first: docker compose --profile full up --build -d`);
  }
  return containerId;
}

function resetDatabase(compose, containerId) {
  step(`Stopping backend before resetting database "${dbName}"`);
  run(compose[0], [...compose.slice(1), '--profile', 'full', 'stop', 'backend'], { allowFailure: true });

  // 도메인마다 데이터베이스가 따로 있다(auth, trip 등). 앱 계정에 보이는 것은 모두 숨길이 만든 것이다.
  const databases = runSql(containerId, "SELECT schema_name FROM information_schema.schemata WHERE schema_name NOT IN ('information_schema', 'performance_schema', 'mysql', 'sys')")
    .split(/\r?\n/)
    .filter(Boolean);
  step(`Dropping databases: ${databases.join(', ') || '(none)'}`);
  const statements = [...new Set([...databases, dbName])].map((name) => `DROP DATABASE IF EXISTS \`${name}\`;`);
  // 데이터베이스끼리 외래 키로 이어져 있어, 지우는 동안에는 이 연결에서만 검사를 끈다.
  runSql(containerId, `SET SESSION foreign_key_checks = 0; ${statements.join(' ')} CREATE DATABASE \`${dbName}\`;`);
}

function stageSqlFiles(containerId) {
  step('Staging SQL files inside the MySQL container');
  run('docker', ['exec', containerId, 'sh', '-c', `rm -rf ${tempRoot} && mkdir -p ${tempRoot}/seeds`]);

  dockerCp(files.demoDump, `${containerId}:${tempRoot}/seeds/soomgil_demo_dashboard_dump.mysql.sql`);
  dockerCp(files.verifier, `${containerId}:${tempRoot}/seeds/verify_demo_v2.sql`);
}

function dockerCp(source, destination) {
  run('docker', ['cp', source, destination]);
}

function runSqlFile(containerId, filePath, label) {
  step(label);
  run('docker', [
    'exec', containerId, 'sh', '-c',
    'MYSQL_PWD="$MYSQL_PASSWORD" exec mysql -h 127.0.0.1 -u "$1" --default-character-set=utf8mb4 --table "$2" < "$3"',
    'sh', dbUser, dbName, filePath,
  ]);
}

function runSql(containerId, sql, database = '', options = {}) {
  return run('docker', [
    'exec', containerId, 'sh', '-c',
    'MYSQL_PWD="$MYSQL_PASSWORD" exec mysql -h 127.0.0.1 -u "$1" --default-character-set=utf8mb4 -N -B -e "$2" $3',
    'sh', dbUser, sql, database,
  ], { capture: true, ...options }).stdout.trim();
}

function queryScalar(containerId, sql, database = '') {
  return runSql(containerId, sql, database, { allowFailure: true });
}

function waitUntil(predicate, errorMessage) {
  const startedAt = Date.now();
  while (Date.now() - startedAt < maxWaitSeconds * 1000) {
    if (predicate()) {
      return;
    }
    sleep(1000);
  }
  fail(errorMessage);
}

function sleep(milliseconds) {
  const until = Date.now() + milliseconds;
  while (Date.now() < until) {
    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, Math.min(100, until - Date.now()));
  }
}

function run(command, args, options = {}) {
  const result = spawnSync(command, args, {
    cwd: rootDir,
    env,
    encoding: 'utf8',
    stdio: options.capture || options.quiet ? ['ignore', 'pipe', 'pipe'] : 'inherit',
    shell: false,
  });

  if (result.error && result.error.code === 'ENOENT') {
    if (options.allowFailure) {
      return { status: 127, stdout: '', stderr: result.error.message };
    }
    fail(`Command not found: ${command}`);
  }

  const status = result.status ?? 1;
  if (status !== 0 && !options.allowFailure) {
    if (options.capture || options.quiet) {
      process.stderr.write(result.stderr || result.stdout || '');
    }
    fail(`Command failed: ${command} ${args.join(' ')}`);
  }

  return {
    status,
    stdout: result.stdout || '',
    stderr: result.stderr || '',
  };
}

function parseEnvFile(path) {
  if (!existsSync(path)) {
    return {};
  }

  const values = {};
  for (const rawLine of readFileSync(path, 'utf8').split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) {
      continue;
    }
    const match = line.match(/^([A-Za-z_][A-Za-z0-9_]*)=(.*)$/);
    if (!match) {
      continue;
    }
    values[match[1]] = stripEnvValue(match[2]);
  }
  return values;
}

function stripEnvValue(value) {
  const trimmed = value.trim();
  if ((trimmed.startsWith('"') && trimmed.endsWith('"')) || (trimmed.startsWith("'") && trimmed.endsWith("'"))) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

function step(message) {
  console.log(`\n==> ${message}`);
}

function fail(message) {
  console.error(`ERROR: ${message}`);
  process.exit(1);
}
