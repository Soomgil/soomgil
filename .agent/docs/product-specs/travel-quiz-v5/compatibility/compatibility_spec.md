# 여행 궁합 콘텐츠 설계

상태: 6단계(전체 조합 검증과 개선)까지 완료. 데이터는 [compatibility.json](compatibility.json) 1.1.0이고, 검증 내역은 [검토 문서](compatibility_review.md)에 있습니다. 화면에도 연결했습니다(5절).

## 1. 분석에서 정한 것

- 네 동물은 "무엇에 시간을 쓰고 싶은가"가 다르고, MBTI는 "그걸 어떻게 하는가"가 다릅니다. 그래서 궁합도 동물이 장소와 사건을, MBTI가 행동을 정합니다.
- 확정된 카드는 MBTI 설명이 아니라 한 장면(수건 직무, 냅킨 간판, 종이 티켓)으로 웃깁니다. 궁합 문구도 그 소품을 이어받아야 같은 캐릭터로 읽힙니다.
- 문구마다 실제로 드러나는 글자가 다릅니다. 예: "친구 접시에서 오이를 빼 주고"는 F, "종이 티켓을 한 번 더 세고"는 S나 J. 문구마다 이 글자를 적어 두고 어떤 장면을 고를지에 씁니다. 이 지정은 제가 문구를 읽고 판단한 값입니다.
- 초대 링크에는 부 성향과 점수가 없으므로 결과 ID 두 개만 씁니다.

## 2. 방식 비교

| 방식 | 장점 | 문제 | 판단 |
| --- | --- | --- | --- |
| A. 2,080개 완성형 | 조합마다 맞춤 | 사람이 다 읽고 고치기 어렵고, 양을 채우다 비슷한 농담이 반복됨 | 탈락 |
| B. 성향 10 + MBTI 136 결합 | 양이 적음 | MBTI 글이 여행 성향을 몰라 두 글이 따로 놂 | 탈락 |
| C. 성향 10 + MBTI 특성 + 상황 문구 + 전용 | 유연함 | 성향 글이 10종이라 친구 여러 명과 비교하면 금방 겹침 | 일부 채택 |
| **D. 장면 칸 + 캐릭터 문구 + 전용** | 한 칸이 처음부터 "동물 × 동물 × 글자"로 쓰여 이어 붙인 티가 적음 | 칸 안의 모든 조합에 맞는지 검사해야 함 | **추천** |

## 3. 추천 구조 (D)

| 층 | 단위 | 들어가는 글 | 분량 |
| --- | --- | --- | --- |
| 주 장면 | 성향쌍 × 글자쌍 | 제목, 태그, 속도가 달라질 때, 약속, 추천 방식 | 140칸 |
| 좋은 장면 | 성향쌍 × 글자쌍 | 잘 맞는 순간 | 142칸 |
| 캐릭터 문구 | 캐릭터 64 × 상대 성향 4 | 한 줄 요약의 절, 대사 | 256칸, 칸마다 2종 |
| 전용 | 결과 ID 쌍 | 위 글 중 바꿀 것만 | 같은 캐릭터끼리 64쌍 + 승인된 대표 조합 17쌍 |

칸 수는 아래 규칙으로 2,080쌍을 모두 돌려 실제로 쓰이는 칸만 센 값입니다.

### 고르는 규칙

