> Historical implementation notes. These entries describe earlier states and may conflict with the current implementation. Read PROGRESS.md and PROJECT_BRIEF.md for the current source of truth.

# Progress — November 2, 2026

## Completed

1. Inspected the empty existing repository and preserved the GitHub origin. Established the editorial ink/paper/lime direction, architecture and centralized content model.
2. Initialized React 19 + Vite 7 + Tailwind 4; added GSAP/ScrollTrigger, Motion and Lucide. Dependency installation and production compilation passed.
3. Completed full-viewport hero, mobile composition, category links, desktop/mobile navigation and original vector festival marks. AI-generated concert concept art is optimized and visibly labeled.
4. Implemented all 26 requested events (9 sports, 13 cultural/activities, 4 technical), searchable category lists, keyboard tabs and reusable accessible event dialog. Dialog supports multiple images, all detail fields, two coordinators and real contacts when supplied. Missing fields have intentional coming-soon states.
5. Completed About, three-day schedule, confirmed Annual Day highlight, gallery placeholder, partners announcement state, contact/registration announcement and footer. Calendar exports confirmed January 28–30 dates only.
6. Added GSAP entrance/reveal/parallax with cleanup, Motion category/dialog transitions, reduced-motion handling, lazy event-dialog chunk, image optimization, keyboard/focus controls and mobile layouts.
7. Production build and data integrity checks passed. Browser QA passed with installed Chromium. Prepared Vercel configuration and Sites static deployment manifest.

## Verification

- `npm run check`: PASS. All 26 events, unique IDs, exact primary categories/counts, detail schema, confirmed dates, empty unconfirmed schedule.
- `npm run build`: PASS. Initial build compiled 1,995 modules; event dialog emitted separately. No build/lint phase is claimed where none exists; no lint command is configured.
- Browser: category switching/search, keyboard tab Home behavior, native modal opening, Tab containment, Escape closing and focus restoration: PASS.
- Browser: Annual Day schedule state, ICS download and mobile navigation: PASS.
- Browser: no horizontal overflow at 360, 390, 768, 1024, 1440 and 1920px: PASS.
- Browser: no runtime errors in the exercised flows; desktop/mobile screenshots visually reviewed.
- Normal-motion browser pass: hero entrance, scroll navigation, category transition and lazy dialog transition passed without runtime errors.
- Fixed during QA: platform-dependent decorative glyphs replaced with SVG marks; explicit modal Tab containment added.
- Production bundle: about 490KB JS before gzip (about 166KB gzip), plus lazy dialog. Hero WebP about 138KB desktop / 45KB mobile.

## Deployment and source status

- Published successfully as an owner-private Sites preview: https://udbhav-2k27-vjit.arcaneharp16.chatgpt.site
- Deployed application source commit: `88e2c692d9b89151177e2c68a1ab4a80ed1aed63`.
- Application source pushed to `main` at https://github.com/chvarshith25-bit/Udbhav. This final progress-log update follows as a documentation-only commit; application source is unchanged.
- Sites uses a separate deployment mirror; GitHub remains the canonical repository for Codex and Antigravity.
- No feature implementation remains in progress. Organizer content and broader device review remain in NEXT_STEPS.md.

## Known bugs and verification limits

No known functional bugs in exercised flows. Browser checks used Chromium on Linux with both reduced and normal motion; Safari, Firefox, assistive-technology review, slower physical devices and a full motion performance audit remain to be done. No official event imagery was supplied to test real per-event image compositions. Sites helper scripts are absent from this environment; source synchronization and archive packaging use standard Git/tar instead.

## Pending assets

Organizer-approved real hero, gallery and event photography; any event videos. The supplied VJIT logo is integrated in the header; concert visual is disclosed AI-generated concept art. Partners/sponsors remain unannounced.

## Pending event information

For every event: approved descriptions/rules, location, date assignment, start/end times, both coordinator names/phones, WhatsApp registration URL, contact phone and email. Detailed schedule, Annual Day programme and any confirmed performers are not supplied. No unsupported claims or arbitrary contact destinations were added.

## Header logo update

Replaced the top-right VJIT text with a WebP logo prepared from the supplied reference. The complete red/navy/black lockup appears on white, with responsive desktop/mobile sizing and descriptive alt text. Build and event integrity checks passed; header layout checked in Chromium at mobile, tablet and desktop widths.

## Logo theme refinement

Removed the white logo plate and adapted the existing artwork to a restrained light monochrome treatment using an SVG alpha mask. Source artwork remains unchanged. Increased visible logo sizing slightly for legibility, keeping mobile menu spacing. Build/data checks and responsive Chromium header checks pass.

## Logo color restoration

Restored the supplied red/navy/black artwork inside the existing transparent alpha mask. The white background stays removed; header sizing and placement are unchanged. Production build and event checks pass.

## Multi-page navigation and cinematic transitions

- Homepage now renders only its full-viewport hero. Desktop layouts fit normal and short viewports without vertical scrolling; mobile/very short screens retain a minimum accessible content height.
- Added React Router and separate Home, Sports, Cultural and Technical page components. Category entry points and category navigation use real URLs, not section anchors. Event data and all 26 events remain unchanged.
- Preserved About, Schedule/Annual Day, Gallery and Contact/Partners as separate routes. Existing logo/color treatment is retained.
- Added a reusable GSAP transition provider: diagonal lime Sports wipe, opposing Cultural curtains and staggered Technical panels. Old route stays mounted until fully covered; new route commits before uncovering. Normal transitions take roughly one second.
- Added synchronous duplicate-click protection, history interruption handling, eager route readiness, heading focus, polite navigation announcements, reduced-motion immediate navigation, error/unknown-route fallbacks, GSAP cleanup and a recovery timer for stale overlays/locks.
- Added SPA deployment rewrites and split GSAP/Motion into cacheable bundles. The main application bundle is about 283KB before gzip; GSAP about 114KB and Motion about 136KB.
- `npm run check` and `npm run build`: PASS. Chromium route tests: PASS for category counts, direct entry/reload, all three transition themes, Back/Forward, rapid repeated clicks, interrupted history navigation, keyboard/focus, search/dialogs, retained information pages, reduced motion and mobile navigation. Four desktop size checks confirm no hero overlap and no homepage scrolling. No runtime errors or stale scroll locks in exercised flows.
- Safari/Firefox, screen-reader review, physical-device motion performance and official event content remain pending. The latest publication result is recorded in the chat; earlier deployment commit IDs above describe previous versions.
- Final stable-layout pass: all four main routes at 360, 390, 768, 1024, 1440 and 1920px showed no horizontal overflow. The homepage fits a 900px viewport at every tested width. Desktop additionally fits 1440×900, 1366×768, 1024×600 and 844×390 without overlapping its category controls.

## Cinematic opening — THE BIRTH OF UDHBHAV

- Added reusable IntroController, FestivalIntro and IntroSequence modules. Original 3.2-second spark → three converging energy lines → clipped UDHBHAV / 2K27 reveal → measured wordmark-to-homepage handoff. The existing homepage design, category pages and their transition choreography are unchanged.
- Homepage initializes behind a fixed overlay; only its usual entrance is suppressed for the intro-owned mount. No new dependencies, video, WebGL or audio. GSAP context cleanup restores the homepage's original inline styles.
- SessionStorage started/complete states prevent remount, category-return and same-session refresh replays. New independent contexts can play again. Direct category entries and reduced-motion users bypass and consume the ident. Blocked storage falls back to memory.
- Accessible Skip and Escape controls; background inertness; focus restoration without scrolling; interruption handling for resize, tab visibility, page departure and preference changes. Four-second fail-open watchdog and initialization error recovery prevent a stranded homepage.
- Chromium: PASS for first visit and measured 2.5–3.5-second duration, seamless visible homepage restoration, session completion, skip/focus, category return, refresh, new-session playback, reduced motion, mobile layout, all three direct category URLs, resize/media-change interruption, interrupted refresh and blocked storage. No runtime errors in these flows.
- Injected initialization failure: PASS; original homepage opacity, interactivity and scroll state restored.
- Existing full route regression: PASS, including category transitions, browser Back/Forward, rapid clicks, interrupted history, dialogs/search, keyboard focus, mobile navigation and responsive route layouts. Desktop/mobile opening and homepage screenshots reviewed.
- Build/data integrity checks run before publication; publication outcome is recorded in the chat. Physical devices, Safari/Firefox and assistive-technology review remain pending.

## Asset availability correction and eight-second procedural opening

- Current source of truth: no official photographs, posters, videos or logos have been supplied. Removed prior generated concert WebPs and the prepared logo from the published asset tree. Earlier entries above describe historical versions, not available official assets.
- Replaced hero/gallery imagery with original inline SVG/CSS orbital tracks, coordinate grid and flowing lines. Category and event artwork remain deliberate procedural placeholders. The header explicitly reserves an “OFFICIAL LOGO PENDING” slot using institution text, without inventing a logo.
- Added centralized src/data/assets.js for hero, institutional logo, gallery and category photo/poster slots. All are null/empty. Individual event photographs remain in events.js. AssetVisual restores designed placeholders if a future source fails.
- Added clean public/images/events, categories, gallery, posters, logos and videos folders plus public/ASSET_GUIDE.md. These are ready for approved assets without UI edits or layout changes.
- Extended THE BIRTH OF UDHBHAV to eight seconds, using only GSAP, SVG, CSS and typography. Three drawn orbital/diamond paths join the spark and energy trajectories before the identity reveal and homepage handoff. Updated fail-open recovery timer to ten seconds; skip, reduced motion, session rules and cleanup remain intact.
- Chromium PASS: measured eight-second intro with all image/media requests blocked; full intro/session/skip/mobile/interruption suite; initialization-failure recovery; existing route/history/category-transition regression.
- Chromium PASS: zero image/media requests across default homepage, three category pages and gallery; deliberately broken future hero/logo/category/gallery sources restore designed placeholders. No runtime errors in exercised flows. Desktop/mobile placeholder screenshots reviewed.
- Data checks and production build run before publication. Official assets, approved event details, Safari/Firefox and physical-device/assistive-technology review remain pending. The latest deployment result is recorded in chat.

