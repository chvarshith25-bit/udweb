# Desi Renaissance integration

The homepage now uses the two responsive intro cuts, ticket artwork, 22 compressed user photos and 19 previous sponsor logos. The category routes retain their interactive detail pages. Both days include both categories.

The Sports route now uses ఆట FM. Its nine stations share the festival event records. The ticket transition and tuning controls support reduced motion.

The Cultural route uses పాట Records, fourteen illustrated covers, the Real Cricket gaming event and new vinyl and printed paper transitions. The festival has 23 events.

The prior implementation notes are in docs/SESSION_HISTORY.md.

Explicit `.jsx` and `.js` import extensions were added to resolve Windows case-insensitive module resolution collisions, and Cloudflare Pages SPA/caching/Node configuration (`public/_redirects`, `public/_headers`, `.nvmrc`) is ready for deployment.

The poster and /contact share a ticket-style footer with festival email, WhatsApp and Instagram links. Intro and FM share a tab-scoped mute preference.

When autoplay is blocked, the intro shows Unmute and a single tap enables audio without restarting the film.

The shared return transition stamps the festival wordmark onto a printed sunburst. Sports and Cultural keep their own entry animations and both return via the same paper sweep.

Gallery and Previous Sponsors retain automatic scrolling without separate Pause buttons.
