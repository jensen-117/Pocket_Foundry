# Pocket Foundry — Living Design Record

**Version:** 0.4 · 2026-11-26  
**Status:** Art-first preproduction / experiment. Not a finalized game specification.

**Current milestone (2026-11-27):** Art-first preproduction has concluded for the initial slice. See [DEVELOPMENT_LOG.md](DEVELOPMENT_LOG.md) for current repository state, accepted Presentation 003 and Cardcraft direction, and the next integration tasks. The dated log supersedes the older preproduction priority and §15 handoff below. The Giant's HP-centric starter-deck proposal is shelved; his actual hook remains open. The historical v0.4 combat baseline remains in force unless explicitly superseded.  
**Authority:** The user approves design decisions. Accepted baselines, provisional experiments, idea banks and parked concepts are distinct. Do not promote a suggestion into a rule without approval.

**Current priority:** Establish a reliable repository/build workflow, then explore the world, lore, visual language and menagerie before expanding or implementing combat mechanics. The combat baseline below is pinned for later experimentation, not an instruction to start coding. See sections 10, 14 and 15 for the current handoff.

## 1. Agreed direction

- A mobile-first, portrait-oriented micro-Spirelike roguelike deckbuilder, delivered first as a playable website.
- Phaser, TypeScript, and Vite; GitHub for source control. The user has initialized the official Phaser TypeScript Vite starter template; installed versions and verification status are recorded in section 10. Deployment remains open.
- Three distinct player-controlled characters (not generic classes), each with their own deck; together they form a single party combat entity. Each run starts with a consistent initial hero configuration, which changes incrementally through acquired improvements.
- Favor tactile satisfaction, economical mechanical hooks, emergent combinations, and satisfying overpowered builds. Balance through experimentation, not an elaborate upfront superstructure.
- Prototype on real phones. Each build should be playable. Keep combat state/rules distinct from rendering without building a generalized engine prematurely.

## 2. Design vocabulary

**Hero mutation:** The cumulative mechanical transformation of a hero during a run. This is not inherently a separate creature or literal physical transformation. Exact upgrade categories, permanence and resource costs remain undecided.

**Economic hook:** A simple, distinctive rule governing how a hero converts, generates, preserves or spends resources or opportunities. Prefer hooks that permit several viable builds rather than prescribing one strategy.

**Efficiency tax:** An enemy or encounter rule that makes some otherwise efficient behavior less efficient. A tax should normally be a soft obstacle, not an absolute counter. A sufficiently powerful build may overwhelm a tax. Ordinary fights need not have a special tax.

## 3. Hero idea bank (examples, not locked classes)

| Hero | Economic hook |
|---|---|
| Gambler | Turns uncertainty into resources. |
| Smith | Invests resources into individual cards during combat, improving them. Persistence is TBD. |
| Devourer | Destroys cards to gain power. |
| Collector | Benefits from accumulating unused resources. |
| Revenant | Converts lost health into opportunities. |
| Conductor | Benefits from other heroes taking actions. |

Design hero one first, with a small card pool and a single compelling hook. Archetype names are working labels, not finalized characters. Rogue is the current starter-deck experiment (section 13). Other heroes may eventually enable, amplify or compensate for each other. No mandatory damage/tank/healer roles.

## 4. Encounter idea bank

| Enemy | Example efficiency tax |
|---|---|
| Armored Beetle | Numerous small attacks become less efficient. |
| Hex Weaver | Expensive individual cards become less efficient. |
| Mimic | Repeated use of the same card becomes less efficient. |
| Parasite | Ending turns with unused resources becomes costly. |
| Broodmother | Taking too long becomes costly. |
| Sentinel | Excessive investment in one hero becomes less efficient. |

Encounter spectrum: fodder/trash, regular fights, interleaved efficiency-puzzle fights, elites, and bosses. These may overlap rather than forming mutually exclusive categories. Develop a small roster of complementary enemies and compose rooms from their interactions. Prefer readable rules and recoverable mistakes. Test for oppressive or unavoidable combinations. Up to six enemies visible is a layout goal, not a mandatory room size.

## 5. Portrait combat UX