1. 두 ID를 정해진 순서(TREK, BITE, SNAP, REST, 그다음 MBTI)로 놓습니다. 그래서 A×B와 B×A가 같습니다.
2. 주 장면의 글자와 두 사람의 문구를 함께 고릅니다. 요약에 나오는 행동이 그 글자를 실제로 보여 주는 조합이 먼저이고, 조건이 같으면 두 사람의 글자가 다른 쪽을 고릅니다. 제목과 요약이 같은 이야기를 하게 하려는 규칙입니다.
3. 좋은 장면은 남은 글자 중 두 사람이 같은 글자에서 고릅니다. 같은 글자가 없으면 남은 글자에서 고릅니다.
4. 후보가 여럿이면 두 ID로 계산한 고정 번호로 고릅니다. 무작위와 실행 중 LLM 호출이 없어 같은 조합은 늘 같습니다.
5. 전용 글이 있으면 그 항목만 덮어씁니다.
6. 대사는 앞 캐릭터가 제안하고 뒤 캐릭터가 대답하는 순서를 지킵니다. 화면에서는 순서를 바꾸지 말고 각 대사에 "나"와 "친구" 표시만 바꿔 붙입니다. 요약문은 동물 이름으로 쓰므로 바꿀 필요가 없습니다.

이 규칙에서 주 장면은 S/N 664, T/F 567, J/P 469, E/I 380쌍으로 나뉩니다. 계획형과 즉흥형 이야기로 쏠리지 않습니다.

### 쓰는 규칙

- 주 장면에는 그 칸의 글자가 보장하는 행동만 씁니다. `TREK-TREK:TT`에 "둘 다 앞장선다"를 쓰면 INTP 두 명에게 틀립니다.
- 대사는 상대가 누구든 대답이 되게 씁니다. 순서가 앞인 캐릭터는 제안, 뒤인 캐릭터는 반응입니다.
- 요약 25~50자, 제목 8~16자. 확률, 점수, "최고의 궁합"은 쓰지 않습니다.
- 한쪽만 고치라는 약속은 쓰지 않습니다.
- 캐릭터 문구는 절과 대사의 번호를 맞춥니다. 1번 절이 텐트 이야기면 1번 대사도 텐트 이야기여야 합니다.

### 데이터 모양

| 항목 | 내용 |
| --- | --- |
| `scenes` | `titles`, `tags`, `clash`, `rule`, `plan`. 140칸 |
| `good` | 잘 맞는 순간. 142칸 |
| `voices` | 캐릭터 → 상대 성향 → `clauses` 2개, `says` 2개, 각 절이 보여 주는 MBTI 글자 `fits` 2개. 성향이 같으면 뒤 자리에 쓰는 `endClauses`, `replies`도 2개씩 |
| `special` | `ID\|ID` → 같은 캐릭터끼리 64쌍은 `title`, `line`, `says`. 승인된 대표 조합 17쌍은 모든 항목 |

제목은 125칸에 3종, 11칸에 2종, 2칸에 1종입니다. 제목이 빈 2칸은 같은 캐릭터끼리만 써서 전용 글에 제목이 있습니다. 규칙에서 쓰이지 않는 칸은 데이터에 넣지 않았습니다. `fits`를 바꾸거나 캐릭터를 더하면 새 칸이 필요할 수 있으니 4절의 검사를 다시 돌립니다.

ESTJ는 같은 성향 안에서 늘 앞자리, INFP는 늘 뒷자리라서 일부 문구는 지금 규칙에서 쓰이지 않습니다. 순서를 바꾸거나 캐릭터를 더할 때 빈칸이 생기지 않게 같은 모양으로 채워 두었습니다.

### 참고 코드

화면 코드 `matchup.ts`가 이 계산을 그대로 옮긴 것입니다.

