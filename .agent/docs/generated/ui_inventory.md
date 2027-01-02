# UI / 워크스페이스 인벤토리

이 문서는 `.agent/tools/build-ui-knowledge.mjs`가 상위 워크스페이스를 읽고, frontend가 active일 때 Vue UI까지 분석해 생성한 에이전트용 지도입니다.

## 워크스페이스

| 이름 | 타입 | 경로 | 상태 | 프레임워크 | 언어 | 요약 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| frontend | frontend | `frontend` | active | Vue | TypeScript | routes 17, pages 22, components 73 |
| backend | backend | `backend` | active | Spring Boot | - | active |

## Frontend

- package: `soomgil-frontend`
- language: TypeScript
- dependencies: `@stomp/stompjs`, `@svg-maps/south-korea`, `@tailwindcss/vite`, `axios`, `exifr`, `express`, `gsap`, `heic2any`, `html-to-image`, `mapbox-gl`, `pinia`, `qrcode`, `tailwindcss`, `three`, `vue`, `vue-router`
- devDependencies: `@playwright/test`, `@types/node`, `@types/qrcode`, `@types/three`, `@vitejs/plugin-vue`, `@vue/test-utils`, `@vue/tsconfig`, `jsdom`, `typescript`, `vite`, `vitest`, `vue-tsc`

### 라우트

| 경로 | 이름 | Page | 인증 | Guest only |
| :--- | :--- | :--- | :--- | :--- |
| `/preview/travel-pass` | Landing | `src/pages/LandingPage.vue` | 공개 | 아니오 |
| `/login` | Login | `src/pages/LoginPage.vue` | 공개 | 예 |
| `/register` | Register | `src/pages/RegisterPage.vue` | 공개 | 예 |
| `/verify-email` | VerifyEmail | `src/pages/VerifyEmailPage.vue` | 공개 | 예 |
| `/reset-password` | ResetPassword | `src/pages/ResetPasswordPage.vue` | 공개 | 아니오 |
| `/home` | Home | `src/pages/HomePage.vue` | 필요 | 아니오 |
| `/onboarding/preferences` | Home | `src/pages/SearchResultsPage.vue` | 필요 | 아니오 |
| `/my-trips` | MyTrips | `src/pages/MyTripsPage.vue` | 필요 | 아니오 |
| `/trip-invites/:inviteCode` | TripInviteAccept | `src/pages/TripInviteAcceptPage.vue` | 공개 | 아니오 |
| `/swipe` | Swipe | `src/pages/SwipePage.vue` | 필요 | 아니오 |
| `/trips/:tripId/swipe` | Route | `src/pages/RoutePage.vue` | 필요 | 아니오 |
| `/trips/:tripId/vote` | TripVote | `src/pages/CommunityPage.vue` | 공개 | 아니오 |
| `/community/feed` | Feed | `src/pages/MyPage.vue` | 필요 | 아니오 |
| `/mypage/:userId` | UserProfile | `src/pages/UserProfilePage.vue` | 공개 | 아니오 |
| `/settings` | Settings | `src/pages/SettingsPage.vue` | 필요 | 아니오 |
| `/admin/moderation` | AdminModeration | `src/pages/AdminModerationPage.vue` | 필요 | 아니오 |
| `/:pathMatch(.*)*` | NotFound | `src/pages/NotFoundPage.vue` | 공개 | 아니오 |

### Vue 모듈

#### frontend/src/app/App.vue

- 종류: component
- script: setup / ts
- headings: 없음
- forms: 0, images: 1
- asset refs: `@/assets/backgrounds/guest-farewell.jpg`
- classes: `app-layout`, `guest-farewell`, `service-footer`, `{`

#### frontend/src/components/auth/OAuthButtons.vue

- 종류: component
- script: setup / ts
- headings: 없음
- forms: 0, images: 0
- asset refs: `/images/oauth/kakao-login.png`
- classes: `google`, `google-provider-icon`, `google-provider-label`, `kakao`, `kakao-provider-icon`, `kakao-provider-label`, `oauth-provider-button`, `oauth-provider-stack`

#### frontend/src/components/common/BaseAvatar.vue

- 종류: component
- script: setup / ts
- headings: 없음
- forms: 0, images: 0
- asset refs: 없음
- classes: `[`

#### frontend/src/components/common/BaseBadge.vue

- 종류: component
- script: setup / ts
- headings: 없음
- forms: 0, images: 0
- asset refs: 없음
- classes: `[`

#### frontend/src/components/common/BaseButton.vue

- 종류: component
- script: setup / ts
- headings: 없음
- forms: 0, images: 0
- asset refs: 없음
- classes: `===`, `[`, `material-symbols-rounded`, `variant`

#### frontend/src/components/common/BaseCard.vue

- 종류: component
- script: setup / ts
- headings: 없음
- forms: 0, images: 0
- asset refs: 없음
- classes: `[`, `padding,`

#### frontend/src/components/common/BaseInput.vue

- 종류: component
- script: setup / ts
- headings: 없음
- forms: 0, images: 0
- asset refs: 없음
- classes: `bg-surface`, `bg-transparent`, `border`, `border-line`, `flex`, `flex-1`, `flex-col`, `focus-within:border-brand-violet`, `focus-within:ring-2`, `focus-within:ring-brand-violet/20`, `font-semibold`, `gap-1.5`, `gap-2`, `items-center`, `material-symbols-rounded`, `outline-none`, `placeholder:text-muted/60`, `px-4`, `py-3`, `rounded-2xl`, `text-[20px]`, `text-ink`, `text-muted`, `text-xs`, `transition-all`

#### frontend/src/components/common/BaseModal.vue

- 종류: component
- script: setup / ts
- headings: 없음
- forms: 0, images: 0
- asset refs: 없음
- classes: `absolute`, `backdrop-blur-sm`, `bg-ink/40`, `bg-surface`, `border`, `border-line`, `fixed`, `flex`, `inset-0`, `items-center`, `justify-center`, `max-w-lg`, `overflow-hidden`, `p-4`, `relative`, `rounded-3xl`, `shadow-[0_24px_64px_rgba(0,0,0,0.15)]`, `w-full`, `z-[2000]`

#### frontend/src/components/common/BaseToast.vue

- 종류: component
- script: setup / ts
- headings: 없음
- forms: 0, images: 0
- asset refs: 없음
- classes: ``toast-item--${toast.type}``, `material-symbols-rounded`, `toast-item`, `toast-stack`

#### frontend/src/components/common/ConfirmDialog.vue

- 종류: component
- script: setup / ts
- headings: h2 {{ title }}
- forms: 0, images: 0
- asset refs: 없음
- classes: `===`, `confirm-dialog`, `confirm-dialog__actions`, `confirm-dialog__backdrop`, `confirm-dialog__cancel`, `confirm-dialog__card`, `confirm-dialog__confirm`, `confirm-dialog__copy`, `dialog-actions`, `dialog-button`, `dialog-title`, `tone`

#### frontend/src/components/common/EmptyState.vue

- 종류: component
- script: setup / ts
- headings: h3 {{ title }}
- forms: 0, images: 0
- asset refs: 없음
- classes: `btn`, `empty-state`, `empty-state-action`, `empty-state-description`, `empty-state-icon`, `empty-state-title`, `flex`, `flex-col`, `items-center`, `justify-center`, `material-symbols-rounded`, `primary`, `px-6`, `py-20`, `text-center`

#### frontend/src/components/common/ErrorState.vue