Proposed top-to-bottom order:
1. Encounter header / room status.
2. Enemy battlefield supporting up to six enemies in a flexible 2×3 arrangement. Adjust display bounds for short, tall, flying, jumping, burrowing and large enemies. Large bosses may occupy multiple visual slots; no positional combat rules implied yet.
3. Selected hero's hand, immediately adjacent to battlefield for short drags. The enemy battlefield remains front and center. Support displaying at least six cards in a single hero's hand, including additional draws or effects that enlarge hands/decks; normal draw remains three. Overlap, horizontal scrolling and enlarging a focused card are candidate presentation techniques. On mobile, use touch-accessible focus rather than requiring hover. Six displayed cards is a UI target, not an agreed hard hand-size cap or a change to the cleanup rules.
4. Three hero portraits acting as hand-selection tabs, not individual HP targets. Display shared party HP and resources persistently; provide a clear party-wide friendly target for cards.
5. Persistent combat controls and pile/resource indicators, placed after real-device tests.

Touch behavior:
- Tap hero portrait to select that hero and display their hand.
- Drag a card onto a legal enemy or the party target to play. Hero-specific effects may target a hero engine if later needed, not an individual health pool. Drag should preview legal targets; invalid release cancels without spending resources.
- Tap an enemy when not dragging to inspect name, HP, intent and other details. Tap another to change focus; tap the same enemy again to dismiss.
- Keep compact HP/intent indicators always visible; detailed explanations on tap. Proposed three intent glyph families: physical attack, magical attack, non-attack (buff, debuff, heal, cleanse, etc.). Attacks target the single party HP pool, so individual hero attack-target indicators are no longer needed. Enemy-targeted buffs, heals and other special intents can be explained on inspection. Exact damage visibility and mixed intents remain open. Do not rely on color alone.
- Hero full-body art may be used in selection, rewards or special action presentation even if normal combat uses portraits only.
- Touch hitboxes should not depend on exact transparent image silhouettes; test overlapping enemies and smaller screens.

## 6. Art direction — provisional

Illustrated static fantasy combatants with programmatic animation. User supplied BattleInkMaps references and subsequently eight fantasy combatant illustrations: rat creature, warg, goblin gunner, goblin trickster, orc brute, three-headed hound, horned polearm knight and ivory-armored sword knight. These are visual references, not approved characters or licensed repository assets. Their shared broad visual vocabulary: anime-influenced fantasy, clear silhouettes, expressive thin dark linework, broad cel shading, restrained gradients, muted materials and selective saturated accents. Avoid copying specific character designs when commissioning original assets.

Proposed master sizes: heroes/bosses 1536×1536; standard/small enemies 1024×1024; portraits/card illustrations 512×512; icons 128×128; battle backgrounds 1536×1024 (crop-tested for portrait). These are starting specifications, not fixed requirements. Preserve original aspect ratio and optimize derivatives for web delivery. Actual runtime display sizes depend on the viewport and encounter density.

Transparent character cutouts, clean edges, no baked-in shadows, glows, or particles when possible. Make ground shadows, attack movement, hit flashes, recoil, aura, energy vortex, sheen, damage numbers and other effects in Phaser. Use readable poses, silhouette tests at actual game size, and consistent light/shadow conventions.

Art pipeline: written style specification → commission/generate original images in independent sessions/tools → review → hand-fix → optimize → record provenance/license. BattleInkMaps packs are candidates for licensed in-game assets. Public listings for the Monsters Mega Pack and Side Battlers permit commercial use; exact pack terms and permission for third-party AI reference inputs must be checked. Do not publish raw purchased packs in a public repo. Do not treat AI-generated origin as blanket permission for re-use. 32rogues excluded unless explicit permission is obtained. Maintain an asset manifest.

Sources: https://battleinkmaps.itch.io/monsters-mega-pack ; https://battleinkmaps.itch.io/60-side-battlers ; https://battleinkmaps.itch.io/lydia-fantasy-rpg-character ; https://sethbb.itch.io/32rogues

## 7. Parked idea: autonomous companions (OUT OF SCOPE)

Park this idea for another game or a future reconsideration; do not implement companions in Pocket Foundry. Original concept: a hero may have a creature companion that acts automatically under deterministic, visible triggers. Player controls heroes; companions need no independent hand or extra turn. Run rewards could offer hero card development versus companion development. Example triggers: every third attack, unspent energy at turn end, or an ally blocking damage. Consider the companion a possible expression of build mutation, not a requirement or replacement for hero mutations. Preserve the idea as a separate design seed, not part of this prototype.

## 8. Iterative build plan — parked until art-first preproduction