## Concert background and logo restoration

Restored the exact previous optimized golden concert concept WebPs and colored logo reference at the user's request. The logo keeps the previous transparent alpha-mask treatment. Centralized asset references and designed error fallbacks remain. The concert is labeled as illustrative concept art, not actual event coverage; no official provenance is inferred. The eight-second procedural intro, category pages, gallery placeholders and navigation are preserved. Build/data checks and Chromium visual/intro verification are performed before publication.
- Restoration verification: PASS for eight-second intro handoff, real file loading, colored logo alpha mask, five responsive widths, category navigation and same-session intro suppression. No runtime errors. Desktop/mobile visual review passed.


---
## Snapshot before THE FESTIVAL COMES ALIVE replacement — November 4, 2026

# Current progress — November 2, 2026

## Completed implementation

- React/Vite/Tailwind project with React Router and maintainable event/asset modules.
- Single-screen homepage; dedicated Sports, Cultural and Technical pages; separate About, Schedule/Annual Day, Gallery and Contact/Partners routes.
- All 26 requested events: nine Sports arenas in a connected journey, thirteen Cultural & Activities and four Technical events in searchable lists. Reusable event details retain nullable facts and two coordinator slots.
- Original eight-second procedural opening, session persistence, Skip/Escape, reduced-motion bypass, interruption handling, focus restoration and ten-second fail-open recovery.
- Distinct GSAP category transitions with route readiness, duplicate-click guards, Back/Forward handling, direct-route support and a three-second recovery timer.
- Restored golden concert concept image and colored transparent logo reference at the user's request. Category/event/gallery placeholders remain original SVG/CSS. Asset references are centralized and failed sources have designed fallbacks.
- Three confirmed festival dates, calendar export and Annual Day highlight; unconfirmed event programme and contacts stay in coming-soon states.
- Vercel configuration, SPA redirects and existing owner-private Sites deployment.

## Current assets and missing content

The hero is AI-generated concept art, not actual event photography. The logo is a restored display reference, not verified official approval. No verified event photos, posters or video are assumed. Official logo approval, real photography, event rules/descriptions, individual schedule assignments, venues, coordinators, registration URLs and contact details remain pending. Partners are unannounced.

## Verification evidence

Previous behavior/layout sessions verified in Chromium on Linux:

- Eight-second intro timing, homepage handoff, skip/focus, new-session playback, same-session refresh/category-return suppression, reduced motion, mobile and all direct category URLs.
- Interruption recovery, blocked storage and injected initialization failure; no stale hidden/inert homepage.
- Category transitions, direct reloads, Back/Forward, repeated clicks, interrupted history, event search/dialogs and mobile navigation.
- Responsive route layouts at 360–1920px; short desktop homepage layouts without overlapping controls.
- Procedural fallbacks with images/media blocked and deliberately broken future asset references.
- Restored concert file loading, colored logo alpha mask, intro handoff and responsive presentation.

No known functional bugs in exercised flows. Safari/Firefox, physical-device performance and assistive-technology review remain pending. The project has no global npm lint script; focused React correctness lint for the new/adapted Sports modules passes and is documented in README.md. Latest event-data and production build checks pass.

## Repository and deployment

Canonical source: https://github.com/chvarshith25-bit/Udbhav
Owner-private site: https://udbhav-2k27-vjit.arcaneharp16.chatgpt.site/

The implementation, asset tree and configuration in this folder match the latest requested design. The current session consolidates the brief, design system, agent instructions, asset guide and next steps to remove contradictory historical claims. Earlier notes are preserved in docs/SESSION_HISTORY.md. Publication results are reported in chat.

## Sports journey redesign — THE ROAD TO GLORY

- Replaced only the Sports listing with a nine-arena journey in the exact requested order. Ink/lime introduction, alternating editorial chapters, individual SVG sport graphics and a connected winding road. Mobile has a gently curved side rail and sticky progress/arena-jump control.
- SVG geometry is measured from actual waypoint elements and rebuilt with ResizeObserver. GSAP ScrollTrigger draws the progress stroke and emphasizes the active arena under natural scrolling. No pinned sections or scroll hijacking.
- Nine distinctive GSAP event openings, roughly 0.85–0.95s: Basketball circle/court, Football directional pitch wipe, Volleyball net panels, Table Tennis ball/split, Cricket arc, Badminton diagonal lift, Chess tiles, Carroms ripple and Kabaddi boundaries. Reduced motion opens directly.
- Adapted the existing native dialog for fullscreen Sports detail while retaining every event field, two coordinators, image controls and unavailable-contact states. Closing explicitly restores source scroll and focus; Back navigation cleans up the dialog and body styles.
- Added reusable SportImage, original nine-game SportGraphic and src/data/sportsAssets.js. Main/additional photos can be added through one mapping; no official photos were invented. Cricket photos were subsequently supplied and imported as described below. Prepared all nine public image folders and SPORTS_ASSETS.md.
- Chromium PASS: all nine ordered chapters/clickable openings, path progression and alignment at five widths, native modal focus/close/scroll restoration, all nine mobile keyboard/reduced-motion details, browser Back cleanup and Cultural/Technical dialog regression. No runtime errors.
- Chromium PASS: main/additional image mapping, next/previous controls, missing-image fallback and closing after image changes; all chapter reveals and direct arena jump. Desktop/mobile visual review completed.
- Initial QA exposed missing explicit scroll restoration; corrected and retested successfully. Event data integrity checks include the exact arena order and image-map relationship. Focused React correctness lint passes across the eight new/adapted modules (unused code/imports, hook dependencies, JSX keys, assignment expressions and duplicate keys). Build and event checks are run before publication; final outcomes are reported in chat.
- Homepage, eight-second intro, shared category transition choreography and Cultural/Technical layouts are preserved. Physical-device/Safari/Firefox review and real event facts/assets remain pending.

- Final refinement: desktop road follows measured inter-chapter gaps with rounded corners so the connecting line stays visible around compositions; mobile retains the gently curved side rail. Opening effects also fail open on viewport resize.

- Final regression: preserved eight-second intro, restored concert/logo loading, homepage-to-Sports transition and same-session intro suppression PASS. Final production build is clean; focused React correctness lint passes.

## Cricket photo import

Added all three images from the user-uploaded ZIP, optimized as WebP at original dimensions. The first is the Cricket journey/main image; all three appear in its detail gallery. Central references and descriptive alt text are in sportsAssets.js. Detail images preserve the full composition; no event-date/year claims are inferred. Other Sports placeholders and all animations remain unchanged. Data/build checks and desktop/mobile gallery verification are run before publication.

- The second uploaded ZIP contains one additional Cricket image, now included as cricket-04.webp. Cricket has four photos total; the original first photograph remains the main image. Gallery controls and provenance documentation include both uploads.
- Cricket import verification: event/data checks and production build PASS. Desktop/mobile browser checks PASS for all four actual images, main-photo loading, next/previous and wrap controls, contain sizing, focus restoration and no horizontal overflow/runtime errors.


## Archived progress before Campus Takeover production approval (November 4, 2026)

# Current progress — November 4, 2026

## Isolated concept review: THE CAMPUS TAKEOVER

Built a separate nine-second React/GSAP prototype in prototypes/campus-takeover. One original night-time festival ground contains a sports court, central stage/display and technology pavilion. Floodlights activate, the physical display counts 03/02/01, the whole ground lights up and the identity moves into a read-only reuse of the current homepage components. The illustration explicitly does not represent VJIT's real campus. No new photography, fonts, video, audio or runtime dependencies.

Replay, Pause/Play, keyboard timeline scrubbing, Skip/Escape, reduced-motion still, hidden-tab pause, resize recalculation and replay after preview category navigation passed Chromium checks. Full playback measured approximately nine seconds; desktop, 390×844, 360×640 and 844×390 layouts were checked, with no runtime errors or horizontal overflow. The title bridge aligns with the homepage within browser rounding. Normal event checks and production build passed; the production entry, intro/session controller, category pages, styles, assets and package files remain unchanged.

Private isolated review: https://udbhav-campus-takeover-review.arcaneharp16.chatgpt.site/ . This separate Site has its own identity; the existing UDHBHAV deployment is not replaced. **Awaiting creative approval before any integration.** See prototypes/campus-takeover/README.md for local commands and art direction.

## UI/UX agent tooling

Installed project-local UI UX Pro Max, selected Vercel web/React skills, Anthropic frontend-design, 21st.dev skills and Motion AI Kit. Added project Codex MCP settings for free Motion and Figma. Website code, assets and dependencies are unchanged; check/build passed. The Figma plugin is connected and its authenticated account check passed. Separate local CLI MCP activation, Motion live connectivity and 21st.dev login remain pending. See UI_UX_SKILLS.md for exact versions, verification and local setup steps.

## Current website

