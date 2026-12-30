# LTG Studio Archive — Directive 001
Date: 2026-12-14
Status: WORKING / NOT ARTIST-APPROVED

## Authority
Artist: originating material; approves initial concepts and public release. Executive Studio Director: intermediary design, implementation, testing, production and recommendations. Never merge, publish, purchase or make irreversible public-facing changes without authorization.

## Repository and preservation
Production repository: Littletingodmusic/Littletingod-site
Protected baseline by process: main (the existing published website). No files changed on main.
Project branch: studio/project-001-universe
Proposed new experience: universe/index.html
The main branch's root index.html and CNAME stay untouched. Browser-only field log is localStorage, not a database.

## Audited GitHub assets, 2026-12-14
- Site architecture: one static root HTML site + CNAME + 16 image/audio assets; no framework or build system.
- Images: hero-ltg.jpg; ltg-symbol.jpg; tin-god.jpg; phantom-girl.jpg; phantom-industrial.jpg; phantom-reese.jpg; phantom-window.jpg; Pocket-full-of-rain-cover.jpg; pouring-rain-cover.jpg; secluded-soul-cover.jpg; modern-crusader-cover.jpg; kdyw-cover.jpg; jericho-cover.jpg.
- Audio: kdyw-preview.mp3; jericho-preview.mp3; pouring-rain-preview.mp3.
- Root HTML references one verified embedded YouTube film: Pocket Full of Rain (yNBxSbI0xjc).
- Existing root page links to Apple Music catalogue, several DistroKid singles, Spotify Save Point and official social channels.
- No verified film-specific video IDs or stills for Fluent, WCILU, Save Point or Empty as the Night in this repository. Do not present invented video embeds. Link channel until those IDs are separately verified.
- User-provided working images in this project were reviewed as a contact sheet but lack project/title metadata in the repository; do not silently assign to a film or publish them.

## Locked artistic continuity
- Public positioning: original songs, original music videos, original worlds.
- Emotional entry: human relational tension, residue and attempts at connection.
- World facts: WCILU (Tick, princess, fallen titan/chest city); Save Point (Jenkins, Ava, Frog, pale stone/industrial fantasy); Empty as the Night (Cairn, Vela, waltz/dungeon); Fluent in Your Almost (Abbot, Lyra, industrial post-hardcore).
- No paintbrush, distressed brush or brushstroke type.
- Characters should feel lived-in and imperfect rather than generic ideal models.
- Final motto: "The music is the soul. Everything else listens."
- Site is not permitted to supplant or alter publicly released canon; world field notes are interpretive companion material.

## Project 001 work log
- Created separate branch from main before edits.
- Implemented independent Universe route with unique responsive visual system; four world field-note dialogs; a local-only personal signal interpreter and clear-log control; click-to-load verified film embed; real local MP3 preview; three-fragment playable checkpoint with keyboard and mobile controls; six linked real releases.
- Draft is explicitly not deployed. Only artist can approve merge / publication.
- Key editorial limitation: visuals for four worlds are procedural CSS, not verified production film stills. Their story text is provisional world copy.
- Operational limitation: browser play-test and mobile network verification still required before release; static code review is not equivalent to full device QA.

## Decision register
D001 — Leave main, CNAME and current public site untouched. LOCKED.
D002 — Build with HTML/CSS/vanilla JavaScript first. No framework, package install or monthly hosting costs. TESTABLE / REVERSIBLE.
D003 — No fabricated film links, images, credits or track previews. LOCKED.
D004 — No autoplay; embed only on click. LOCKED.
D005 — Game is explicitly a companion sketch, not represented as the official film's gameplay. LOCKED.
D006 — Private journaling must remain on device, no tracking. LOCKED.
D007 — World field notes can be improved with artist review but need new material/evidence to contradict established canon. LOCKED.

## QA checklist
[ ] Verify the new route in a browser on mobile and desktop (GitHub branch alone is not a deployed preview).
[ ] Test save/reload, game win/reset, pointer controls, modal keyboard focus and escape.
[ ] Confirm each third-party streaming destination and embedded YouTube playback from an HTTPS preview origin.
[ ] Confirm social icon/link metadata and responsive typography on iPhone.
[ ] Collect explicit public-launch approval before merge.