- 종류: component
- script: setup / ts
- headings: 없음
- forms: 0, images: 0
- asset refs: 없음
- classes: `bg-brand-violet`, `flex`, `flex-col`, `font-bold`, `hover:bg-brand-violet/90`, `items-center`, `justify-center`, `material-symbols-rounded`, `mb-4`, `px-6`, `py-2`, `py-20`, `rounded-full`, `text-5xl`, `text-brand-rose`, `text-center`, `text-muted`, `text-sm`, `text-white`, `transition-colors`

#### frontend/src/components/common/ExpandableText.vue

- 종류: component
- script: setup / ts
- headings: 없음
- forms: 0, images: 0
- asset refs: 없음
- classes: `!open`, `clamped:`, `expandable-text`, `material-symbols-rounded`, `{`, `}`

#### frontend/src/components/common/FollowListModal.vue

- 종류: component
- script: setup / ts
- headings: h2 {{ title }}
- forms: 0, images: 0
- asset refs: 없음
- classes: `material-symbols-rounded`, `story-overlay`, `story-overlay-backdrop`, `story-overlay-close`, `story-overlay-panel`

#### frontend/src/components/common/LoadingState.vue

- 종류: component
- script: classic / js
- headings: 없음
- forms: 0, images: 0
- asset refs: 없음
- classes: `animate-spin`, `border-3`, `border-line`, `border-t-brand-violet`, `flex`, `h-8`, `items-center`, `justify-center`, `py-20`, `rounded-full`, `w-8`

#### frontend/src/components/common/ProfileImage.vue

- 종류: component
- script: setup / ts
- headings: 없음
- forms: 0, images: 1
- asset refs: 없음
- classes: `profile-image`, `profile-initial`

#### frontend/src/components/common/SheetHandle.vue

- 종류: component
- script: setup / ts
- headings: 없음
- forms: 0, images: 0
- asset refs: 없음
- classes: `sidebar-sheet-handle`

#### frontend/src/components/community/PopularStoryCarousel.vue

- 종류: component
- script: setup / ts
- headings: h3 {{ story.title }}
- forms: 0, images: 2
- asset refs: 없음
- classes: `===`, `active`, `album-scenery`, `byline`, `cover-story`, `entry`, `expanded`, `feature-caption`, `featured-photo`, `featured-polaroid`, `featured-summary`, `index`, `index-label`, `list-author`, `material-symbols-rounded`, `mini-print`, `photo-caption`, `popular-carousel`, `portrait`, `position`, `selected:`, `story-index`, `toggle-index`, `{`, `}`

#### frontend/src/components/community/StoryCard.vue

- 종류: component
- script: setup / ts
- headings: h3 {{ story.title }}
- forms: 0, images: 1
- asset refs: 없음
- classes: `aspect-[4/3]`, `bg-brand-violet`, `bg-surface`, `bg-surface-2`, `border`, `border-line`, `duration-500`, `flex`, `flex-col`, `font-bold`, `font-semibold`, `gap-1`, `gap-2`, `gap-3`, `group`, `group-hover:scale-105`, `h-6`, `h-full`, `hover:border-brand-violet/20`, `hover:shadow-[0_12px_32px_rgba(0,102,255,0.08)]`, `items-center`, `justify-center`, `leading-snug`, `line-clamp-2`, `material-symbols-rounded`, `mb-2`, `ml-auto`, `mt-3`, `object-cover`, `overflow-hidden`

#### frontend/src/components/community/StoryDetailOverlay.vue

- 종류: component
- script: setup / ts
- headings: h3 {{ adjacentDragStory.title }}, h3 {{ visibleStory.title }}
- forms: 0, images: 2
- asset refs: 없음
- classes: `active:`, `carousel-btn`, `feed-drag-preview`, `feed-layout`, `feed-photo-count`, `feed-photo-nav`, `material-symbols-rounded`, `next`, `next-btn`, `note-avatar`, `prev`, `prev-btn`, `reader-author`, `reader-bar`, `reader-tags`, `report-link`, `story-action-bar`, `story-body`, `story-detail-panel`, `story-feed`, `story-feed-window`, `story-heart-button`, `story-like-button`, `story-overlay`, `story-overlay-backdrop`, `story-overlay-panel`, `story-post`, `story-post-head`, `story-post-photo-frame`, `story-post-photo-img`

#### frontend/src/components/community/StoryPostPreview.vue

- 종류: component
- script: setup / ts
- headings: h3 {{ title }}
- forms: 0, images: 1
- asset refs: 없음
- classes: `carousel-btn`, `fc-avatar`, `feed-photo-count`, `feed-photo-nav`, `material-symbols-rounded`, `next`, `next-btn`, `prev`, `prev-btn`, `story-action-bar`, `story-author`, `story-body`, `story-comment-count`, `story-like-button`, `story-post-head`, `story-post-head-row`, `story-post-photo-frame`, `story-post-photo-img`, `story-post-photo-placeholder`, `story-post-preview`, `story-preview-location`, `story-preview-summary`, `story-report-btn`, `tag`, `tag-row`

#### frontend/src/components/community/StoryReactionIcon.vue

- 종류: component
- script: setup / ts
- headings: 없음
- forms: 0, images: 0
- asset refs: 없음
- classes: `reaction-icon`

#### frontend/src/components/community/StoryWriteModal.vue

- 종류: component
- script: setup / ts
- headings: h1 edit_note {{ isEditMode ? '여행기 수정' : '여행기 쓰기' }}
- forms: 1, images: 0
- asset refs: 없음
- classes: `<=`, `completionCount}`, `done:`, `isEditMode`, `material-symbols-rounded`, `progress-track`, `selectedTrip`, `story-overlay`, `story-overlay-backdrop`, `story-overlay-panel`, `story-write-close`, `story-write-editor`, `story-write-form`, `story-write-header`, `story-write-header__meta`, `story-write-panel`, `story-write-progress`, `story-write-workspace`, `write-section`, `write-section__heading`, `write-section__number`, `writer-tabs`, `{`, `{done:n`, `||`, `}`

#### frontend/src/components/home/FilmIntro.vue

- 종류: component
- script: setup / ts
- headings: h2 {{spread.title}}, h1 다음 추억은 어디서 만들까요?
- forms: 0, images: 3
- asset refs: `@/assets/backgrounds/album-start.jpg`, `@/assets/film/anniversary.jpg`, `@/assets/film/breakfast.jpg`, `@/assets/film/couple.jpg`, `@/assets/film/family.jpg`, `@/assets/film/friends.jpg`, `@/assets/film/landing-paper.jpg`, `@/assets/film/leaves.jpg`, `@/assets/film/ordinary.jpg`, `@/assets/film/parents.jpg`, `@/assets/film/petals.jpg`, `@/assets/film/room-map-phone.webp`, `@/assets/film/room-map.webp`, `@/assets/film/snow.jpg`, `@/assets/film/solo.jpg`, `@/assets/film/summer-coast.jpg`, `@/assets/film/traces.jpg`, `@/assets/film/valley.jpg`, `@/assets/film/walks.jpg`, `@/assets/images/soomgil.svg`
- classes: `album-action`, `album-scroll`, `chapter`, `close-print`, `copy`, `exposure`, `film`, `film-brand`, `film-frame`, `film-print`, `finale`, `negative`, `next-actions`, `reel`, `screen`, `scroll-hint`, `sequence`, `stage`, `start-trip`, `track`, `{landscape:shot.wide}`, `{screen:shot.screen}`, `{wide:prints[index]?.wide}`