- Multi-page React/Vite festival site with a single-screen homepage and real Sports/Cultural/Technical routes. About, schedule/Annual Day, gallery and contact remain separate routes.
- Sports retains THE ROAD TO GLORY: nine connected arenas, progressive SVG path, sport-specific detail openings and photo-ready fallbacks. Cricket has four user-supplied photos. Cultural/Technical retain their editorial event browsers and native details.
- Homepage retains the restored golden concert concept image and colored logo reference. Event facts and media remain centralized. No new photography, logos, external fonts, video, audio or WebGL were added for this intro update.

## Replaced opening: THE FESTIVAL COMES ALIVE

Original 9.8-second connected sequence, built with React, GSAP, SVG, CSS and a meaningful illustrative coding interface:

1. Sports, 0–2.2s: dark perspective court, controlled spotlight and a stylized basketball drop/rebound.
2. Cultural, 2.2–4.4s: the impact expands into a stage-light pool, revealing a microphone, truss and sweeping spotlights.
3. Technical, 4.4–6.5s: converging light becomes an editing canvas with festival data and three category previews.
4. Identity, 6.5–8.5s: complete UDHBHAV / 2K27, institution and January 28–30, 2027 dates, with recognizable category emblems.
5. Enter, 8.5–9.8s: wordmark aligns into the live homepage; emblems move toward category entries; dates/logo/navigation reveal without a hard cut.

The rejected spark/abstract-orbit opening has been removed from current source/styles. Existing route-transition choreography and category page source were not redesigned.

## Playback, accessibility and recovery

- Session key `udbhav:intro:v1` preserves first-session behavior, refresh suppression and direct-category bypass. No automatic replay on returning home.
- Added a homepage Replay intro control. Skip and Escape work for automatic and manual playback; manual completion restores Replay focus.
- Reduced motion bypasses immediately, including an accessible announcement when Replay is requested. Background remains inert during playback; keyboard focus stays on Skip.
- Normal hero entrance cleans up before replay, avoiding animation conflicts and post-intro flashes. GSAP context reverts all homepage/overlay styles.
- Resize, hidden tab, page departure and motion-preference changes finish safely. Initialization failure restores the homepage; watchdog is twelve seconds. No layout-shifting intro elements.

## Verification

- Chromium: all five scenes, measured 9–10-second duration, full identity, continuous homepage handoff, Replay/Skip/focus, refresh/session suppression and homepage/category navigation PASS.
- Mobile with every external image/media request blocked: coding scene, identity, completion and no horizontal overflow PASS.
- Narrow portrait and compact landscape: editing canvas stays inside viewport without clipped content; identity and Skip framing PASS.
- Reduced-motion Replay bypass, direct Sports/Cultural/Technical entry, resize/Escape recovery and no runtime errors PASS.
- Injected initialization failure, subsequent Replay, all category event counts/dialogs and Cricket gallery regression PASS. Replay also safely interrupts an in-progress normal hero entrance without causing a second entrance or opacity flash.
- Focused React correctness lint on the seven intro/home-handoff modules PASS. Event-data checks and production build run before publication; final outcome is reported in chat.

Safari/Firefox, screen-reader review and physical-device performance review remain pending. Official event schedules, contacts, approved logo provenance and remaining real imagery are still pending; none was invented.

## Source and deployment

Canonical repository: https://github.com/chvarshith25-bit/Udbhav
Owner-private site: https://udbhav-2k27-vjit.arcaneharp16.chatgpt.site/

Earlier implementation notes are preserved in docs/SESSION_HISTORY.md. Current source, brief, design system and next steps describe this festival-themed opening. The Windows OneDrive folder is separate from this cloud workspace; use Git pull or the repository ZIP for local updates.


## Homepage before The Festival Is Yours — November 4, 2026

The previous home used the restored golden concert concept artwork, oversized UDHBHAV/2027 type and three basic category links. The approved nine-second Campus Takeover intro and control-free once-per-tab session behavior were already shipped; its imagined-ground caption was removed at the owner's request. The new homepage-only brief authorizes replacing that home visual while keeping the header/logo, intro, category pages, events and route transitions unchanged. The old artwork stays in the asset registry and Git history; it is not official festival photography.

## Cultural redesign — November 4, 2026

The former shared Cultural editorial list and clay curtain effect were replaced by THE STAGE COMES ALIVE. Technical retains the original shared category template. Homepage, intro, Sports, shared branding and canonical event data were preserved.

## Superseded Cultural stage/playbill implementation

## Cultural — THE STAGE COMES ALIVE

Replaced the shared Cultural category template with a warm original SVG main stage, oversized title, theatrical depth and three curated acts. Performance (4), Visual stories (3), Festival play (6) reference all existing Cultural records. Expressive typographic titles drive masked poster previews and open a Cultural-only large native detail panel. Gallery support, all event facts, two coordinators and registration/contact fields retain centralized data and honest pending states. No external photos, fabricated facts, fonts or dependencies added.

Cultural navigation alone now dims the old page, sweeps warm stage spotlights, animates a microphone/ribbon and rhythmic wave, expands CULTURAL and parts fabric curtains. Existing provider history, route commit, focus, reduced-motion and recovery behavior is preserved; other transition sequences are unchanged. Homepage, VJIT branding, approved intro, Sports, Technical, assets, shared styles and event data are byte-identical to the baseline.

Verification: production build and 26-event integrity check pass; six intro session tests pass; focused React correctness lint on new Cultural code passes. Local 21st review reports zero errors/warnings, with informational palette-token suggestions for the original artwork. Chromium visually reviewed desktop/mobile; automated checks exercised 65 event openings across 1920/1440/1366/390/360 widths, all three groups, keyboard tabs, Escape/focus return, history and reduced motion with no runtime errors or horizontal overflow. Testing exposed and fixed mobile preview-height displacement; preview dimensions are now stable. Physical devices and Safari/Firefox remain unverified. Pre-existing provider hook-dependency lint findings are outside this scoped change; its lifecycle was not rewritten.

## Superseded Cultural broadcast implementation

## Cultural — THE FESTIVAL FREQUENCY

Replaced the stage/playbill concept with LIVE FROM UDHBHAV 2K27: a contemporary interactive broadcast canvas. The Stage uses performance typography, warm lights and sculptural ribbons; The Frame becomes a cinematic contact sheet with a film-strip event index; The Playground uses competition typography, bracket-field artwork and a match index. Switching channels coordinates composition, artwork, typography and event navigation in a finite scoped GSAP timeline. No player UI, autoplay audio, equalizer, microphone icon, external images, fonts, WebGL or new dependencies.

All 13 Cultural records are mapped exactly once (4/3/6), with the requested Stage ordering. Focus/hover previews an event in stable geometry; first-tap touch opens it. The native detail preserves channel state, every canonical field, two coordinators, contact/registration destinations, multiple-image navigation and missing-image fallback. Unknown facts remain pending. Channel and detail animation initialization failures revert to usable content.

The Cultural-only transition reads existing homepage stage geometry (or the compact entrance link), expands a rhythmic light pulse and flowing signal, resolves CULTURAL and reveals the new page through that signal. Its animation timelines total 1.24 seconds, plus route commit. It never mutates homepage scenery. Existing routing, heading focus, history, duplicate protection and recovery remain unchanged. Obsolete stage art, equalizer, curtain sequence and unused motion hook were removed.

Verification: event integrity/build, seven focused data/session tests and targeted React/accessibility lint pass. Local 21st review has zero errors/warnings; original palette values generate informational suggestions. Chromium desktop/mobile checks cover 1920×1080, 1440×900, 1366×768, 390×844 and 360×844; all 65 event openings, touch, keyboard tabs, rapid channel changes, focus/scroll return, history, reduced motion and two-image broken-gallery fallback pass without runtime/GSAP errors or horizontal overflow. Injected channel/detail GSAP failures leave browsing and native close usable. Fresh approved intro → homepage → all three categories → Back also passes. Main source protection hashes confirm homepage, intro, VJIT/header, Sports, Technical, sponsors, shared CSS, event/assets data, registration, provider lifecycle and dependencies unchanged. Physical devices, Safari/Firefox and screen-reader testing remain outstanding.

Installed Frontend Design, UI UX Pro Max, Motion best practices, 21st project context/local review and current Web Interface Guidelines informed the bespoke design. Hosted 21st search requires sign-in and Motion MCP is not connected; no hosted templates or gated motion source were used.

## Technical template superseded — November 5, 2026

The shared CategoryPage/EventExplorer Technical list and generic EventDialog are superseded for /technical by The Invention Engine. Those reusable source files remain untouched; Technical now has its own assembly, selection, details and narrowly integrated blueprint route transition. Earlier notes describing Technical as the shared searchable list are historical.

## Superseded Technical invention implementation

## Technical — THE INVENTION ENGINE

Replaced the shared Technical category list with a bright architectural studio: warm off-white/graphite, electric-blue precision details, selective orange and one original persistent 2.5D mechanical assembly. Four independent event labels directly select Codeathon (logic core), Ideathon (idea generator), Branch-wise Hackathons (build station) and Project Expo (innovation gallery). The same module/core/gantry/rotor/base/envelope nodes and connection paths transform between complete configurations; no illustration swap, fake terminal, random floating-cube scene, gated sequence, new dependency or WebGL. Responsive mobile uses a compact selector, simplified drafting detail and a deliberately reframed assembly, with natural scrolling.

The Technical-only pavilion-origin entry draws a viewport blueprint, fills that same invention and measures the destination canvas for its alignment/handoff (1.4 seconds of timelines plus route commit). Event names reveal with the selected configuration. Four native fullscreen event openings use logic columns, idea unfolding, module assembly and exhibition masking (0.88–0.97 seconds), with an always-available Close button, recovery timer and inert-content cleanup. Details preserve canonical facts, two coordinators, WhatsApp/phone/email actions, main/additional images and missing-image fallback; optional supplied rules/eligibility/branch tracks are supported without inventing facts. See src/technical/README.md for image-ready paths and data fields.

