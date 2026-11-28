# Pocket Foundry — Development log

## 2026-11-27 — Handoff 004 runtime artwork approval

The owner confirmed that they created the artwork with AI assistance and approved public redistribution. Added the Handoff 004 runtime subtree and its manifest for Presentation 003. All 100 listed files matched the handoff byte counts and SHA-256 hashes, and all 52 scene image paths resolved. The Interface 001 production archives and provisional source crops remain outside Git. A physical-phone playtest is still pending.


## 2026-11-27 — Milestone 004 repository integration

- Integrated Presentation 003 source on local branch `presentation-003` from `main` at `5c0d530`. Phaser starts the presentation at 430 × 800 with FIT and CENTER_BOTH. The loader uses Vite's base URL and reports missing runtime assets in the canvas. The existing template scene files remain available in the source tree.
- Clean install first failed because the default npm cache was unwritable, then because the lockfile still resolved Phaser 3.88.2. Used a workspace npm cache and synchronized the lockfile to the declared Phaser 4.0.0 and its EventEmitter3 dependency. TypeScript 5.7.3 and Vite 6.3.2 retained their locked versions. The handoff adapter's default Phaser import also failed in Vite and Chromium. The named scene import resolved both failures.
- Verified `npm ci`, `npx tsc --noEmit`, `npm run build-nolog`, and the Vite development server. All 100 runtime manifest entries matched their byte counts and SHA-256 hashes, and all 52 scene image paths resolved. Chromium loaded the layout and all 52 images in both development and the production build served under `/pocket-foundry/`, with no uncaught page exceptions or HTTP errors during those runs. A production smoke check without the runtime payload showed the installation message after the expected layout 404.
- Chromium touch emulation at 390 × 718 verified the fitted portrait viewport, title navigation and fixed three-hero party confirmation, expedition and region screens, horizontal map drag, connected-node selection, all three hero hand tabs, valid attack and support drops, invalid drop cancellation, tap-to-target, transition input blocking, the reduced-motion bypass, and mock End Turn back to the map. Browser localStorage checks covered retirement before and after the first Rest, saving on arrival, resuming the pending Rest after reload, saving the Pass choice, deleting the checkpoint, and the corresponding History detail.
- Runtime art was installed locally from the handoff's `public/assets/pocket_foundry/` subtree and excluded from Git. Public redistribution remains pending. To reproduce locally, extract that subtree into the repository's `public/` tree before running Vite or building. A physical-phone test is pending. The new-run party screen confirms the prototype's fixed trio. The mock card resolutions and End Turn exercise interactions and navigation only. Cardcraft remains next, and the Giant's starter deck and economic hook remain open following the decision to shelve the HP-centric economy.

## 2026-11-27 — Art preproduction / Presentation 003

Read alongside GAME_DESIGN.md v0.4. This dated entry supersedes the old art-first priority and documentation-only handoff (§15); it does not silently change accepted combat mechanics. Owner approval remains authoritative.

### What is done
- 27 Ascent creature cutouts reviewed and prepared; 80 environment candidates, 15 shortlisted, six used in Stagecraft. Stagecraft 003 has 13 provisional compositions, relative sizes, ground anchors, inward-facing horizontal mirroring and camera experiments.
- Starter heroes selected: Giant (hands-on-belt), Shadow (corrected paired weapons), Apothecary (corrected open palm). Portraits 003 supplies twelve 512×512 WebP expressions. Full-body transparency and common portrait matte pending.
- Interface 001: nine compact glyphs, twelve illustrative symbols, two target markers, modular button and verified Pierce animation (5 frames, 256×198, contact pivot 201,101, 250 ms). Seven other effects banked; procedural substitutes approved in principle.
- VSlice Art 001 and Presentation 003 integration ZIPs prepared outside GitHub. Presentation 003 standalone canvas mock tested in Chromium with simulated storage; Phaser CanvasTexture adapter and real mobile behavior not yet verified. Repository inspected at abc785d331d1541d5f7598adfd178fa3eb410249: starter scenes and template images only; GAME_DESIGN.md is committed, production art and presentation code are not.
- Cardcraft: approved text-first card anatomy and expandable SP/MP pip direction; economic demos are illustrative, not production code.

### Accepted presentation
Title POCKET FOUNDRY, no subtitle/portraits; New Run, Continue, Heroes, History, Options. New Run locked if a Continue slot exists. Continue shows party/location/time and Resume/Delete. New Run selects heroes, expedition (working name Choir Spires), then The Ascent. Opaque scroll map with regional artwork around margins; horizontal drag; four rows visible; connected nodes only; dotted possible and solid deep-blue traveled edges. Experimental 13-column route and Hollow Gang finale are mocks, not final generation rules. Rest arrival saves even if healing declined; Retire before first Rest ends run, after Rest retains checkpoint; resume restores last checkpoint, Delete abandons. History tracks seed/outcome/choices; seed not yet driving generation.
Persistent bottom party HUD on route and battle: three portraits, shared HP bar, SP/MP underneath, space for party-wide tokens; Retire/Options consistent. Combat hand above HUD, background fills upper view. Map zoom/fade to battle. Portrait switches hero hand; drag card to legal target, drop confirms immediate resolution; invalid drop cancels. No separate Confirm or queued Fight action. End Turn passes to foes (mock currently completes stop). Expandable vertical resource pips to implement. Cards: name top, effect center, damage/range below, SP and MP centered in left/right footer halves; extra HP/Sneak cost in effect. Unaffordable remains visible. No bespoke card art needed.

### Combat decisions
Shared 60 HP, 3 SP/3 MP per player turn, uncapped generation, unspent SP/MP lost at turn end, independent decks, three draws each, free switching; no individual HP. Bucket turns retained. Six-card Shadow trial in v0.4 remains baseline, expanded 11-card candidate and 9–12 card starters under discussion. **Giant HP-centric economy and Exert deck shelved today; HP manipulation is optional, not a defining trait. Actual Giant deck/hook open.** Apothecary is field medic/alchemist; may manipulate HP/SP/MP, exact deck open. No new card numbers approved. Guard/mitigation, draw/reshuffle ordering, lethal HP payments, enemy behavior and starter sizes require decisions.

### Next
1. Verify public redistribution rights, import runtime assets and latest Presentation 003 adapter via Codex/local Git. Keep original/authoring art private. Preserve dependencies and unrelated work. Run npm ci, npx tsc --noEmit, npm run build-nolog, and real-phone smoke test. Report commit and actual results.
2. Cardcraft: implement approved card layout and resource pips; test affordability, long text, damage ranges, extra costs, targeting and hand overflow.
3. Design Giant and Apothecary decks, reconcile Shadow variants, settle mitigation and turn edge cases, author one encounter.
4. Pure TypeScript combat rules separate from presentation: legal immediate resolution, draws/discards, enemy phase, victory/defeat/restart; replace mock End Turn. Test real gameplay.
5. Later: audio, hero alpha, portrait matte, full-res backgrounds, additional effects, ornate UI, items/rewards and expedition expansion.

Update this log at each milestone with date, commit, tests actually run, completed/accepted decisions, rejected experiments, blockers and next task. Never claim generated packages or standalone mocks are committed or compiled until verified.