#### frontend/src/components/home/GuestQuizPrompt.vue

- 종류: component
- script: setup / ts
- headings: h2 로그인 전에 검사한 결과를 내 계정에 저장할까요?
- forms: 0, images: 1
- asset refs: 없음
- classes: `choices`, `close`, `guest-quiz`

#### frontend/src/components/home/HomeDiscovery.vue

- 종류: component
- script: setup / ts
- headings: h2 추천 여행지, h2 여행자들의 이야기
- forms: 0, images: 1
- asset refs: 없음
- classes: `avatar`, `cover`, `discovery`, `home-place-card`, `home-stories`, `home-story-card`, `material-symbols-rounded`, `places`, `retry`, `section-heading`, `status`, `stories`, `story-info`

#### frontend/src/components/home/HomeFilm.vue

- 종류: component
- script: setup / ts
- headings: 없음
- forms: 0, images: 1
- asset refs: 없음
- classes: `art`, `controls`, `disableZoom`, `film`, `hidden`, `material-symbols-rounded`, `paused`, `paused:`, `still:`, `{`, `||`, `}`

#### frontend/src/components/home/HomeGallery.vue

- 종류: component
- script: setup / ts
- headings: h2 오늘의 숨길
- forms: 0, images: 2
- asset refs: 없음
- classes: `caption`, `controls`, `film-playback`, `frame`, `gallery-grid`, `home-artwork-title`, `home-photo-status`, `looping`, `material-symbols-rounded`, `section-heading`, `strip`, `viewer`, `{`, `}`

#### frontend/src/components/home/PassportIssue.vue

- 종류: component
- script: setup / ts
- headings: 없음
- forms: 0, images: 0
- asset refs: `@/assets/backgrounds/pass-scenes.jpg`
- classes: 없음

#### frontend/src/components/home/TicketIcon.vue

- 종류: component
- script: setup / ts
- headings: 없음
- forms: 0, images: 0
- asset refs: 없음
- classes: 없음

#### frontend/src/components/home/TravelGallery.vue

- 종류: component
- script: setup / ts
- headings: h1 {{mine.quote}}
- forms: 0, images: 3
- asset refs: `@/assets/backgrounds/soomgil-busan-dusk.webp`, `@/assets/images/soomgil.svg`, `@/assets/stickers/travel/camera.png`, `@/assets/stickers/travel/check.png`, `@/assets/stickers/travel/heart.png`, `@/assets/stickers/travel/star.png`
- classes: `brand`, `buddy`, `coast`, `copy`, `dusk`, `glints`, `join`, `label`, `material-symbols-rounded`, `pin`, `point`, `quote`, `story`, `tag`, `world`, `{friend:mate===s,other:mine&&mine!==s&&mate!==s}`, `{paired:mine}`

#### frontend/src/components/home/TravelTest.vue

- 종류: component
- script: setup / ts
- headings: h2 {{invitationCard?.name??(invited?companionNames[invited.code]:'')}}
- forms: 0, images: 2
- asset refs: `/travel-quiz/passport-seals.jpg`, `@/assets/backgrounds/film-pass-friends.jpg`, `@/assets/backgrounds/pass-scenes.jpg`
- classes: `album-action`, `album-link`, `close`, `invite`, `invite-art`, `invite-copy`, `invite-from`, `invite-line`, `invite-next`, `invite-story`, `legacy`, `portraits`, `primary`, `print`, `quiz-link`, `quiz-v5`, `ticket-view`, `top`, `travel-test`, `{journey:[`, `{letter:step===`, `{ready:printFile}`

#### frontend/src/components/itinerary/RouteTransportPanel.vue

- 종류: component
- script: setup / ts
- headings: 없음
- forms: 0, images: 0
- asset refs: 없음
- classes: `material-symbols-rounded`, `route-meta`, `route-name`, `saved-route`, `saved-routes`, `transport-heading`, `transport-options`, `transport-panel`, `unverified`

#### frontend/src/components/layout/AppFooter.vue

- 종류: component
- script: setup / ts
- headings: 없음
- forms: 0, images: 1
- asset refs: `@/assets/images/soomgil.svg`
- classes: `app-footer`, `app-footer-brand`, `app-footer-inner`

#### frontend/src/components/layout/AppHeader.vue

- 종류: component
- script: setup / ts
- headings: 없음
- forms: 0, images: 1
- asset refs: `@/assets/images/soomgil.svg`
- classes: `===`, `[`, `active:`, `activeNavKey`, `app-header-brand-logo`, `brand`, `item.key`, `nav`, `{`, `}`

#### frontend/src/components/layout/AppShell.vue

- 종류: component
- script: setup / ts
- headings: 없음
- forms: 0, images: 0
- asset refs: 없음
- classes: `flex`, `flex-1`, `flex-col`, `min-h-screen`, `{`

#### frontend/src/components/layout/HeaderIcon.vue

- 종류: component
- script: setup / ts
- headings: 없음
- forms: 0, images: 0
- asset refs: 없음
- classes: `name`

#### frontend/src/components/layout/InkWashBackdrop.vue

- 종류: component
- script: setup / ts
- headings: 없음
- forms: 0, images: 0
- asset refs: 없음
- classes: `paper-grain`

#### frontend/src/components/layout/TravelCompanion.vue

- 종류: component
- script: setup / ts
- headings: 없음
- forms: 0, images: 0
- asset refs: `@/assets/backgrounds/face-bite.jpg`, `@/assets/backgrounds/face-rest.jpg`, `@/assets/backgrounds/face-snap.jpg`, `@/assets/backgrounds/face-trek.jpg`
- classes: `companion`, `purpose`, `||`

#### frontend/src/components/map/MapDrawingOverlay.vue

- 종류: component
- script: setup / ts
- headings: 없음
- forms: 0, images: 0
- asset refs: 없음
- classes: `===`, `editable,`, `erasing:`, `map-drawing-overlay`, `map-drawing-stroke`, `selected:`, `stroke-hit`, `tool`, `{`

#### frontend/src/components/map/MapObjectOverlay.vue

- 종류: component
- script: setup / ts
- headings: 없음
- forms: 0, images: 0
- asset refs: 없음
- classes: `(item.drawing.label?.length`, `0)`, `60`, `>`, `??`, `dense:`, `map-object`, `map-object-handle`, `map-object-hitbox`, `map-object-image`, `map-object-lock-mask`, `map-object-overlay`, `map-object-placeholder`, `map-object-rotation-handle`, `map-object-rotation-line`, `map-object-selection`, `map-object-sticker`, `pin-note-text`, `{`, `}`

#### frontend/src/components/map/MapTasteControl.vue

- 종류: component
- script: setup / ts
- headings: h4 누구의 취향을 볼까요?
- forms: 0, images: 0
- asset refs: 없음
- classes: `active:`, `enabled`, `map-taste-control`, `material-symbols-rounded`, `taste-common`, `taste-description`, `taste-members`, `taste-panel`, `taste-reload`, `taste-scope`, `taste-switch`, `taste-switch-row`, `taste-tab-indicator`, `taste-tabs`, `taste-toggle`, `{`, `}`

#### frontend/src/components/map/MapboxItineraryMap.vue

- 종류: component
- script: setup / ts
- headings: 없음
- forms: 0, images: 0
- asset refs: 없음
- classes: `btn`, `ghost`, `itinerary-map`, `itinerary-map__canvas`, `itinerary-map__error`