Verification: production build, 26-event integrity, eight focused Technical/Cultural/intro-session tests and targeted React/accessibility lint pass. Local 21st review has zero errors/warnings with informational palette suggestions. Chromium checks cover 1920×1080, 1440×900, 1366×768, 820×900, 390×844 and 360×844: all 24 mode/detail combinations, identical persistent SVG nodes across modes, four distinct geometries, rapid switching, touch/keyboard, interrupted opening, focus/scroll/mode return, Back/Forward, reduced motion, two-image broken-gallery fallback and supplied optional rules/eligibility pass with no runtime/GSAP errors or horizontal overflow. Final mobile regression rechecks the cleanup/typography refinement. Fresh approved intro → homepage → all three routes → Back passes. Physical devices, Safari/Firefox and screen-reader review remain outstanding.

Failure testing targets the actual loaded GSAP module. It exposed a stale route-overlay interception after a thrown context callback; callbacks now catch initialization errors internally before reverting outside the context, preventing leaked animation ownership. Injected entry/mode/detail failures preserve exact selected geometry, accessible details and Close; restoring animation allows normal mode motion and Back navigation. Reduced motion settles native SVG attributes immediately. Partial route timelines are killed and callbacks have fail-open recovery.

Protected hashes and normalized integration comparisons confirm homepage/VJIT, approved intro, Sports, Cultural Street, sponsors, event/assets data, registration, shared styles/dependencies, provider lifecycle and non-Technical choreography unchanged. Shared changes are limited to the Technical overlay import/node and two early dispatches. Installed Frontend Design, UI UX Pro Max, Motion best practices, 21st local context/review and current Web Interface Guidelines informed the bespoke implementation; hosted 21st search requires sign-in and Motion MCP remains unavailable.


## November 5, 2026 — Sports journey superseded

The previous THE ROAD TO GLORY design is archived. The new user brief replaces its winding path, chapters and jump control with THE ARENA TAKEOVER. Historical description:


Sports alone is redesigned as an interactive journey: Basketball, Football, Volleyball, Table Tennis, Cricket, Badminton, Chess, Carroms and Kabaddi. A continuous responsive SVG passes through measured waypoint positions, illuminates with scroll progress and tracks the active arena. Alternating desktop chapters become a simplified mobile side rail. Distinct sport graphics and roughly 0.85–0.95-second opening effects lead into a fullscreen native detail dialog. Reduced motion reveals details immediately. Close restores source scroll/focus; route changes clean up the modal. No event-specific routes are introduced. Existing homepage, intro, category transition controller and Technical layouts remain unchanged.


## Pre-redesign implementation notes

Stack: React 19, Vite 7, Tailwind 4, React Router 7, GSAP/ScrollTrigger, Motion and Lucide. Versions are locked in package-lock.json. No backend, runtime secrets, video, audio or WebGL is required.

## Current experience

| Route | Content |
| --- | --- |
| `/` | THE FESTIVAL IS YOURS: interactive SVG festival ground, three spatial entrances, original VJIT branding and secondary Sponsors overlay |
| `/sports` | THE ARENA TAKEOVER: one transforming arena, nine directly selectable sports and sport-specific native details |
| `/cultural` | Thirteen cultural/activity events, including gaming/strategy |
| `/technical` | THE BUILD ROOM: four tactile workspace objects opening independent competition details |
| `/about` | Festival introduction |
| `/schedule` | Confirmed festival dates, calendar export and Annual Day highlight |
| `/gallery` | Procedural placeholder awaiting real photography |
| `/contact` | Registration/contact and partner announcement states |

THE CAMPUS TAKEOVER is the approved nine-second opening: one night-time festival ground, synchronized court/stage/pavilion floodlights, a giant 03/02/01 countdown, full-ground illumination and the UDHBHAV identity moving seamlessly into the homepage. The approved SVG scenery, keyframes, easing and timing are preserved. It is original illustration, not VJIT's real campus layout.

There are no playback controls or replay options. On the first home entry in a tab session, the intro starts automatically and marks `udbhav:intro:v1` complete **before** animation initialization. Refreshing during or after playback cannot restart it. Category navigation, home return and Back/Forward do not replay it. Direct non-home entries and reduced motion bypass and consume the opening. Normal playback runs uninterrupted; resize preserves the playhead. Initialization failure restores the homepage immediately; stalled playback has recovery. GSAP cleanup restores styles and unlocks homepage access/focus on completion. The review entry under prototypes/campus-takeover uses this same implementation.

Run session regression tests with `node src/intro/introSession.test.mjs`. Browser verification covers playback, controls absence, session refresh/history/navigation, mobile rotation, reduced motion and initialization failure.

Category navigation uses real React Router URLs and distinct GSAP transitions: Sports-zone floodlight/directional arena reveal, Cultural stage-origin festival-banner reveal and Technical pavilion-to-overhead-workspace reveal. Use TransitionLink for internal links. The old route stays mounted until covered; the new route commits before uncovering. Modified clicks, Back/Forward, heading focus and error recovery are preserved.

## Interactive homepage

The homepage continues the approved intro into one original festival ground. Sports, Cultural and Technical entrances activate court floodlights/ball, stage lighting or digital pavilion details. Only one zone is active. Real event names come from existing data; native TransitionLink navigation and page transitions are preserved. Keyboard focus provides the same response as hover, and touch links navigate on the first tap. Finite GSAP motion respects reduced motion and is suspended during intro/modal/route ownership.

Desktop entrances share hit regions with their illustrated zones. Mobile has a simplified composition with large vector symbols and visible event previews rather than a miniature interactive map. Sponsors & partners opens an accessible native dialog backed by src/data/sponsors.js; it is secondary navigation and currently contains no sponsor records or logos. Escape, backdrop, Close and return focus are supported.

Homepage implementation: src/home/ (scenery, motion, data adapter, sponsor modal and scoped CSS), sections/Hero.jsx and pages/HomePage.jsx. Shared header/logo, intro, category/details and transition source remain unchanged. The original concert concept asset remains in the asset registry but is no longer the homepage background.

## Content and assets

`src/data/events.js` contains all 26 events, descriptions, nullable details, two coordinator slots per event and the confirmed festival dates. Unconfirmed rules, dates, timings, venues, people and contacts must never be invented. Times are IST; dates use `YYYY-MM-DD`. The detailed programme remains empty.

`src/data/assets.js` holds site/category asset references. Sports photographs are mapped in `src/data/sportsAssets.js` and consumed by events.js; see public/images/events/SPORTS_ASSETS.md. The restored golden concert artwork is AI-generated concept art, not real UDHBHAV photography. The restored colored VJIT logo is a display reference, not verified official approval. No new official photography, posters, video or logos are assumed available. Gallery/category/event visuals remain original SVG/CSS placeholders. AssetVisual restores fallbacks for missing/broken sources and preserves the logo's transparent alpha-mask treatment.

See public/ASSET_GUIDE.md for directories and replacement instructions. The opening does not depend on image/logo references.

## Source structure

- `src/intro/`: opening controller, session state, scene graphics, GSAP sequence, overlay and isolated intro.css.
- `src/transitions/`: route readiness/history controller and GSAP choreography.
- `src/pages/`: home, category and festival-information pages.
- `src/sections/`, `src/components/`: reusable content, dialogs, navigation and visual fallbacks.
- `src/data/`: canonical event facts and centralized media references.
- `src/sports/`: nine arena configurations, persistent court/board SVG, scoped selection motion, native details and Sports-only route choreography.
- `src/styles/`, `src/animations/`: shared tokens, responsive layouts and page motion.
- `public/`: local assets, reserved official-asset folders and hosting redirects.
- `scripts/check-events.mjs`: event-data integrity checks.
- `docs/SESSION_HISTORY.md`: historical implementation notes; PROGRESS.md is the current snapshot.

## Deployment and collaboration

Vercel: import the GitHub repository; build `npm run build`, output `dist`. vercel.json and public/_redirects preserve direct-route SPA entry handling. Sites identity is tracked in .openai/hosting.json; preserve it. dist/ and node_modules/ are generated and ignored. Never commit credentials or deployment archives.

Codex and Antigravity use the same GitHub repository. Read AGENTS.md and the project documents before editing, fetch collaborator changes, avoid force pushes, and update progress/next steps after each session. The Sites source repository is a separate deployment mirror. The application source, assets and configuration in this checkout are the current implementation.

## Sports — The Arena Takeover

All nine sports are directly selectable from one arena-wayfinding index. Hover/focus previews a cue; click transforms the same floor, court/board geometry, equipment, typography and information. Mobile has a full-name three-column selector and a purpose-built arena below it. Explore opens native details through a short sport-specific cover. Close restores the active sport, source scroll and focus. Browser Back/Forward continues between routes; no event routes or forced sequence are introduced. Entry expands from the homepage Sports zone through a floodlight sweep into the arena (roughly 1.4 seconds).

Populate sportsAssets[<event-id>].images with approved `{ src, alt }` objects. Main/additional detail images retain contain sizing; missing/broken media restores the matching original SVG study. Cricket retains four previously supplied photographs, without claiming official event coverage. The main arena uses procedural graphics independently of photographs. See src/sports/README.md and public/images/events/cricket/ASSETS.md.

Checks: `node src/sports/arenaData.test.mjs`, `npm run check`, `npm run build`. Focused Biome React/accessibility lint runs against the new Sports files without adding dependencies. Legacy journey helpers remain for compatibility but are not consumed by the new Sports page.