| Build | Experiment | Success criterion |
|---|---|---|
| 001 | Card manipulation | Dragging, targeting and impact feel good on a phone. |
| 002 | Hero One | A single economic hook is enjoyable. |
| 003 | Enemy puzzles | Identical cards feel different against different enemies. |
| 004 | Build emergence | A small card pool supports distinct strategies. |
| 005 | Hero Two | Cross-hero interactions are interesting. |
| 006 | Hero Three | Party composition adds meaningful possibilities. |
| 007 | Hero mutations | Micro-upgrades produce divergent builds. |
| 008 | Expedition | A short, complete, replayable run. |

Treat ordering as provisional: introduce simple run rewards as soon as build divergence needs testing. No accounts, multiplayer, backend or large content architecture needed for the first prototype.

The user endorsed a repeatable three-hero combat laboratory as the eventual first playable direction: direct entry into combat, one real Rogue engine and two temporary/simple hero decks, three hand tabs, shared resources, a small encounter and immediate restart. This can combine the early experiments above and expose cross-hero resource conversion earlier. The placeholder decks, enemy statistics, UI details and implementation plan are not locked. No combat implementation is authorized at this stage; establish the art pipeline and explore the world first.

## 9. Next design questions

- Which world and first hero establish the tone? Setting candidates: alchemical frontier, living industry, age of homunculi; all provisional.
- Test the accepted shared 60 HP / 3 SP / 3 MP baseline with local secondary economies (sections 11 and 13). Confirm draw, reshuffle and cleanup edge cases.
- Can a hero's improvements change rules as well as numbers? What resets after each fight versus after a run?
- How should physical and magical mitigation differ? What are the exact rules for HP costs, party protection, enemy special effects, and encounter-end healing? Individual hero HP and incapacitation are not in scope.
- How much targeting and intent detail should remain persistent without overwhelming the portrait screen?

## 10. Repository and development environment — current status

Repository: https://github.com/jensen-117/Pocket_Foundry (public, default branch `main`). The user initialized the official Phaser Vite TypeScript starter template. Direct repository metadata, the complete directory tree and key source files were successfully read in ChatGPT. The current template is not a combat implementation.

| Component | Observed configuration / status |
|---|---|
| Phaser | `4.0.0` in package.json |
| TypeScript | `~5.7.2` |
| Vite | `^6.3.1` |
| Dependency lockfile | package-lock.json present |
| Entry point | src/main.ts; src/game/main.ts |
| Scenes | Boot, Preloader, MainMenu, Game, GameOver (template) |
| Canvas | 1024 × 768 landscape template; portrait adaptation deferred |
| Local development | Vite port 8080 |
| Build / typecheck / mobile smoke test | Not yet verified |
| Design record | Ready for Codex to commit; ChatGPT write attempts failed |

GitHub metadata reports account pull/push/admin permissions, but ChatGPT's GitHub integration returned HTTP 403 `Resource not accessible by integration` on attempted creation of `docs/GAME_DESIGN.md`. OpenAI's GitHub integration documentation describes the regular ChatGPT app as read-only: https://help.openai.com/en/articles/11145903-connecting-github-to-chatgpt. The user has Codex available for repository writes. Do not repeatedly troubleshoot GitHub permissions in regular chat merely because account metadata reports push access. Actual Codex write access still needs to be confirmed by a successful commit or PR.

**Collaboration workflow:** User approves direction; ChatGPT and user explore lore, art and design, prepare specifications and review repository changes; Codex implements explicitly authorized tasks, tests and commits; GitHub carries the shared authoritative record. Future design changes should be reflected in version-controlled documentation with decision status intact. No assumptions that agents share conversation history.

**Proposed environment acceptance test (separate from the documentation-only handoff):**

```sh
npm ci
npx tsc --noEmit
npm run build-nolog
npm run dev-nolog -- --host 0.0.0.0
```

Run from the project root. Then test the served template on a real phone on the same local network, using the host's LAN IP and port 8080. The no-log commands avoid the template's optional telemetry. Do not change dependencies or remove telemetry scripts simply to perform the documentation handoff. If an environment test fails, report it before proposing changes. No deployment target selected yet.

## 11. Combat economy — accepted prototype baseline