#### frontend/src/components/map/WorkspaceIcon.vue

- 종류: component
- script: setup / ts
- headings: 없음
- forms: 0, images: 0
- asset refs: 없음
- classes: `workspace-icon`

#### frontend/src/components/mypage/ArchiveDialog.vue

- 종류: component
- script: setup / ts
- headings: h2 {{ stories?'auto_stories':'star' }} {{ stories?'내 여행기':'꼭 가고 싶은 장소' }}
- forms: 1, images: 0
- asset refs: 없음
- classes: `2}`, `<=`, `archive`, `archive-list`, `archive-panel`, `count`, `material-symbols-rounded`, `row`, `tiles`, `{few:`, `{journal:stories}`

#### frontend/src/components/mypage/LikedPlacesModal.vue

- 종류: component
- script: setup / ts
- headings: h3 {{ place.placeName }}
- forms: 0, images: 1
- asset refs: 없음
- classes: `material-symbols-rounded`, `mypage-place-card`, `place-desc-text`, `place-image-placeholder`, `place-img-wrap`, `place-info-wrap`, `place-region-category`, `place-super-like-btn`, `place-tag-pill`, `place-tag-row`, `place-title-h3`, `{`

#### frontend/src/components/mypage/MyStoriesModal.vue

- 종류: component
- script: setup / ts
- headings: h3 {{ story.title }}
- forms: 0, images: 0
- asset refs: 없음
- classes: `place-info-wrap`, `place-region-category`, `place-tag-row`, `place-title-h3`, `reactions`, `story-tile`

#### frontend/src/components/mypage/MyStoryDetailModal.vue

- 종류: component
- script: setup / ts
- headings: h2 {{ post.title }}, h3 {{ formatUiText("댓글 {0}", "{0} comments", [post.commentCount]) }}
- forms: 0, images: 1
- asset refs: 없음
- classes: `btn`, `eyebrow`, `ghost`, `material-symbols-rounded`, `muted`, `my-story-body`, `my-story-comment`, `my-story-comments`, `my-story-detail`, `my-story-gallery`, `my-story-head`, `my-story-state`, `my-story-state--error`, `my-story-tags`, `story-overlay`, `story-overlay-backdrop`, `story-overlay-close`, `story-overlay-panel`

#### frontend/src/components/mypage/StoryCover.vue

- 종류: component
- script: setup / ts
- headings: 없음
- forms: 0, images: 1
- asset refs: 없음
- classes: `material-symbols-rounded`, `no-photo`, `story-cover`

#### frontend/src/components/mypage/StoryReactions.vue

- 종류: component
- script: setup / ts
- headings: 없음
- forms: 0, images: 0
- asset refs: 없음
- classes: `sr-only`, `story-reactions`

#### frontend/src/components/mypage/TravelFootprints.vue

- 종류: component
- script: setup / ts
- headings: h2 여행 발자취, h3 {{ saved.length ? saved.length+'개 지역을 다녀왔어요' : readOnly ? '아직 방문 기록이 없어요' : '첫 번째 스탬프를 찍어보세요' }}, h2 {{ readOnly ? '여행 스탬프' : '방문 기록' }}
- forms: 0, images: 2
- asset refs: `/stamps/${active}.webp`, `/stamps/${id}.webp`
- classes: `!saved.includes(id),`, `===`, `book`, `choices`, `collection`, `id`, `imprint`, `imprint:`, `map-legend`, `material-symbols-rounded`, `next-row`, `primary`, `saved.includes(p.id)`, `stamp-preview`, `stamp-window`, `stamps`, `unvisited:`, `visited`, `visited:`, `{`, `}`

#### frontend/src/components/onboarding/MapSectionTour.vue

- 종류: component
- script: setup / ts
- headings: h2 {{ step.title }}
- forms: 0, images: 0
- asset refs: 없음
- classes: `===`, `active:`, `index`, `map-tour`, `map-tour-actions`, `map-tour-backdrop`, `map-tour-card`, `map-tour-footer`, `map-tour-next`, `map-tour-previous`, `map-tour-progress`, `map-tour-spotlight`, `map-tour-topline`, `material-symbols-rounded`, `stepIndex`, `{`, `}`

#### frontend/src/components/onboarding/SwipeIntroTour.vue

- 종류: component
- script: setup / ts
- headings: h2 {{ step.title }}
- forms: 0, images: 0
- asset refs: 없음
- classes: `===`, `active:`, `index`, `material-symbols-rounded`, `stepIndex`, `swipe-tour`, `swipe-tour-actions`, `swipe-tour-backdrop`, `swipe-tour-card`, `swipe-tour-footer`, `swipe-tour-next`, `swipe-tour-previous`, `swipe-tour-progress`, `swipe-tour-spotlight`, `swipe-tour-topline`, `{`, `}`

#### frontend/src/components/onboarding/TripTasteCard.vue

- 종류: component
- script: setup / ts
- headings: 없음
- forms: 0, images: 0
- asset refs: 없음
- classes: ``is-${view}``, `dialog-button`, `dialog-close`, `is-primary`, `material-symbols-rounded`, `taste-actions`, `taste-card`, `taste-chip`, `taste-done`

#### frontend/src/components/place/PlaceDiscoveryPanel.vue

- 종류: component
- script: setup / ts
- headings: 없음
- forms: 1, images: 1
- asset refs: 없음
- classes: `discovery-copy`, `discovery-match-icon`, `discovery-match-label`, `discovery-match-pill`, `discovery-match-row`, `discovery-match-value`, `discovery-members`, `discovery-meta`, `discovery-panel`, `discovery-reason`, `discovery-reason--standalone`, `discovery-reload`, `discovery-result`, `discovery-results`, `discovery-scheduled`, `discovery-spinner`, `discovery-state`, `discovery-state--error`, `discovery-tabs`, `discovery-thumb`, `full-heart`, `material-symbols-rounded`, `planner-place-search`, `saved-more`, `search-summary`

#### frontend/src/components/swipe/PlaceSwipeCard.vue

- 종류: component
- script: setup / ts
- headings: h3 {{ place.placeName }}
- forms: 0, images: 1
- asset refs: 없음
- classes: `absolute`, `aspect-[3/4]`, `backdrop-blur-sm`, `bg-gradient-to-t`, `bg-white/20`, `bottom-0`, `cursor-grab`, `flex`, `font-black`, `font-semibold`, `from-black/70`, `gap-2`, `h-full`, `inset-0`, `leading-tight`, `left-0`, `max-w-[380px]`, `mb-3`, `mt-1`, `object-cover`, `overflow-hidden`, `p-6`, `px-2.5`, `py-0.5`, `relative`, `right-0`, `rounded-[32px]`, `rounded-full`, `select-none`, `shadow-[0_20px_60px_rgba(0,0,0,0.12)]`

#### frontend/src/components/swipe/SwipeActionBar.vue

- 종류: component
- script: setup / ts
- headings: 없음
- forms: 0, images: 0
- asset refs: 없음
- classes: `bg-white`, `border-2`, `border-brand-rose/30`, `border-brand-violet/30`, `border-brand-yellow/30`, `flex`, `gap-5`, `h-14`, `h-16`, `hover:border-brand-rose`, `hover:border-brand-violet`, `hover:border-brand-yellow`, `hover:scale-110`, `items-center`, `justify-center`, `material-symbols-rounded`, `rounded-full`, `shadow-lg`, `text-2xl`, `text-3xl`, `text-brand-rose`, `text-brand-violet`, `text-brand-yellow`, `transition-all`, `w-14`, `w-16`