### Cultural: The Festival Street

The /cultural route is one original illustrated festival street: Performance Boulevard (4 events), Creator’s Alley (3), Challenge District (6). Angled wayfinding signs move between districts, transforming architecture accents, signage, lighting and poster arrangements in roughly 0.85 seconds. Every event has an original interactive poster and a visible directory entry. Selecting either opens its fullscreen native detail; close restores the same district, position and focus. The Cultural-only entry transition expands festival banners from the existing homepage stage (roughly 1.49 seconds of timeline animation). Event facts, photos and contact/registration references remain centralized in events.js; no missing values are invented. Run `node src/cultural/districts.test.mjs` to verify every record belongs to exactly one district. No new dependencies, external media or real-campus geography claims.

### Technical: The Build Room

The Technical page is an original overhead student-maker worktable. A laptop opens Codeathon, notes/sketches open Ideathon, drawings/model materials open Branch-wise Hackathons, and an exhibition board/concept model opens Project Expo. Native object buttons lift/react on hover or focus, reveal descriptions in reserved captions and open details from the clicked object’s actual position/scale. Mobile becomes a vertical workbench with full-size objects. The Technical-only entry expands from the existing pavilion into a lamp-lit overhead table (roughly 1.41 seconds plus route commit). Details preserve selected workspace state, photo galleries, optional confirmed rules/eligibility/tracks and existing contacts/registration. No missing facts, real facilities, student prototypes or photographs are invented. See src/technical/README.md.

# UDHBHAV 2K27 — current project brief

## Confirmed information

Vidya Jyothi Institute of Technology, Hyderabad. Festival: January 28–30, 2027. Annual Day: January 30. Twenty-six events across Sports (9), Cultural & Activities (13) and Technical (4). Gaming remains under Cultural & Activities. Individual date assignments, times, venues, coordinators and contact destinations are unconfirmed.

## Experience

Preserve THE FESTIVAL IN MOTION: oversized editorial type, ink/paper/lime colors, original line-based graphics, intentional whitespace and restrained movement. The homepage is THE FESTIVAL IS YOURS: one original interactive SVG festival ground, three spatial entrances, finite category lighting, real event-name previews and a secondary native Sponsors overlay. It occupies one viewport at common desktop/mobile sizes; exceptional short/zoomed screens retain accessible content rather than clipping it. Mobile uses distinct vector signs rather than essential map interaction. Sponsors data stays empty until approved records are supplied. Category pages are distinct React Router routes. Sports is THE ARENA TAKEOVER: one persistent transforming arena, nine directly selectable sports, a wayfinding index and sport-specific fullscreen details; Cultural is THE FESTIVAL STREET: one conceptual illustrated world with Performance Boulevard, Creator’s Alley and Challenge District. Wayfinding transforms architecture accents, signage, lighting and unique event-poster arrangements. Fullscreen native details preserve all canonical fields and return to the same district/position. Technical is THE BUILD ROOM: a tactile overhead workspace with four recognizable native object entry points, event-specific object-to-detail motion and a deliberate vertical mobile workbench. Four independent competitions; no participation sequence is required.

Routes: `/`, `/sports`, `/cultural`, `/technical`, `/about`, `/schedule`, `/gallery`, `/contact`. Category navigation must not become anchor scrolling. Supporting content is preserved on its own routes. Unknown paths and rendering errors have return-home states.

## Opening and navigation

THE CAMPUS TAKEOVER is approved and integrated: a nine-second continuous illustrated festival ground with court, stage and technology pavilion. Floodlights activate, the giant display counts 03/02/01, the whole ground illuminates and the camera moves through the UDHBHAV identity into the current homepage. Preserve the approved scenery, animation keyframes, easing, transitions and timing exactly; it is not a depiction of VJIT's real campus.

No visible intro controls, replay, skip, pause, progress or debugging UI. Automatic first home-entry playback claims `udbhav:intro:v1` at start, before initialization. Refresh, navigation, return home and Back/Forward cannot replay it. Reduced motion and direct category entries bypass/consume the opening. Fail open on initialization errors; restore all homepage styles and access. The separate review entry reuses production code.

GSAP route transitions remain separate: Sports-zone floodlight sweep and directional arena-floor reveal, stage-origin lighting and choreographed festival banners opening into the street and a Technical pavilion entrance expanding into a lamp-lit overhead worktable. The previous page remains until covered; the destination commits before reveal. Preserve Back/Forward, duplicate-click protection, native link modifiers, focus and recovery timers.

## Current visual assets

The homepage now uses original SVG festival scenery. The existing header displays the unchanged colored logo reference with a transparent background, in the same position/proportions/style. The previous golden concert concept artwork remains in the asset registry; it is AI-generated, not event photography or official approval. Preserve provenance when reusing it. No sponsor names or logos have been supplied.

Gallery/category/event fallbacks remain original procedural artwork. Real photographs, posters, verified logos and video are pending. Site/category references belong in src/data/assets.js; event photographs belong in events.js. Missing or failed sources must show designed fallbacks. Follow public/ASSET_GUIDE.md.

## Remaining launch content

Organizer-approved event descriptions/rules, schedules, venues, both student coordinators, registration/WhatsApp links, phone/email contacts, real imagery, official logo approval and confirmed partners. Do not invent performers, sponsors, institutional claims or destinations. Keep unconfirmed values null and show coming-soon states.

## Sports: THE ARENA TAKEOVER

Nine games, nine battlegrounds, one UDHBHAV. Basketball, Football, Volleyball, Table Tennis, Cricket, Badminton, Chess, Carroms and Kabaddi are directly accessible in any order. One SVG surface changes geometry, markings, equipment, color, typography and motion instead of replacing the page with unrelated scenes. Hover/focus previews a cue; clicking commits the active sport. The desktop wayfinding index becomes a full-name three-column mobile index above a readable arena. Explore opens independent native details through nine short sport-specific covers. Closing preserves the active game, scroll and focus. Unknown facts remain pending. Sports entry originates at the existing homepage zone, activates a floodlight sweep and hands the court composition into the destination in roughly 1.4 seconds. Existing provider lifecycle and unrelated routes remain unchanged.

## Cricket media

Four user-supplied Cricket photos are installed through sportsAssets.js. The first is the main detail image; all four are available in the detail gallery. The main arena always uses original vector studies; remaining detail media retains image-ready procedural fallbacks. The provided photos do not establish individual event dates or a festival-year claim.

# Design system

## Approved opening direction

THE CAMPUS TAKEOVER is a nine-second continuous illustrated festival ground. Preserve the approved SVG composition, ink/paper/lime palette, night #080f12, warm floodlight #efce8d and desaturated pavilion blue. Court, stage, technology pavilion, countdown display, crowd/festoon/perimeter illumination and camera/title handoff share one environment. No real-campus layout claim. All playback/testing controls are removed; the scene design and animation remain unchanged.

## Tokens and composition

Ink #171914; paper #f3f2eb; lime #d7f34d. Muted #77796f; rules #d6d7cd. Sports artwork uses sage, Cultural clay and Technical electric blue/graphite on warm off-white. Use the system Arial/Helvetica stack and Georgia for editorial italics. No external font downloads.

Gutters: clamp(22px, 4.5vw, 88px). Standard section padding: 95px desktop / 65px mobile. Breakpoints: 760px mobile and 1100px intermediate. Fluid display type uses tight tracking; small labels use spaced uppercase. Prefer hairline dividers, straight edges and expressive whitespace over repeated cards.

The homepage extends the ink/paper/lime identity into THE FESTIVAL IS YOURS: one SVG court/stage/pavilion environment with restrained sage, clay and blue light. The previous concert concept image remains available; its responsive WebPs and the unchanged colored logo reference are centralized in assets.js. The logo's alpha mask removes the white plate without recoloring its artwork. Do not add unrelated visual effects or imagery.

## Homepage arena and Sponsors

Keep UDHBHAV as the centerpiece and preserve the shared VJIT header without CSS overrides. Three non-card spatial entrance signs connect to the existing routes; desktop hit regions include their scenery. Active state is centralized, with one lighting zone and real data-derived event previews. Finite GSAP opacity/transform/detail changes react to input, not endless loops. Mobile has dedicated symbols/signs; the ambient panorama is optional at small heights. No real-campus geography or photography claims.

Sponsors & partners is a secondary venue-style entrance. Use the native dialog and centralized sponsor data; no fictitious names, logos or tiers. Preserve focus containment, Escape/backdrop/close, body-style restoration and return focus. New homepage rules are scoped through home-page.arena-home and arena-/sponsors- classes so category styles remain untouched.

## Motion ownership

- IntroSequence: nine-second Campus Takeover film and initial homepage handoff only. GSAP context reverts every affected inline style.
- useArenaMotion: homepage SVG nodes only; finite input-driven lighting/detail effects, disabled while the intro/modal/route owns access.
- SponsorsOverlay: its dialog content entrance only, with a scoped GSAP lifecycle.
- useFestivalMotion: normal homepage entrance on mounts not owned by the intro; scoped GSAP lifecycle and reduced-motion handling.
- PageTransitionProvider/choreography: route-shell fading, cover/reveal panels and transition labels. GSAP only.
- Technical owns object lift/art micro-motion, its worktable route clone and selected-object detail covers on separate nodes. Cultural owns its native dialog reveal with GSAP. Sports details disable that entrance and use their own GSAP cover. Do not assign a second animation system to the same node.

