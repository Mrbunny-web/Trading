# TODO - TrackMyTrader bugfixes

## Roadmap page fixes
- [ ] Refactor `js/roadmap.js` to stop creating/loading its own `roadmapData` and instead use the already-loaded roadmap from `data/roadmap.js`.
- [ ] Remove dependencies in `js/roadmap.js` on `StorageManager`, `STORAGE_KEYS`, and `DEFAULT_ROADMAP`.
- [ ] Update `js/roadmap.js` to bind to the existing roadmap.html DOM (stage checklists) or ensure required DOM exists.

## Toast/API fixes
- [ ] Normalize `showToast` signature so calls across the project are consistent.
- [ ] Update toast call sites in `js/auth.js` and any inline scripts in HTML.

## Auth fixes
- [ ] Verify `js/auth.js` bootstraps correctly and that login/logout/route protection works on all pages.
- [ ] Fix any scoping/brace issues if found during runtime testing.

## Verification
- [ ] Start server and check browser console for remaining runtime errors on: index/login/roadmap/progress/rewards/settings.