#### frontend/src/components/trip/BoardingPassCard.vue

- 종류: component
- script: setup / ts
- headings: h2 {{ trip.title }}, h2 {{ trip.title }}
- forms: 0, images: 2
- asset refs: `/soomgil-mark.svg`
- classes: `airport-code`, `boarding-pass-card`, `boarding-pass-card--placeholder`, `bottom`, `city-name`, `d-day-badge`, `dashed-line`, `departure`, `destination`, `detail-item`, `label`, `line`, `logo-image`, `logo-text`, `material-symbols-rounded`, `plane-mark`, `punch-hole`, `route-path`, `route-point`, `stub-actions`, `stub-date-info`, `stub-date-label`, `stub-detail-btn`, `stub-export-btn`, `stub-header`, `stub-kicker-row`, `stub-qr-panel`, `stub-role-badge`, `stub-route-code`, `stub-ticket-badges`

#### frontend/src/components/trip/LegalRegionCombobox.vue

- 종류: component
- script: setup / ts
- headings: 없음
- forms: 0, images: 0
- asset refs: 없음
- classes: `===`, `active:`, `activeIndex`, `field`, `index`, `is-error`, `legal-region-combobox`, `legal-region-input-wrap`, `legal-region-option`, `legal-region-options`, `legal-region-search-icon`, `legal-region-spinner`, `legal-region-state`, `material-symbols-rounded`, `{`, `}`

#### frontend/src/components/trip/TripAccessModal.vue

- 종류: component
- script: setup / ts
- headings: h2 {{ isOwner ? '멤버 및 초대 관리' : '여행 멤버' }}, h3 멤버, h3 초대 코드
- forms: 0, images: 0
- asset refs: 없음
- classes: `access-content`, `access-error`, `access-header`, `access-list`, `access-list__body`, `access-modal`, `access-overlay`, `access-section`, `access-section__head`, `btn`, `compact`, `danger`, `eyebrow`, `icon-btn`, `invite-actions`, `invite-list`, `material-symbols-rounded`, `member-avatar`, `primary`, `text-action`

#### frontend/src/components/trip/TripCard.vue

- 종류: component
- script: setup / ts
- headings: h3 {{ trip.title }}
- forms: 0, images: 0
- asset refs: 없음
- classes: `-space-x-1.5`, `bg-center`, `bg-cover`, `bg-surface`, `border`, `border-line`, `flex`, `flex-1`, `font-bold`, `gap-4`, `h-16`, `hover:border-brand-violet/30`, `hover:shadow-[0_8px_24px_rgba(0,102,255,0.06)]`, `items-center`, `material-symbols-rounded`, `min-w-0`, `mt-0.5`, `mt-2`, `p-4`, `rounded-2xl`, `rounded-xl`, `shrink-0`, `text-ink`, `text-left`, `text-muted`, `text-xs`, `transition-all`, `truncate`, `w-16`, `w-full`

#### frontend/src/components/trip/TripDateRangeDialog.vue

- 종류: component
- script: setup / ts
- headings: h3 여행 기간 선택
- forms: 0, images: 0
- asset refs: 없음
- classes: `?`, `inline`, `range-apply`, `range-clear`, `range-close`, `range-dialog`, `range-fields`, `range-grid`, `range-month`, `range-weekday`, `{outside:day.outside,endpoint:day.value===start||day.value===end,between:start&&end&&day.value>start&&day.value<end}`

#### frontend/src/components/trip/TripPeriodPicker.vue

- 종류: component
- script: setup / ts
- headings: 없음
- forms: 0, images: 0
- asset refs: 없음
- classes: `material-symbols-rounded`, `period-calendar`, `period-card-copy`, `trip-period-card`

#### frontend/src/components/trip/TripSettingsButton.vue

- 종류: component
- script: setup / ts
- headings: 없음
- forms: 0, images: 0
- asset refs: 없음
- classes: ``trip-settings-button--${variant}``, `material-symbols-rounded`, `trip-settings-button`, `trip-settings-button__label`

#### frontend/src/components/trip/TripSettingsModal.vue

- 종류: component
- script: setup / ts
- headings: h3 여행 관리, h4 초대 링크
- forms: 1, images: 0
- asset refs: 없음
- classes: `===`, `active:`, `activeTab`, `dialog-close`, `dialog-head`, `dialog-text-button`, `dialog-title`, `field`, `invite-meta`, `invite-url`, `is-danger`, `material-symbols-rounded`, `modal-overlay`, `open,`, `settings-body`, `settings-delete`, `settings-field`, `settings-form`, `settings-members`, `settings-notice`, `settings-tabs`, `show:`, `trip-settings-card`, `trip-settings-overlay`, `{`

#### frontend/src/components/voting/OwnerVoteSetupPanel.vue

- 종류: component
- script: setup / ts
- headings: h1 새 투표
- forms: 0, images: 0
- asset refs: 없음
- classes: `dialog-button`, `dialog-head`, `dialog-title`, `is-primary`, `material-symbols-rounded`, `vote-setup`, `vote-setup__chip`, `vote-setup__chip-remove`, `vote-setup__chips`, `vote-setup__cta`, `vote-setup__destination`, `vote-setup__error`, `vote-setup__footer`, `vote-setup__header`, `vote-setup__hint`, `vote-setup__hint--warn`, `vote-setup__panel`, `vote-setup__quantity`, `vote-setup__row`, `vote-setup__row--question`, `vote-setup__row--regions`, `vote-setup__row-copy`, `vote-setup__stepper`, `vote-setup__title`

#### frontend/src/components/voting/TripVoteFlow.vue

- 종류: component
- script: setup / ts
- headings: h2 투표 전에 내 취향을 고를까요?
- forms: 0, images: 0
- asset refs: 없음
- classes: `dialog-actions`, `dialog-button`, `dialog-head`, `dialog-title`, `is-primary`, `material-symbols-rounded`, `page-with-hero`, `section`, `trip-vote`, `trip-vote__back`, `trip-vote__idle`, `trip-vote__panel`, `vote-return`, `{`

#### frontend/src/components/voting/VoteCandidateDeck.vue

- 종류: component
- script: setup / ts
- headings: h3 {{ current.name ?? '이름 미상' }}
- forms: 0, images: 2
- asset refs: 없음
- classes: `material-symbols-rounded`, `vote-deck`, `vote-deck__add`, `vote-deck__address`, `vote-deck__caption`, `vote-deck__category`, `vote-deck__controls`, `vote-deck__count`, `vote-deck__counter`, `vote-deck__label`, `vote-deck__name`, `vote-deck__nav`, `vote-deck__nav--next`, `vote-deck__nav--prev`, `vote-deck__photo`, `vote-deck__photo--empty`, `vote-deck__scrim`, `vote-deck__slide`, `vote-deck__stage`, `vote-deck__stepper`, `vote-deck__thumb`, `vote-deck__thumb-badge`, `vote-deck__thumbs`, `{`

#### frontend/src/components/voting/VotePostcards.vue

- 종류: component
- script: setup / ts
- headings: 없음
- forms: 0, images: 1
- asset refs: 없음
- classes: `fallback`, `heart`, `material-symbols-rounded`, `postcards`, `print`

#### frontend/src/components/voting/VoteResultMapOverlay.vue