Opening timing remains identical to the approved prototype: quiet ground 0–1.1s; floodlights 1.1–3s; 03/02/01 display 3–6s; whole-ground/identity illumination 6–7.25s; camera and measured homepage handoff 7.25–9s. FestivalGround is the unchanged original SVG scenery. Intro styles live in src/intro/intro.css. No media, sound or WebGL dependency.

Session key `udbhav:intro:v1` is claimed before initialization. No playback controls, Escape skip or replay handler. Reduced motion/direct category visits bypass the film. Resize preserves the current playhead; hidden-tab events do not deliberately pause or skip. Initialization failure and stalled-animation recovery restore access. Suppress normal hero entrance for the intro-owned mount; no second animation system owns the film nodes.

Route choreography: Sports-zone floodlight/directional arena reveal, Cultural stage-origin lighting and expressive festival-banner reveal, Technical pavilion-to-overhead-worktable handoff; paper panels for other destinations. Cultural targets 1.2–1.8 seconds (1.49 seconds of timeline animation plus the route commit); Sports targets approximately 1.4 seconds; other routes retain their existing timing. Keep the old route mounted until fully covered and the destination ready before revealing. Three-second recovery timer prevents stale overlays/locks. Reduced motion skips choreography immediately.

## Responsive and accessible behavior

Desktop home fits one viewport using width/height-aware typography. Mobile home uses a separate year line and stacked category entries; very short screens may scroll. Category art/descriptions stack on mobile. Category navigation uses real links and aria-current; schedule tabs support arrows and Home/End. Dialogs retain focus, close on Escape and return focus to the opener. Route headings receive focus without scroll jumps. Preserve visible focus indicators, labeled inputs and touch targets.

## Asset slots and fallbacks

The concert is disclosed AI-generated concept art; the logo is a restored display reference, not verified official provenance. Gallery/category/event artwork is original SVG/CSS. Hero fallback uses orbital tracks, a coordinate grid and flowing lines; gallery shares that language. No invented event coverage.

Use src/data/assets.js for site/category references and events.js for event photos. AssetVisual handles errors and optional responsive srcSet/sizes. The logo's whiteBackgroundMask option is specific to the current 1000×355 reference; a verified transparent logo can use the normal image path. Preserve fixed visual regions and crops to avoid layout shift when replacing media. See public/ASSET_GUIDE.md.

## Sports — THE ARENA TAKEOVER

Deep charcoal #181f19, warm ivory #eeeedf and athletic lime #d7f34d extend the master palette. An unboxed competition-signage index sits beside one persistent arena. Oversized sport-specific type compositions, muted court materials and a controlled light pool create depth. Court and board proportions are sport-inspired graphic studies, not official tournament measurements or VJIT facilities. All nine buttons are visible; active lime/rail and aria-pressed communicate selection. Mobile uses three full-name columns, a reserved preview cue and a full-size arena below. Avoid repetitive cards and horizontal strips hiding sports.

The same compatible SVG path morphs between courts, cricket ellipse and square boards in 0.7 seconds; drawings, equipment and type use finite masks/transforms. Chess moves a knight by a valid L displacement; Carroms has an impact ripple; other equipment has sport-specific direction/tempo. Static JSX geometry is hoisted and memoized so hover previews do not rebuild the arena. No WebGL, video, extra fonts or continuous animation.

ArenaOpening uses a coherent lime/dark cover with basketball circle, football directional wipe, volleyball strips, table-tennis split/ball, cricket arc, badminton diagonal, 8×8 chess tiles, carrom ripple and kabaddi boundary. Durations are approximately 0.85–0.95 seconds. Detail content becomes visible beneath the retracting cover; remains inert until completion; native Close is always accessible. A 1.6-second watchdog and scoped cleanup restore usable content. Reduced motion bypasses, and failed initialization settles native styles. Main/additional media comes only from canonical event arrays; original studies handle missing/broken images. Supplied Cricket photos use contain sizing and carry no official festival-year claim.

## Cultural — THE FESTIVAL STREET

One conceptual illustrated street, not real-campus geography. Midnight #171d36, cream #f5edda, coral #f48673, orange #edab69, lime #d7f34d and restrained lilac #b8acd2 extend the master brand. Façades, arch, perspective paving, festoon lights, banners and a continuous street create depth behind real clickable poster surfaces. System Arial/Helvetica carries expressive festival lettering; Georgia gives choreography/film/auction posters their own tone. Photography is not fabricated.

Angled wayfinding signs select Performance Boulevard, Creator’s Alley and Challenge District. Shared street geometry stays coherent while signage, architectural installations, lighting, floor graphics and poster arrangements change in a finite 0.85-second scoped GSAP sequence. The directory remains an independent, easy-to-scan discovery route, with a native quick-jump control. On mobile the same posters form a compact two-column wall within the street, with a widescreen Short Film treatment; natural scroll and native touch work without dragging or scroll hijacking.

All 13 records map exactly once. acts.js holds their original poster-art direction: rhythm circles/strings, graceful gesture, voice curves, directional dance, photographic aperture, moving frame, widescreen film, folded clue map, challenge symbols, bracket, velocity mark, versus field and auction board. Finite focus/hover motion uses the same mask/translation/scale families. CSS owns each poster’s outer tilt; GSAP owns only inner artwork. New photos populate canonical image arrays, while reused PosterSurface provides the missing/error fallback.

The native fullscreen detail preserves channel-independent event facts, both coordinator slots and registration/contact actions. Pending values stay pending. Native modal behavior plus explicit focus wrapping handles the one-control empty-contact state; Escape/Close and route changes restore source styles/focus/scroll. Reduced motion bypasses all transforms and initialization errors preserve content. No continuous decorative loops, autoplay sound, extra dependencies, WebGL or external fonts. Other routes/branding remain protected.

## Technical — THE BUILD ROOM

Warm room paper #ede9df, graphite #2b3337, subtle blue #285a98, orange #b56837 and restrained lime/wood materials. A shared worktable surface, matte grain, layered shadows and desk lamp hold four custom illustrations: a laptop with meaningful original JavaScript, a notebook/sticky-note composition, structural drawings with model materials/ruler, and a folding exhibition board with a labeled concept model. No real VJIT room or student-project claims. Arial preserves the large Technical identity; Georgia and restrained paper lettering provide the human maker mood. No new packages, external photography, audio, WebGL, fake hacker UI or machine-showroom motifs.

Native buttons are the actual objects, with clear event titles, arrow affordances and independent first-tap entry. Focus or actual pointer movement selects an object: its inner surface lifts, related art responds, other art becomes slightly quieter and the canonical description appears beside its title. Reserved captions avoid reflow. Stationary-pointer scroll must not override keyboard selection. CSS owns each object’s resting tilt; GSAP owns a separate lift wrapper and scoped inner art. Notes and board wings use native SVG transform lists to preserve their physical hinges/origins. Finite input-driven motion cleans up and settles to usable native styles if initialization fails.

Desktop is an unboxed overhead arrangement within one tactile tabletop; mobile is a vertical workbench with readable object illustrations and natural scrolling. No draggable miniature or zoom requirement. The Technical route shares the same Worktable component, expands from existing pavilion geometry, changes its viewpoint to overhead and illuminates the lamp pool. Matching table geometry aligns the scene before revealing the page. Timelines total roughly 1.41 seconds plus route commit; other route/controller source remains unchanged.

The selected object’s actual screen bounds, untransformed SVG viewport size and resting tilt seed the detail clone. It expands/levels into the photo-study area, with screen logic, note rearrangement, drawing reveal or board unfolding, then reveals the canonical detail. Native Close stays available throughout. RAF, timers, context and inert state recover on interruption/error; reduced motion bypasses. Photo-ready fields, contacts, rules/eligibility and optional branch tracks remain centralized in events.js. Closing preserves object state and source position/focus, while respecting any later focus choice.

# Current progress — November 5, 2026

## Sports — THE ARENA TAKEOVER

Replaced the winding Road to Glory presentation with one original competition arena. All nine sports are directly selectable through an unboxed wayfinding index: hover/focus previews a reserved cue, click activates the full configuration. One persistent compatible SVG floor morphs between distinct court, field and board proportions while markings, athletic equipment, material/accent, typography composition and motion change together. Recognizable graphics include court keys, nets, cricket pitch/wickets/bat, badminton shuttle, a legal knight displacement, carrom pockets/striker ripple and kabaddi boundaries. The main arena remains independent of photographs; no invented facilities, stock coverage, extra packages, heavy WebGL or continuous effects.

Sports-only entry reads the existing homepage Sports zone, dims the page, expands the arena lighting pool, sweeps a floodlight and reveals oversized SPORTS before aligning its court into the destination. Timeline duration is roughly 1.42 seconds plus route commit. Minimal provider integration is exactly one import/overlay child and Sports delegation in cover/reveal; existing lifecycle and Cultural/Technical/generic choreography remain byte-identical after stripping those additions. Homepage/VJIT, approved intro, Cultural Street, Technical Build Room, sponsors, shared styles, event/asset facts, registration and dependencies match baseline hashes. Checkpoint: checkpoint/sports-before-arena-2b92802.

Independent native event details preserve all canonical facts, both coordinators, contact/registration destinations and main/additional image support. Four supplied Cricket photographs remain in the registry, labeled without claiming official festival coverage; other media uses image-ready original arena studies. Unknown dates, times, venues, people and contacts stay pending. Nine distinct 0.85–0.95-second detail covers use circles, directional wipes, net strips, ball split, bat arc, shuttle diagonal, 8×8 tiles, striker ripple and boundary expansion. Close stays available throughout; cleanup/watchdogs, reduced motion and native failure recovery preserve usability. Closing returns the active game, position and focus. Legacy journey modules remain only for shared compatibility; the new route consumes none of the path/chapter presentation.