- Shared party pools: 60 maximum HP for the expedition; start each player turn with 3 Stamina Points (SP) and 3 Mana Points (MP). Any hero can spend or generate either resource; cards may have zero, one, or both costs, and may convert one resource to another. Unspent SP/MP are lost at end of turn; replenish to 3/3 each player turn. No generation cap initially. HP persists between encounters. No separate hero HP; party reaching zero ends the run. HP costs are payments rather than damage and bypass Block; exact lethal-payment rules TBD.
- Secondary economies are local to heroes or targets, and should express their distinct economic hooks. Example: Rogue generates/spends Sneak; Archer applies and cashes in target-specific Mark; Berserker pays HP for power; Mage may manipulate MP and SP; Knight/Tank is initially envisioned as primarily SP-demanding, while Rogue uses both. HP is a third spendable currency where appropriate (e.g., Berserker). These are candidates, not locked classes or keywords.
- Shared pools create opportunity costs between heroes. Local hooks create reasons to invest in a hero now for payoff later. Avoid a universal third resource on every hero merely for symmetry.
- Prototype with finite cards/actions; resource generation is useful but zero-cost cycling may produce unbounded loops. Test before adding restrictions or balancing rules. Strong or finite explosive combos are welcome.
- Example turn (illustrative numbers): Rogue spends 1 Stamina to generate 2 Sneak; Mage spends 1 MP to generate 2 Stamina; Rogue spends 2 Sneak + 1 Stamina for damage; Knight spends 2 Stamina + 1 MP for protection/damage. This leaves 1 Stamina and 1 MP from a starting 3/3.
- First UX test: shared resource indicators visible regardless of selected hero, with hero-specific counters visible only where relevant. Test resource deltas on card drag and readable legal-target highlighting.
- Compare against independent pools only after actually playing the shared model. Test whether defense and resource competition create meaningful rather than automatic allocation. Variable hero stat contributions are deferred; the future model may aggregate contributions from zero, but the prototype uses fixed 60/3/3.

## 12. Art bible addendum — color and Marvel Method

- Art-first Marvel Method: discover or commission an evocative illustration, invent character/encounter mechanics from it, implement the behavior, playtest, iterate. User authors the design; assistant helps articulate and implement it.
- Use Sanzo Wada color combinations to choose intentional color relationships, and Kerrie Lake's Resurrect 64 as a supporting vocabulary of value ramps. This is a proposed hybrid workflow, not mandatory quantization or a fixed global palette. Specify dominant, secondary, accent and shadow colors using hex codes for each original asset; retain flexibility for existing licensed art.
- Continue the illustrated fantasy style from section 6. Use written style guidance to commission new assets, with original designs and clean transparent combatant cutouts. Confirm licenses before providing third-party assets to generators or publishing them.
- Reference: https://www.wada-sanzo-colors.com/inspiration/color-picker (page accessible, interactive picker not directly operated); https://sanzocolors.com/ (digital Wada catalog); https://lospec.com/palette-list/resurrect-64 (Kerrie Lake's palette, creator permits commercial game use in comments).
- User-supplied reference: Game Boy × Lospec Resurrect 64 four-color ramp chart, credited to Kerrie Lake and inspired by TheWolfBunny. The chart is a reference for tone families; use exact hex values from the original Lospec palette.


## 13. Combat rules — pinned prototype baseline

### Accepted first-playable baseline

| Item | Rule |
|---|---|
| Party | Three unique characters, one combat entity |
| Party HP | 60 max; shared; persistent across encounters |
| SP / MP | Shared 3 / 3 per player turn; generated resources may exceed starting values |
| Decks | Three separate decks, six unique cards per hero initially |
| Hands | Draw three per hero per player turn; UI supports displaying at least six cards per hero |
| Activation | Free hero switching; play from any hand in any order |
| Targeting | Individual enemies; friendly HP/protection targets the party |
| End turn | Unspent SP/MP lost; resolve end effects; hand cleanup details to test |
| Defeat | Party HP reaches zero |
| Later | Consider 9–12 starting cards, variable character resource contributions, rewards and mutation paths after the blob works |

SP thematically represents physical exertion; MP supernatural exertion. Exceptions and conversions are encouraged when they express character identity. HP is also spendable via appropriate moves. No mandatory new currency for every character. A tank/knight primarily demands SP; the Rogue consumes both SP and MP, and the Mage can manipulate the shared economy. Test cross-hero competition and conversion, not three separate turns. Do not balance all possibilities upfront.

### Bucket-turn lifecycle (accepted logical model)

Player upkeep → draw → main → end → switch → enemy upkeep → draw/options (if applicable) → main/actions → end → switch back. The enemy lifecycle mirrors the player logically; do not invent enemy decks merely for symmetry. Upkeep resolves start-of-turn effects; draw fills hero options; main permits any affordable legal card; end resolves end-of-turn effects and cleanup; switch hands control to the other side. Represent these as logical event boundaries, not necessarily user-visible UI screens. Exact refresh ordering relative to upkeep triggers, hand discard/retention, reshuffle and enemy action ordering are implementation details still to settle. Initial implementation suggestion: discard remaining hand at turn end, reshuffle discard when draw pile is empty, replenish SP/MP before resolving upkeep effects; explicitly mark these defaults as provisional.