- 종류: component
- script: setup / ts
- headings: h2 투표가 끝났어요!
- forms: 0, images: 1
- asset refs: 없음
- classes: `material-symbols-rounded`, `vote-map-overlay`, `vote-map-overlay__backdrop`, `vote-map-overlay__card`, `vote-map-overlay__count`, `vote-map-overlay__cta`, `vote-map-overlay__icon`, `vote-map-overlay__item`, `vote-map-overlay__lead`, `vote-map-overlay__list`, `vote-map-overlay__name`, `vote-map-overlay__rank`, `vote-map-overlay__thumb`, `vote-map-overlay__thumb--empty`, `vote-map-overlay__title`

#### frontend/src/components/voting/VoteResultPanel.vue

- 종류: component
- script: setup / ts
- headings: h2 {{ rows.length ? '함께 고른 여행지를 확인해보세요' : '투표 결과' }}
- forms: 0, images: 1
- asset refs: 없음
- classes: `material-symbols-rounded`, `row.selected,`, `selected:`, `sr-only`, `vote-result`, `vote-result__all`, `vote-result__body`, `vote-result__count`, `vote-result__empty`, `vote-result__header`, `vote-result__list`, `vote-result__media`, `vote-result__name`, `vote-result__rank`, `vote-result__row`, `vote-result__selected`, `vote-result__tools`, `{`

#### frontend/src/components/voting/VoteStickerCart.vue

- 종류: component
- script: setup / ts
- headings: h2 내가 고른 곳 {{ rows.length }}
- forms: 0, images: 0
- asset refs: 없음
- classes: `material-symbols-rounded`, `vote-cart`, `vote-cart__empty`, `vote-cart__header`, `vote-cart__remaining`, `vote-cart__reset`, `vote-cart__title`, `vote-cart__total`, `vote-cart__undo`

#### frontend/src/components/voting/VoteSummary.vue

- 종류: component
- script: setup / ts
- headings: 없음
- forms: 0, images: 0
- asset refs: 없음
- classes: `vote-summary`

#### frontend/src/pages/AdminModerationPage.vue

- 종류: page
- script: setup / ts
- headings: h1 신고 및 모더레이션, h2 최근 조치 이력
- forms: 0, images: 0
- asset refs: 없음
- classes: `bg-brand-violet`, `bg-red-50`, `bg-surface`, `block`, `border`, `border-line`, `flex`, `flex-wrap`, `font-black`, `font-bold`, `gap-2`, `gap-3`, `gap-4`, `grid`, `items-center`, `justify-between`, `max-w-5xl`, `mb-12`, `mb-4`, `mb-6`, `mb-8`, `mt-1`, `mx-auto`, `my-3`, `p-4`, `p-5`, `px-3`, `px-4`, `px-6`, `py-12`

#### frontend/src/pages/CommunityPage.vue

- 종류: page
- script: setup / ts
- headings: h1 {{ tr('여행 이야기', 'Travel stories') }}, h2 {{ tr('여행기 둘러보기', 'Explore stories') }}, h3 {{ story.title }}
- forms: 0, images: 1
- asset refs: 없음
- classes: `===`, `active:`, `album-cover`, `album-stories`, `community-content-container`, `community-empty`, `community-page`, `community-pagination`, `community-paper`, `currentPage`, `filled:searchQuery`, `latest-stories-header`, `latest-stories-section`, `latest-stories-title`, `material-symbols-rounded`, `mobile-compose`, `muted`, `page`, `pg-arrow`, `pg-btn`, `pg-num`, `section`, `small`, `stat-label`, `story-card-grid`, `story-compose`, `story-photo-placeholder`, `story-search-controls`, `story-search-field`, `story-sort`

#### frontend/src/pages/HomePage.vue

- 종류: page
- script: setup / ts
- headings: h1 어디로 떠나고 싶나요?
- forms: 1, images: 1
- asset refs: `@/assets/backgrounds/taste-prints.jpg`, `@/assets/film/couple.jpg`, `@/assets/film/family.jpg`, `@/assets/film/friends.jpg`, `@/assets/film/petals.jpg`, `@/assets/film/solo.jpg`, `@/assets/film/white-album.jpg`
- classes: `album-link`, `album-links`, `clippings`, `destination`, `home-content`, `home-hero`, `home-search`, `home-search-history`, `home-search-history-heading`, `home-search-position`, `home-sections`, `home-width`, `material-symbols-rounded`, `paper-search`, `paper-search-field`, `paper-search-input`, `paper-search-submit`, `travel-spread`

#### frontend/src/pages/LandingPage.vue

- 종류: page
- script: setup / ts
- headings: 없음
- forms: 0, images: 0
- asset refs: `@/assets/backgrounds/album-quiz.jpg`
- classes: `album-action`, `immersive`, `passport-preview`, `try-quiz`

#### frontend/src/pages/LoginPage.vue

- 종류: page
- script: setup / ts
- headings: h1 {{ t('login.hero') }}, h2 {{ t('auth.login') }}
- forms: 1, images: 0
- asset refs: 없음
- classes: `auth-check`, `auth-feedback-slot`, `auth-field-wrap`, `auth-form-head`, `auth-form-options`, `auth-submit-error`, `auth-success-message`, `auth-switch`, `divider`, `field`, `guest`, `guest-form`, `guest-submit`, `illustration`, `login`, `material-symbols-rounded`, `muted`, `small`, `ticket`

#### frontend/src/pages/MyPage.vue

- 종류: page
- script: setup / ts
- headings: h1 {{ displayName }} 님, h2 나의 여행 취향, h3 {{ companionName }}, h2 꼭 가고 싶은 장소, h3 {{ place.placeName }}, h2 내 여행기
- forms: 0, images: 3
- asset refs: 없음
- classes: `actions`, `activity-label`, `bars`, `copy`, `cover`, `default-photo`, `empty`, `glass`, `heading`, `identity`, `material-symbols-rounded`, `mypage-more-link`, `mypage-story-magazine-item`, `pages`, `passport`, `photo-button`, `photos`, `profile-bottom-col`, `profile-pass`, `signature`, `star`, `stories`, `story-magazine-title`, `story-meta`, `story-overlay`, `story-overlay-backdrop`, `story-overlay-close`, `story-overlay-panel`, `taste`, `taste-tags`

#### frontend/src/pages/MyTripsPage.vue

- 종류: page
- script: setup / ts
- headings: h1 내 여행, h3 {{ trip.title }}, h3 새 여행 만들기
- forms: 1, images: 1
- asset refs: 없음
- classes: `===`, `[getStatusCls(trip),`, `active`, `active:`, `activeFilter`, `album-cover`, `album-trips`, `app-shell`, `btn`, `createModal.isOpen.value`, `dialog-actions`, `dialog-button`, `dialog-close`, `dialog-head`, `dialog-title`, `field`, `filter.value`, `form-label`, `form-label-text`, `getTripStatus(trip)`, `is-primary`, `material-symbols-rounded`, `modal-card`, `modal-overlay`, `my-trips-dashboard`, `my-trips-timeline`, `my-trips-timeline-wrapper`, `primary`, `show:`, `timeline-card`

#### frontend/src/pages/NotFoundPage.vue

- 종류: page
- script: setup / ts
- headings: h1 {{ tr('페이지를 찾을 수 없습니다', 'Page not found') }}
- forms: 0, images: 1
- asset refs: `@/assets/backgrounds/arrival-lost.jpg`
- classes: `error-code`, `flex`, `items-center`, `justify-center`, `mb-8`, `missing-page`, `mt-2`, `mt-4`, `px-6`, `return-home`, `text-center`, `text-muted`, `travel-print`