Verification: production build, 26-event integrity, nine focused arena/Cultural/Technical/session tests and targeted React/accessibility lint pass. Biome reports no errors/warnings and one informational onError/image interaction suggestion, retained for essential broken-image fallback. Local 21st review has zero errors/warnings, with informational original-palette suggestions. Chromium visually reviewed desktop/mobile and tested 1920×1080, 1440×900, 1366×768, 820×900, 390×844 and 360×844: all 54 sport/detail combinations, same persistent floor node, nine distinct surfaces, rapid repeated switching, keyboard activation, early Close, selected-state/focus return and zero horizontal overflow pass without runtime errors. Landscape resize during an opening, Tab/Shift-Tab trapping, broken-gallery fallback, Back with open details and Forward pass. Reduced motion bypasses openings. Exact-loaded-GSAP route/arena/detail initialization failures leave native content usable; normal animation and Back recover after restoration. Fresh approved intro → home → all categories → Back passes. Physical devices, Safari/Firefox, screen readers and measured mid-range-device performance remain unverified.

Installed Frontend Design, UI UX Pro Max, Motion best practices, Vercel React performance guidance, current Web Interface Guidelines and 21st local context/review informed implementation. Memoized arena components and hoisted static geometry avoid rebuilding the main scene for hover previews; pointer coordinates stay in refs and selected data is derived. Hosted 21st search requires sign-in; Motion MCP is unavailable. No third-party component templates were copied.

## Technical — THE BUILD ROOM

Completely replaced the invention/machine concept with an original, tactile overhead student-maker worktable. Four recognizable native object buttons represent the independent competitions: a laptop with meaningful original JavaScript for Codeathon; notebook/sketch/sticky notes for Ideathon; structural drawings, ruler and model materials for Branch-wise Hackathons; and a folding exhibition board/labeled concept model for Project Expo. A shared warm tabletop, matte grain, restrained shadows and desk lamp unify the composition. Mobile is a full-size vertical workbench, not a miniature desktop. No external photos, fictitious VJIT facilities, real-student-project claims, new packages, WebGL or autoplay sound.

Hover/focus subtly lifts the selected surface, activates relevant inner artwork, quiets other illustrations and shows the canonical event description directly beneath its title. Reserved captions keep every object’s hit area stable. Keyboard testing caught stationary-pointer scroll overriding focus; pointer previews now require actual movement. Focus return respects a later user choice instead of stealing it. The four selected-object openings use actual clicked bounds, untransformed SVG viewport size and resting tilt to seed the clone, then move/level it into native details with screen logic, note rearrangement, drawing masks or hinged board unfolding. Timelines last about 0.88 seconds; Close is available throughout, with RAF/timer/context/inert recovery and immediate reduced-motion bypass.

The Technical-only pavilion entry now expands into the same Worktable component, changes the view to overhead and illuminates its lamp pool. Shared table geometry aligns the handoff (1.41 seconds plus route commit). No shared transition/controller source needed changes this turn. Native event facts, both coordinators, rules/eligibility, optional supplied branch tracks, contact/registration links and main/additional images remain centralized; unknown data stays pending. Reusable workspace illustrations are the photo-ready missing/error fallback. Old assembly artwork and its mode hook were removed; see src/technical/README.md.

Verification: production build, 26-event integrity, eight focused workspace/Cultural/intro-session tests and targeted React/accessibility lint pass. Local 21st review reports zero errors/warnings with informational original-palette suggestions. Chromium desktop/tablet/mobile checks cover 1920×1080, 1440×900, 1366×768, 820×900, 390×844 and 360×844: all 24 object/detail combinations, stable caption/hit-area geometry, mouse/focus/touch, early Close, focus/scroll/selection return, Back/Forward, reduced motion, two-image broken-gallery fallback and optional supplied rules/eligibility pass with no runtime/GSAP errors or horizontal overflow. Eight additional desktop/mobile checks verify the opening clone’s actual source position and scale. The exact loaded GSAP module was used to inject entry/preview/opening failures; native interaction remains usable and normal animation/Back recover after restore. Fresh approved intro → homepage → all three category routes → Back passes. Physical devices, Safari/Firefox and screen readers remain unverified.

Protected hashes confirm homepage/VJIT, approved intro, Sports, Cultural Street, sponsors, event/assets data, registration, shared styles/dependencies and all shared route files are byte-identical to the baseline. Installed Frontend Design, UI UX Pro Max, Motion best practices, 21st local context/review and current Web Interface Guidelines informed the bespoke work. Hosted 21st search requires sign-in; Motion MCP remains unavailable. No templates or hosted generated components were used.

## Cultural — THE FESTIVAL STREET

Completely replaced the broadcast interface with one original illustrated festival street: layered architecture, a central arch, perspective paving, festoons, warm light, expressive district signage and real clickable poster surfaces. Performance Boulevard, Creator’s Alley and Challenge District share street geometry while district changes recompose architecture installations, floor graphics, lighting, typography and poster placement in a finite 0.85-second GSAP sequence. Physical-looking wayfinding signs replace channel tabs; a visible event directory and native quick-jump provide a direct alternative discovery path. On mobile, the same original poster surfaces form a compact, touch-friendly street wall.

Every existing Cultural event has its own centralized art direction and input-driven motion: rhythm, choreography, singing, dance, photography, moving frames, short film, clue-map, challenge symbols, tournament bracket, speed, versus and auction-board designs. No fabricated photographs or real-campus layout claims. Future event photographs use existing canonical images arrays; the posters remain the deliberate missing/error fallback.

Fullscreen native event details preserve all canonical fields, two coordinators, registration/contact actions and main/additional photograph support. Close restores the same district, position and opener. Keyboard verification found a one-control native dialog focus edge case; explicit boundary wrapping now retains focus, including when all contacts are unconfirmed. Reduced motion stays static. Initialization failures in Cultural route, district and detail motion leave usable content. The stage-origin entry uses lighting and choreographed festival banners, 1.49 seconds of timeline motion plus route commit, without homepage markup or animation changes.

Verification: production build, 26-event integrity check, seven focused district/session tests and targeted React/accessibility lint pass. Local 21st review reports zero errors/warnings, with informational palette suggestions for bespoke SVG art. Chromium visually reviewed desktop/mobile and tested 1920×1080, 1440×900, 1366×768, 820×900, 390×844 and 360×844: 78 poster detail openings, 18 directory openings, unobscured poster footers, native touch, keyboard, rapid district switching, focus/scroll return, Back/Forward, reduced motion and two-image broken-gallery fallback pass without runtime/GSAP errors or horizontal overflow. Injected Cultural route/district/detail animation failures remain usable. Fresh approved intro → homepage → all categories → Back passes. Physical devices, Safari/Firefox and screen readers remain unverified.

Protected hashes confirm homepage, VJIT/header, intro, Sports, Technical, sponsors, event/asset data, registration, shared CSS, dependencies, route provider and non-Cultural choreography are unchanged. No new packages or external media. Installed Frontend Design, UI UX Pro Max, Motion best practices, 21st local context/review and current Web Interface Guidelines informed original work; hosted 21st search requires sign-in and Motion MCP remains unavailable.

## VJIT logo rendering

The existing logo asset and header placement are retained. Simplified its white-background removal to a single color-preserving SVG alpha filter with sanitized fragment IDs, avoiding a nested SVG mask dependency that can render invisibly. No logo artwork, colors, sizing, header layout, intro or homepage spacing was replaced.

## Homepage spacing refinement

Preserved THE FESTIVAL IS YOURS design, original type sizes/colors, SVG details, entrance interactions and Sponsors. Homepage layout now uses a shared CSS Grid with a responsive 8–10px spacing unit, consistent gaps, more separated zone placement and a dedicated footer row. The SVG path/detail data is unchanged; only its layout viewport and static placement transforms adapt the same illustration. No homepage interaction or animation code changed.

Visually reviewed and browser-verified at 1920×1080, 1440×900, 1366×768 and 390×844: each fits one viewport, full illustration is visible, there is no horizontal overflow, and title/art/entrances/footer have clear separation. Font metrics and logo geometry compare exactly to the previous CSS. Smaller screens retain natural scrolling; Sponsors remains reachable. Keyboard/hover lighting, sponsor Escape/focus return, all three category transitions/Back, reduced motion and unchanged intro handoff/session behavior pass, without runtime/GSAP errors. Existing event checks and build pass. Physical-device and Safari/Firefox review remain outstanding.

Website code changes are limited to src/home/arena.css and the layout viewBox in src/home/FestivalArena.jsx. Shared header/logo, intro, category pages, data, interactions, animation handlers, transitions, assets and dependencies remain unchanged.

## Homepage: THE FESTIVAL IS YOURS

Replaced only the homepage presentation with an original interactive festival ground: sports court, cultural stage and technical pavilion, unified by ink/ivory/lime, original SVG scenery and the existing UDHBHAV typography. Header/college branding is unchanged. No external photography, fonts, component kits, WebGL or new dependencies. This illustration makes no real-campus geography claim; the previous concert concept asset remains available in the registry.

Three spatial entrance links activate the relevant lighting, court detail/ball, stage beam or digital pavilion. One zone is active at a time. Real event previews come from events.js via home/arenaData.js. The illustrated desktop regions share their entrance links' hit areas; mouse/focus are equivalent, touch navigates on the first tap. Returning to neutral restores the balanced scene. Motion is finite and input-driven; reduced motion preserves instant highlighting without animated transforms. Home SVG motion and existing route transitions own different nodes.