### Rogue starter deck — endorsed concept; values provisional

Rogue secondary resource: Sneak, persists between turns, resets per encounter. Generate and spend Sneak; no compulsory separate actions.

| Card | Cost | Effect |
|---|---|---|
| Quick Cut | 1 SP | Deal 5 physical damage. |
| Hide | 1 SP | Gain 2 Sneak. |
| Ambush | 2 Sneak | Deal 9 physical damage. |
| Pickpocket | 2 Sneak | Gain 2 SP. |
| Shadow Step | 1 MP | Gain 3 Sneak. |
| Preparation | 0 | Draw a card from Rogue deck; gain 1 Sneak. |

The six cards are a working starter set, not balanced or finalized. Test draw and generation loops, and whether Sneak builds can serve as party batteries or damage engines. Other hero names, card pools and world fiction remain undecided. Characters are unique individuals; invent them from evocative art and fill in histories and mechanics using the Marvel Method. No pets in scope.

### Rogue equipment and expanded deck — new idea bank, not accepted replacement

The user proposed a compact hero loadout: name, weapon, damage type, armor and weakness. Equipment acquired during a run might change how existing cards behave, rather than simply add damage. Illustrative configurations:

| Attribute | Starting candidate | Example run upgrade |
|---|---|---|
| Name | Rogue (working label) | Rogue |
| Weapon | Dagger | Stiletto |
| Weapon damage type | Slash | Pierce |
| Armor | None | Leather Armor |
| Weakness | Pierce | Slash |

Armor might also contribute to the party's HP. No equipment stat system, weakness modifier, targeting change, or HP contribution formula is approved. In particular, how a hero-specific weakness interacts with the single shared party HP pool remains unresolved; do not introduce separate hero HP or enemy hero targeting to make it work.

The user also proposed an expanded starter-deck candidate:

| Card | Copies | Candidate concept |
|---|---:|---|
| [Type] Attack | 3 | Attack damage type derives from the equipped weapon (Slash Attack with a dagger). |
| Hide | 3 | Generate Sneak. |
| Ambush | 1 | Existing Sneak payoff. |
| Sprint | 1 | Replaces Pickpocket in this candidate; exact cost/effect not yet confirmed. |
| Shadow Step | 1 | Existing Sneak generator. |
| Preparation | 1 | Existing draw and Sneak effect. |
| Shadow Flurry | 1 | Drain all Sneak and perform [Type] Attack N times, where N is Sneak consumed. Cost, damage, attack triggers and other interactions TBD. |
| Total | 11 | Alternative expanded deck, not the accepted six-card baseline. |

The six unique cards and three-card draw remain the accepted initial experiment. Do not infer that Sprint retains Pickpocket's effect, that all attacks inherit weapon properties, or that Shadow Flurry has finalized costs or damage. Preserve these ideas for later discussion.

### Deferred implementation notes

When authorized, a small pure TypeScript combat model can own state and rules while Phaser owns input, presentation and animation. A successful legal card drop, not a drag in progress, commits the action. One candidate structure is `src/game/combat/{types,state,rules,cards}.ts` plus `src/game/scenes/CombatScene.ts`; not a prescribed architecture. A resolving card should provisionally remain outside the discard pile until its effects finish, so it cannot draw itself. Prior wireframes and interactive economy experiments were illustrative only, not production code.


## 14. Art-first preproduction — endorsed direction, working pipeline

The user endorsed the broad visual direction and wants to explore naturalistic fantasy with expressive exaggeration. Ground anatomy and materials in believable forms, then exaggerate silhouette, gesture, proportions and personality as appropriate to the subject. Wolves may be more naturalistic than goblins and still share a visual language. Favor thin locally colored linework, broad cel-shaded masses, restrained gradients, selective painterly details, muted material colors and concentrated saturated accents. This is an aesthetic direction, not a finalized style calibration.

**Fantasy informs mechanics.** Explore the world, its inhabitants, cultures and creatures before assigning combat roles, cards or stats. The setting, lore, character identities and reason for expeditions remain open. The earlier alchemical frontier, living industry and age of homunculi ideas are examples only; none is canon. Do not infer lore from the working title Pocket Foundry.