#### frontend/src/pages/OAuthCallbackPage.vue

- 종류: page
- script: setup / ts
- headings: h1 {{ tr('로그인 처리 중...', 'Processing login...') }}, h1 {{ tr('로그인 실패', 'Login failed') }}
- forms: 0, images: 1
- asset refs: `@/assets/backgrounds/arrival-oauth.jpg`
- classes: `app-shell`, `arrival-card`, `arrival-form`, `arrival-page`, `auth-main-action`, `btn`, `material-symbols-rounded`, `muted`, `oauth-callback-state`, `oauth-spinner`, `primary`, `small`, `travel-print`

#### frontend/src/pages/RegisterPage.vue

- 종류: page
- script: setup / ts
- headings: h1 {{ t('register.hero') }}, h2 {{ isOAuthOnboarding ? '가입 완료' : t('auth.register') }}
- forms: 1, images: 0
- asset refs: 없음
- classes: `auth-back-to-login`, `auth-form-head`, `guest`, `guest-form`, `illustration`, `material-symbols-rounded`, `register`, `ticket`

#### frontend/src/pages/ResetPasswordPage.vue

- 종류: page
- script: setup / ts
- headings: h2 {{ tr('비밀번호 재설정', 'Reset password') }}
- forms: 1, images: 1
- asset refs: `@/assets/backgrounds/arrival-reset.jpg`
- classes: `===`, `active:`, `auth-back-to-login`, `auth-field-wrap`, `auth-form-head`, `field`, `guest`, `guest-form`, `guest-submit`, `material-symbols-rounded`, `muted`, `reset`, `reset-progress`, `small`, `step`, `ticket`, `travel-print`, `{`

#### frontend/src/pages/RoutePage.vue

- 종류: page
- script: setup / ts
- headings: h3 주변 여행지 {{ routeNearbyPlaces.length }}곳, h1 {{ trip.title }}
- forms: 0, images: 2
- asset refs: `@/assets/images/ai-profile.png`
- classes: `===`, `[`, `avatar-img`, `avatar-presence-badge`, `avatar-tooltip`, `avatar-tooltip-status`, `avatars`, `avatars-group`, `full-screen`, `map-more-button`, `map-more-menu`, `map-theme-button`, `map-theme-control`, `map-theme-popover`, `map-theme-swatch`, `map-tour-help-button`, `mapTheme`, `material-symbols-rounded`, `members-count`, `members-count-tooltip`, `members-count-tooltip__member`, `members-count-tooltip__status`, `members-count-with-tooltip`, `nearby-list-toggle`, `nearby-menu`, `nearby-results`, `route-back-link`, `route-page-section`, `section`, `selected:`

#### frontend/src/pages/SearchResultsPage.vue

- 종류: page
- script: setup / ts
- headings: h1 {{ searchHeading }}, h3 최근 검색어, h2 어디로 떠나볼까요?, h2 place 장소 {{ visiblePlaces.length }}, h3 {{ place.name }}, h2 luggage 내 여행 {{ visibleTrips.length }}
- forms: 1, images: 3
- asset refs: 없음
- classes: `===`, `?`, `active:`, `activeTab`, `avatar`, `explorer`, `filters`, `finder`, `finder-clear`, `finder-field`, `finder-icon`, `finder-input`, `finder-submit`, `hasQuery`, `keywords`, `material-symbols-rounded`, `region`, `search-body`, `search-card`, `search-card--place`, `search-card--post`, `search-card--trip`, `search-card--user`, `search-card-author`, `search-card-body`, `search-card-eyebrow`, `search-card-meta`, `search-card-thumb`, `search-card-thumb--avatar`, `search-card-title`

#### frontend/src/pages/SettingsPage.vue

- 종류: page
- script: setup / ts
- headings: h1 {{ t('settings.title') }}, h2 {{ t('settings.environment') }}, h2 {{ t('settings.account') }}
- forms: 0, images: 0
- asset refs: `@/assets/backgrounds/settings-1x.webp`, `@/assets/backgrounds/settings-2x.webp`, `@/assets/backgrounds/settings-3x.webp`
- classes: `animate-spin`, `btn`, `bullet-icon`, `danger-action-btn`, `danger-bullet-item`, `error-status`, `loading-spinner-wrap`, `loading-text`, `material-symbols-rounded`, `pref-head-icon`, `pref-head-icon--orange`, `pref-head-icon--violet`, `pref-head-title-group`, `pref-heading`, `pref-panel`, `pref-panel--danger`, `pref-panel--unified`, `pref-panel__head`, `pref-switch-control`, `pref-switch-track`, `preferences`, `primary`, `settings-actions-buttons`, `settings-actions-status`, `settings-cards-group`, `settings-danger-action`, `settings-danger-bullet-list`, `settings-danger-row`, `settings-item-card`, `settings-item-card--toggle`

#### frontend/src/pages/SwipeActions.vue

- 종류: page
- script: setup / ts
- headings: 없음
- forms: 0, images: 0
- asset refs: 없음
- classes: `action-label`, `action-row`, `pick-disc`

#### frontend/src/pages/SwipeBurst.vue

- 종류: page
- script: setup / ts
- headings: 없음
- forms: 0, images: 0
- asset refs: 없음
- classes: `bit`, `gust`, `main`, `pick-burst`, `wind`

#### frontend/src/pages/SwipeCollection.vue

- 종류: page
- script: setup / ts
- headings: h1 취향 수집
- forms: 0, images: 0
- asset refs: 없음
- classes: `album-cover`, `album-taste`, `breakdown`, `collection-title`, `meter`, `tags`, `theme`

#### frontend/src/pages/SwipeIcon.vue

- 종류: page
- script: setup / ts
- headings: 없음
- forms: 0, images: 0
- asset refs: 없음
- classes: `pick-icon`

#### frontend/src/pages/SwipePage.vue

- 종류: page
- script: setup / ts
- headings: 없음
- forms: 0, images: 0
- asset refs: 없음
- classes: `===`, `album-side`, `boarding`, `collection-help`, `material-symbols-rounded`, `shown:`, `shownView`, `side`, `side-close`, `swipe-discovery`, `{`

#### frontend/src/pages/TripInviteAcceptPage.vue

- 종류: page
- script: setup / ts
- headings: h1 {{ problemContent.title }}
- forms: 0, images: 0
- asset refs: 없음
- classes: `app-shell`, `dialog-button`, `invite-actions`, `invite-lead`, `invite-page`, `invite-shell`, `invite-status`, `invite-symbol`, `is-primary`, `material-symbols-rounded`

#### frontend/src/pages/UserProfilePage.vue

- 종류: page
- script: setup / ts
- headings: h1 {{ user.displayName }}, h2 비공개 프로필입니다, h2 여행 취향, h3 {{ travelPreferences.styles[0]?.label }}, h2 슈퍼라이크한 장소, h3 {{ place.placeName }}
- forms: 0, images: 2
- asset refs: 없음
- classes: `actions`, `activity-label`, `bars`, `copy`, `cover`, `empty`, `follow`, `heading`, `identity`, `locked`, `material-symbols-rounded`, `mypage-story-magazine-item`, `pages`, `passport`, `photo-button`, `photos`, `profile-back`, `profile-pass`, `signature`, `stories`, `story-meta`, `taste`, `taste-tags`, `visitor`