```js
const traits = ['TREK', 'BITE', 'SNAP', 'REST']
const axes = ['EI', 'SN', 'TF', 'JP']
const subject = { TREK: '수달은', BITE: '토끼는', SNAP: '햄스터는', REST: '물범은' }
const index = (id) => traits.indexOf(id.slice(5)) * 16 + axes.reduce((n, axis, i) => n * 2 + axis.indexOf(id[i]), 0)

function compare(data, me, friend) {
  const [a, b] = [me, friend].sort((x, y) => index(x) - index(y))
  const [ia, ib, ta, tb] = [index(a), index(b), a.slice(5), b.slice(5)]
  const [A, B] = [data.voices[a][tb], data.voices[b][ta]]
  const floor = Math.floor
  const cell = (i) => {
    const letters = [a[i], b[i]]
    if (ta === tb) letters.sort((x, y) => axes[i].indexOf(x) - axes[i].indexOf(y))
    return `${ta}-${tb}:${letters.join('')}`
  }

  // 1. 두 사람의 문구가 실제로 보여 주는 글자와 가장 잘 맞는 (글자, 문구, 문구)를 고른다
  const options = [0, 1, 2, 3].flatMap((i) => [0, 1].flatMap((va) => [0, 1].map((vb) => ({
    i, va, vb,
    score: (A.fits[va].includes(a[i]) + B.fits[vb].includes(b[i])) * 2 + (a[i] !== b[i]),
  }))))
  const top = Math.max(...options.map((o) => o.score))
  const best = options.filter((o) => o.score === top)
  const letters = [...new Set(best.map((o) => o.i))]
  const main = letters[(ia * 7 + ib * 3 + floor(ia / 16) * 5) % letters.length]
  const lines = best.filter((o) => o.i === main)
  const { va, vb } = lines[(floor(ia / 2) + ib * 3 + ia) % lines.length]

  // 2. 잘 맞는 순간은 남은 글자 중 두 사람이 같은 글자에서 먼저 고른다
  const others = [0, 1, 2, 3].filter((i) => i !== main)
  const same = others.filter((i) => a[i] === b[i])
  const pool = same.length ? same : others
  const good = data.good[cell(pool[floor((ia * 7 + ib * 3) / 3) % pool.length])]

  // 3. 전용 글이 있으면 그 항목만 덮어쓴다
  const { titles = [], ...scene } = data.scenes[cell(main)] ?? {}
  const who = (trait) => (ta === tb ? '한 명은' : subject[trait])
  const result = {
    ...scene,
    good,
    title: titles[(ia * 5 + ib * 11) % titles.length],
    line: `${who(ta)} ${A.clauses[va]}, ${who(tb)} ${(B.endClauses ?? B.clauses)[vb]}.`,
    says: [A.says[va], (B.replies ?? B.says)[vb]],
    ...data.special[`${a}|${b}`],
  }

  // says는 대화 순서(제안 → 대답)를 지키고, 누가 말했는지만 붙인다
  return { ...result, says: result.says.map((line, i) => ({ id: [a, b][i], mine: i === (a === me ? 0 : 1), line })) }
}
```

캐릭터를 더하면 `voices`만, 성향을 더하면 새 성향쌍의 칸만 추가합니다.

## 4. 전체 검사 방법

- 64 × 64 = 4,096개 입력을 모두 만들어 빈 값, 없는 칸, A×B와 B×A의 차이, 대사 주인 뒤바뀜을 검사합니다.
- 제목, 요약, 설명의 글자 수와 완전히 같은 문장, 앞부분이 같은 문장을 셉니다.
- 칸마다 그 칸을 쓰는 모든 MBTI를 뽑아 글자가 보장하지 않는 행동이 있는지 읽습니다.
- 캐릭터 문구는 성향쌍마다 표본을 뽑아 대화가 이어지는지 사람이 읽습니다.

## 5. 화면 연결

- 화면은 `frontend/src/components/home/matchups.json`을 씁니다. 이 폴더의 `compatibility.json`과 같은 파일이니, 글을 고치면 두 파일을 함께 바꿉니다.
- 고르는 규칙은 `matchup.ts`에 있고 참고 코드와 같습니다. 4절의 전체 입력 검사는 `matchup.test.ts`가 합니다.
- 데이터가 커서(압축 약 61KB) MBTI가 담긴 친구 초대 링크로 들어왔거나 친구 없이 미리 보기를 연 사람만 내려받습니다.
- MBTI가 없는 예전 초대, MBTI를 고르지 않은 미리 보기, 내려받기에 실패한 경우에는 `frontend/src/components/home/compatibility.json`의 성향쌍 10개 글을 보여 줍니다.