### Working art pipeline

1. Find an evocative subject through lore, nature, mythology, costume, shapes or original concepts.
2. Select an intentional color harmony using Sanzo Wada as inspiration; use Resurrect 64 as a supporting shading vocabulary. Assign dominant, secondary, accent and shadow colors in hex; not a mandatory global palette or quantization.
3. Prepare a brief for anatomy, silhouette, personality, pose, materials and rendering. No compulsory combat mechanics.
4. Draw, commission, generate original art, or choose properly licensed existing assets. BattleInkMaps remains a possible source; original custom illustration is equally welcome.
5. Review style, anatomy, proportions, silhouette, palette, edge quality and readability at actual phone display sizes. Iterate and hand-fix as needed.
6. Prepare transparent, optimized game derivatives; retain masters privately. Record display bounds, ground contact/shadow and animation anchors where useful. Runtime Phaser effects remain separate from baked art.
7. Record provenance, rights and approval status. Only after the art/lore is compelling, derive character identity and gameplay behavior collaboratively.

Illustrative custom color studies from the discussion (not exact Wada combinations or official Resurrect 64 ramps):

| Study | Five-color harmony |
|---|---|
| Woodland trickster | `#28352B` `#697A4F` `#A7B66E` `#D97949` `#E1C9A5` |
| Ivory wanderer | `#34313D` `#77766A` `#B7AE98` `#E5D9C1` `#A65D50` |
| Abyssal beast | `#1C1B2B` `#403B50` `#71677E` `#AE5267` `#E6A15D` |

These are examples of color relationships, not assigned character colors. Master asset sizes and licensing cautions from sections 6 and 12 still apply. A first original creature style-calibration exercise is proposed; no subject selected and no final assets approved.

### Menagerie exploration (not a roster or taxonomy of the setting)

The user expressed enthusiasm for humanoids, beasts and invertebrates; other candidate families remain open:

| Family | Example creative territory |
|---|---|
| Humanoids | Goblins, bandits, knights, unfamiliar peoples and cultures. |
| Beasts | Wolves, boars, great cats, unusual wildlife. |
| Invertebrates | Beetles, spiders, mantises, centipedes. |
| Constructs | Animated armor, golems, artificial life. |
| Botanical | Fungal colonies, root creatures, predatory plants. |
| Supernatural | Spirits, revenants, demons, inexplicable beings. |

No creature counts, factions, biomes, enemy mechanics or setting canon are implied. Prefer a few evocative and coherent illustrations over a large mechanically prescriptive roster. Explore lore and menagerie together, allowing either to inspire the other.

### Asset organization — proposed only

Keep references, concepts, masters and approved source artwork in a local/private art workspace. Later, consider `docs/ART_BIBLE.md`, `docs/ASSET_MANIFEST.md` and game-ready assets organized under `public/assets/` by heroes, monsters, backgrounds, portraits, cards and icons. Do not create speculative folders or duplicate source artwork now. The manifest should identify asset provenance, license/redistribution permission, approval status, palette and practical animation metadata. Never publish purchased raw packs or unapproved reference images in this public repo. No uploaded reference artwork has been committed by ChatGPT.

## 15. Current handoff to Codex

**Immediate authorized task: documentation only.**

- Inspect `jensen-117/Pocket_Foundry` on `main` before writing. The Phaser scaffold was already created by the user; do not recreate it.
- Store this complete v0.4 record as `docs/GAME_DESIGN.md`. Preserve content and decision-status distinctions. If a file already exists, inspect it; do not silently overwrite unrelated or newer user work. Report conflicts for reconciliation.
- Verify the stored text matches this source, and commit the documentation-only change with a message such as `docs: establish Pocket Foundry living design record v0.4`. If direct commit is unavailable, use the supported branch/PR workflow and report the resulting link and merge status. Report failures accurately.
- Do not modify source code, dependencies, configuration, lockfiles, existing assets or licenses. Do not implement combat, equipment, enemies, menus, deployment or a generalized engine. Do not upload reference images. Do not create speculative art/lore documents or folders yet.

After the documentation handoff, the next technical milestone is environment verification (section 10), requiring a separate instruction. The next creative milestone is collaborative lore and world exploration, followed by style calibration and menagerie development. Combat implementation remains parked until the user explicitly authorizes it. When implementation resumes, use the pinned baseline in sections 11 and 13 and the eventual three-hero laboratory direction in section 8, not unapproved ideas as requirements.