#### frontend/src/pages/VerifyEmailPage.vue

- 종류: page
- script: setup / ts
- headings: h1 {{ tr('이메일 인증이 완료됐어요', 'Email verified') }}, h1 {{ submitting ? tr('이메일 인증 중…', 'Verifying email…') : tr('인증 메일을 확인해주세요', 'Check your verification email') }}
- forms: 1, images: 1
- asset refs: `@/assets/backgrounds/arrival-verify.jpg`
- classes: `app-shell`, `arrival-card`, `arrival-form`, `arrival-page`, `auth-field-wrap`, `auth-form-head`, `auth-main-action`, `auth-submit-error`, `auth-success-message`, `btn`, `email-login-link`, `email-recipient`, `email-resend-button`, `email-verification-actions`, `email-verification-card`, `email-verification-description`, `email-verification-form`, `email-verification-kicker`, `field`, `ghost`, `material-symbols-rounded`, `muted`, `oauth-callback-state`, `primary`, `small`, `travel-print`, `verification-note`, `verification-progress`, `verification-token-fallback`

### Styles

#### frontend/src/styles/account-theme.css

- Tailwind import: 없음
- tokens: `--blue`, `--ink`, `--line`, `--muted`, `--violet`
- animations: 없음

#### frontend/src/styles/archive-tile.css

- Tailwind import: 없음
- tokens: 없음
- animations: 없음

#### frontend/src/styles/arrival.css

- Tailwind import: 없음
- tokens: 없음
- animations: 없음

#### frontend/src/styles/community-discovery.css

- Tailwind import: 없음
- tokens: 없음
- animations: 없음

#### frontend/src/styles/community-reader.css

- Tailwind import: 없음
- tokens: `--edge`, `--heart-color`, `--reader-ink`, `--sky`
- animations: 없음

#### frontend/src/styles/dialog.css

- Tailwind import: 없음
- tokens: `--dialog-control`, `--dialog-control-radius`, `--dialog-radius`, `--dialog-shadow`, `--dialog-space`
- animations: 없음

#### frontend/src/styles/editorial-banner.css

- Tailwind import: 없음
- tokens: `--action-blue`, `--action-blue-hover`, `--album-body`, `--album-edge`, `--album-ink`, `--album-page-title`, `--album-paper`, `--album-section-title`, `--album-serif`, `--album-shadow`, `--banner-inset`, `--button-radius`, `--card-heading`, `--card-radius`, `--cover-row`, `--footer-space`, `--grid-space`, `--image-radius`, `--page-max`, `--page-space`, `--page-width`, `--print-frame`, `--print-tone`, `--section-space`, `--text-note`, `--text-secondary`, `--toolbar-gap`, `--ui-button`
- animations: 없음

#### frontend/src/styles/guest.css

- Tailwind import: 없음
- tokens: `--accent`, `--crop`, `--guest-art`, `--ink`, `--sky`
- animations: `arrival`

#### frontend/src/styles/main.css

- Tailwind import: 있음
- tokens: `--action-blue`, `--action-blue-hover`, `--color-bg`, `--color-brand-blue`, `--color-brand-cyan`, `--color-brand-lavender`, `--color-brand-rose`, `--color-brand-violet`, `--color-brand-yellow`, `--color-glass`, `--color-ink`, `--color-line`, `--color-muted`, `--color-surface`, `--color-surface-2`, `--font-sans`, `--page-hero-bottom-space`, `--page-hero-top-space`, `--search-box-bg`, `--search-box-border`, `--search-box-focus`, `--search-box-height`, `--search-box-radius`, `--search-box-shadow`, `--settings-modal-width`
- animations: 없음

#### frontend/src/styles/my-trips.css

- Tailwind import: 없음
- tokens: `--ink`, `--line`, `--muted`
- animations: 없음

#### frontend/src/styles/mypage.css

- Tailwind import: 없음
- tokens: 없음
- animations: `floatY`, `headlightFlicker`, `mypageFadeIn`, `pinPulse`, `shine`, `smokeFloat`, `tagWiggle`, `vanDrive`

#### frontend/src/styles/original.css

- Tailwind import: 없음
- tokens: `--bg`, `--blue`, `--cyan`, `--day-color`, `--day-color-bg`, `--day-color-border`, `--detailbar-gap`, `--detailbar-offset`, `--detailbar-width`, `--feed-list-height`, `--feed-panel-offset`, `--font-sans`, `--glint`, `--ink`, `--lavender`, `--line`, `--muted`, `--rose`, `--shadow`, `--sidebar-width`, `--soft-shadow`, `--surface`, `--surface-2`, `--violet`, `--yellow`
- animations: `activeDotPop`, `aiGlowAnimation`, `clickParticleFade`, `fadeInUp`, `likeEmojiFloat`, `likeParticleBurst`, `likeParticleTrail`, `mic-pulse`, `nopeEmojiFloat`, `nopeParticleBurst`, `nopeParticleTrail`, `popover-in`, `pulseSpark`, `routeBurstDot`, `routeBurstGlint`, `routeBurstPin`, `scrollArrowBounce`, `scrollLineMove`, `superlikeEmojiFloat`, `superlikeParticleBurst`, `superlikeParticleTrail`, `swipeFingerAnimNew`, `swipeParticleFade`, `swipeRippleAnim`, `swipeUpAnim`, `typingBounce`, `wave-bounce`

#### frontend/src/styles/paper-search.css

- Tailwind import: 없음
- tokens: 없음
- animations: 없음

#### frontend/src/styles/passport.css

- Tailwind import: 없음
- tokens: `--accent`, `--action-blue`, `--action-blue-hover`, `--paper`, `--scene`, `--serif`
- animations: `arrive`

#### frontend/src/styles/route-planner.css

- Tailwind import: 없음
- tokens: `--full`, `--icon-color`, `--min`, `--road`, `--route-accent`, `--route-accent-rgb`, `--sheet-height`, `--tool-inactive-color`, `--violet`
- animations: `guide-show`, `place-photo-in`, `planner-content-in`, `thinking-pulse`

#### frontend/src/styles/route-sky-theme.css

- Tailwind import: 없음
- tokens: `--bg`, `--blue`, `--ink`, `--line`, `--muted`, `--surface`, `--surface-2`, `--violet`
- animations: 없음

#### frontend/src/styles/scroll-explore.css

- Tailwind import: 없음
- tokens: `--bg`, `--blue`, `--glass`, `--ink`, `--line`, `--muted`, `--rose`, `--shadow`, `--surface`, `--violet`
- animations: `marquee`, `scroll-wheel`

#### frontend/src/styles/search-discovery.css

- Tailwind import: 없음
- tokens: 없음
- animations: `detail-in`, `reveal`

#### frontend/src/styles/story-detail-theme.css

- Tailwind import: 없음
- tokens: `--blue`, `--ink`, `--line`, `--muted`, `--surface-2`, `--violet`
- animations: `story-heart-float`, `story-heart-pop`

#### frontend/src/styles/travel-page-actions.css

- Tailwind import: 없음
- tokens: `--action-border`, `--action-soft`
- animations: 없음

## 하네스 사용법

- 구조 변경 후 `npm --prefix .agent run harness:index`로 재생성합니다.
- `npm --prefix .agent run harness:check`는 워크스페이스 경계를 확인하고, frontend가 active일 때 라우트, 빌드, SPA smoke까지 확인합니다.