Mobile uses three legible venue signs with distinct original vector symbols and two real event names each. Its panorama is atmospheric and omitted on very short screens. Sponsors & partners is a secondary venue-style button, not a fourth category. Its native modal has a real empty state from data/sponsors.js, no invented sponsors/logos, focus containment, Escape/backdrop/close controls, opener-focus return and scroll/style restoration. Approved future records can populate the same showcase.

Verification: production build, existing event integrity checks, six unchanged intro-session tests, focused Biome React correctness lint, and 21st local review (zero errors/warnings; informational palette suggestions for original SVG art). Chromium checks cover desktop/mobile/compact/landscape, one active zone, actual event names, hover/focus/touch, stable entrance geometry, sponsor modal, route transitions/Back, reduced motion and full intro-to-new-home handoff. Physical devices and Safari/Firefox remain unverified.

Protected-file hash comparison confirms intro source/behavior, shared header/logo and styles, category pages/details, data/assets, registration/navigation/route-transition code, hosting identity and package files remain byte-identical. Scoped implementation is in src/home/, sections/Hero.jsx, pages/HomePage.jsx and data/sponsors.js. Installed skills informed a bespoke design; 21st hosted search/generation is not connected, and no templates were retrieved.

## Approved opening: THE CAMPUS TAKEOVER

Removed the visible imagined-ground/campus caption at the owner’s request. Scene illustration, timing, transitions and playback behavior are unchanged.

The approved nine-second continuous festival-ground film is now the production opening. The prototype scenery is byte-identical; animation keyframes, easing, camera movement, lighting, countdown and homepage handoff timing are preserved. Court, stage and technology pavilion share one imagined environment, explicitly not VJIT's actual campus. No new media, fonts, audio, WebGL or dependencies.

Playback is automatic once per browser-tab session, with no Pause, Play, Replay, Skip, progress or debug controls. `udbhav:intro:v1` is marked `complete` before animation initialization, so even a mid-animation refresh bypasses it. Route navigation, Back/Forward and returning home never replay it. Reduced motion bypasses immediately. Direct category visits retain their URLs and consume the opening rather than playing it later on return home. Blocked storage falls back to document memory.

The controller stays above the route provider. Homepage content is inert during playback, the normal hero entrance remains suppressed for this mount, and completion restores access and heading focus without scroll jumping. Escape, Space, resizing and hidden-tab events do not skip the film. Resize recalculates the measured handoff at the same playhead. Initialization failure restores the homepage immediately; a visible-tab progress watchdog recovers stalled playback. GSAP contexts/listeners/timers are cleaned up, including Strict Mode.

Retired the old montage scene, its controls and the isolated playback harness. The review entry now runs the same control-free website code. Main website: https://udbhav-2k27-vjit.arcaneharp16.chatgpt.site/ . Review URL: https://udbhav-campus-takeover-review.arcaneharp16.chatgpt.site/ . Each keeps its own hosting identity and private audience.

## Verification

- Six session tests pass (`node src/intro/introSession.test.mjs`): start-time claim/early reload, fresh sessions, legacy recorded sessions, reduced motion, direct category visits and blocked-storage memory fallback.
- Chromium: full nine-second automatic playback, exclusive 03/02/01 display, identity/handoff, no controls, Escape/Space cannot skip, early refresh, all three category links, Back/Forward, home return and same-session refresh.
- Fresh mobile session, 390×844 and 844×390 rotation, continuous playback after resize, no horizontal overflow, reduced-motion bypass and injected initialization failure that restores homepage styles. No runtime errors or GSAP warnings.
- Event integrity and production build pass. Homepage/category source, shared styles, navigation/transition code, assets and package files remain unchanged. Physical devices and Safari/Firefox remain unverified.

## Preserved website

Interactive single-screen festival-arena homepage; Sports nine-arena journey and four supplied Cricket photos; Cultural illustrated festival street and Technical Build Room; existing route transitions and supporting routes. Restored concert concept art and colored logo reference retain their provenance/disclosure. Event facts and media remain centralized, with unknown details null.

## Agent tooling

Project-local UI UX Pro Max, selected Vercel web/React skills, Anthropic frontend-design, 21st.dev and Motion AI Kit remain installed. Figma plugin authentication was verified. See UI_UX_SKILLS.md for separate local account/MCP setup still needed.

Prior opening/prototype verification is archived in docs/SESSION_HISTORY.md. Windows OneDrive requires a Git pull or repository download; it is separate from this cloud checkout.

# Next steps

Review THE ARENA TAKEOVER on physical iOS/Android, Safari/Firefox and screen readers. Preserve all nine visible full-name selectors, persistent floor, distinct sport identities, mobile composition, selected-state/focus/scroll restoration and Sports-only entry. Recheck rapid switching, early Close, reduced motion, failed initialization and Back/Forward after changes. Add only approved photographs through sportsAssets.js; retain the four supplied Cricket records and avoid official coverage claims. Canonical dates, times, venues, coordinators and contact/registration data remain pending. See src/sports/README.md.

Review THE BUILD ROOM on physical iOS/Android, Safari/Firefox and screen readers. Preserve the four recognizable full-hit-area object buttons, reserved captions, movement-based hover/focus precedence and vertical mobile layout. Recheck clicked-object origin/scale and table handoff after layout changes, early Close/Back, reduced motion and initialization failure. Supply only approved Technical images and confirmed rules/eligibility/branch tracks in canonical event data; follow src/technical/README.md. Keep the illustrated worktable/concept models distinct from real facilities/projects.

Review THE FESTIVAL STREET on physical iOS/Android, Safari/Firefox and screen readers. Preserve connected street geometry, three distinct district compositions, tilted poster hit areas, native wayfinding, visible directory and fullscreen detail focus/scroll return. Confirm schedules, venues, both coordinators and contacts in events.js; add only approved event photographs through images arrays. Poster designs remain the missing/error fallback. Keep the approved intro, homepage/VJIT, Sports, Technical, sponsors and all other transitions untouched.

Verify the VJIT logo on the owner’s browser after refreshing the new deployment. The original asset/colors/placement are retained; the rendering no longer uses a nested SVG mask.

The homepage spacing/grid refinement is verified at 1920×1080, 1440×900, 1366×768 and 390×844. Preserve the responsive spacing unit, separated art/entrance/footer rows, original type sizes and static zone-placement transforms. Recheck on physical devices and Safari/Firefox; let smaller/zoomed screens scroll rather than clipping content.

Review THE FESTIVAL IS YOURS homepage on physical iOS/Android and Safari/Firefox. Keep the shared VJIT branding, approved nine-second intro and existing category transitions unchanged. Verify hover/focus/touch lighting, small-screen signs and the Sponsors overlay. Add only organizer-approved sponsor records to src/data/sponsors.js; do not invent tiers, names or logos.

The intro’s imagined-ground/campus caption is removed; preserve the existing nine-second animation and control-free playback.

THE CAMPUS TAKEOVER is approved and integrated with automatic once-per-tab playback and no controls. Review the main and review URLs in a fresh browser session; a same-tab refresh intentionally bypasses the film. Preserve the approved animation unchanged. Physical-device and Safari/Firefox verification remain outstanding.

UI/UX tooling: pull the setup and restart the local agent; complete 21st.dev login on your own machine, enable trusted project MCP configuration and verify Motion connectivity. Figma plugin authentication is verified in this session; authorize the separate local Codex CLI only if using it. Verify skill discovery in Antigravity. See UI_UX_SKILLS.md. No website redesign is part of this tooling installation.

1. Obtain verified official logo files, real festival/event photography and approved posters. Replace the current concert concept art and logo display reference through src/data/assets.js; retain correct disclosure/provenance until approved replacements exist. Follow public/ASSET_GUIDE.md.
2. Confirm event descriptions/rules, date assignments, times, venues, both student coordinators and registration/contact details. Populate events.js; keep unknown values null. Verify destinations before enabling actions.
3. Add confirmed schedule entries and the Annual Day programme. Never infer dates/times from category order. Add only approved sponsors/partners.
4. Review Safari/Firefox, screen readers and physical iOS/Android devices, including mid-range motion performance. Current browser verification used Chromium on Linux.
5. Preserve the single-screen homepage and dedicated category routes. Test direct reloads, Back/Forward, rapid clicks, keyboard focus and interrupted transitions when changing navigation.
6. Keep THE CAMPUS TAKEOVER at its approved nine seconds. Test automatic new-session playback, start-time session claim, mid-playback refresh suppression, controls absence, reduced-motion bypass, failure recovery and navigation/history suppression after intro changes.
7. Codex and Antigravity should fetch the same GitHub repository before work and update the current handoff documents afterward. Preserve Sites identity and its separate deployment mirror.
8. Vercel deployment is ready if requested: Vite build to dist with committed SPA rewrites. Preserve owner-private access on Sites until the owner requests otherwise.

Optional sound is not implemented. Add it only if requested, with an explicit user-activated control.

9. Add approved Sports photographs in public/images/events/<sport-id>/ and populate src/data/sportsAssets.js. Verify main/additional images, crop, alt text and broken-image fallback before replacing the vector studies.
10. Review the Sports arena and nine opening effects on physical devices and Safari/Firefox. Recheck court framing after layout changes, native detail scrolling, source-position restoration, keyboard selectors and reduced motion.

- Cricket now has four supplied photos. Review those crops and provide approved images for the other eight arenas when available; no need to change the gallery component or page structure.

- Review the continuous Campus Takeover scene and homepage handoff on physical iOS/Android and Safari/Firefox. Confirm no controls, unchanged nine-second choreography and normal homepage/category navigation.
