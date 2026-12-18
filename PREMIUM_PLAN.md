# Premium Plan — 3D Interactive Gamified Portfolio
**Target:** https://rajboopathiking.github.io/ (verified 404 today — fresh build in repo `rajboopathiking.github.io`)
**Persona:** Boopathi Raj / DataNostradamus — Rust x Python x FastAPI x AI Systems
**Status:** ✅ FULLY IMPLEMENTED in `nebula-portfolio/` (Phases 1–4) — awaiting push to `rajboopathiking.github.io` repo

## 1. Concept
"Enter the DataNostradamus Nebula": visitor pilots a ship through a 3D star-map of your career. Projects = planets, skills = power-ups, sections = quests. Scroll = fly forward. Finish = unlock contact portal.
Visual tone: premium dark space, cyan + amber gold, glass HUD panels, Space Grotesk display + Inter body. Cinematic, not cartoonish.

## 2. Experience Map
| # | Section | 3D / Interactive Moment | Gamification |
|---|---|---|---|
| 0 | Boot screen | Initialising Nebula loader, warp-in | +10 XP Ignition |
| 1 | Hero — Command Deck | WebGL galaxy, mouse parallax, scroll-to-fly camera | Enter callsign, saved locally |
| 2 | About — Origin Station | Rotating orb with orbiting skill satellites | Click satellite -> skill card, +XP |
| 3 | Projects — Planet Atlas | 3D planet per flagship project in star-map | Click planet -> detail HUD, GitHub/PyPI links |
| 4 | Skills — Power-Ups | Skill trees / inventory grid, 3D icons | Hover/click unlocks, level bars animate |
| 5 | Journey — Mission Log | Timeline as flight path through asteroid rings | Scroll milestones trigger badges |
| 6 | Playground — Mini-Game | Canvas mini-game (dodge/collect orbs) or terminal typer | High score, shares favourite project |
| 7 | Achievements | Trophy cabinet | Badges: Explorer, Project Hunter, Skill Collector, Nebula Complete |
| 8 | Contact — Portal Gate | Locked wormhole portal | Unlocks at 100% exploration; resume download, email, GitHub, Medium, YouTube |

Flagship projects to feature first (from public profile): PyDataUI, Unified Nexus, pyrustapi/RustAPI, TorchDire + 36 repos. Local work (App, RAG, google_adk) can fill Playground/experiments after confirmation.

## 3. Gamification System (all client-side, localStorage)
- XP bar + Level in sticky HUD; toast on every unlock ("+50 XP — Planet Discovered: PyDataUI").
- Achievements (localStorage): first visit, visit all planets, click all skills, finish mini-game, reach portal, download resume.
- Progress ring "% Nebula Explored"; confetti/particle burst on level-up (canvas-confetti).
- Sound: optional, off by default, mute toggle (WebAudio blips, no assets).
- Leaderboard: NONE in v1 (no backend/accounts) — fake/global leaderboard avoided, this is honest client-only progress.

## 4. Tech Stack (GitHub Pages friendly)
- Vite + React + TypeScript (or plain Vite if lighter) — static export only, no server needed.
- three / @react-three/fiber + @react-three/drei + @react-three/postprocessing for 3D; GSAP ScrollTrigger or lenis for scroll-flight.
- framer-motion for HUD/UI animation, zustand for game state (XP/badges), canvas-confetti, lucide-react icons.
- Tailwind CSS. Fonts via Google Fonts. Images: generated/WebGL only, no heavy stock.
- Deploy: GitHub Actions -> Pages from `rajboopathiking.github.io` repo, custom 404.html.

## 5. Performance & Accessibility (premium = fast + usable)
- Lazy-load 3D, adaptive pixel ratio, pause WebGL off-screen, target <180KB gz initial JS excluding three (split chunks).
- Mobile: touch orbit, reduced planet count, no forced scroll-jacking; `prefers-reduced-motion` disables flight/parallax; full text alternative (SEO/no-JS fallback content: About, Projects, Contact as real HTML under canvas).
- Keyboard navigable HUD, aria-labels, focus states, contrast AA.

## 6. Build Phases
1. **Foundation (MVP):** Vite/React/TS shell, HUD (XP/badges), Hero starfield, About, Projects atlas (2D cards fallback), Contact. Deploy to Pages. ~40% effort.
2. **3D Premium:** full Three.js star-map, orbiting satellites, scroll-flight camera, planet detail panels, post-processing bloom. ~35%.
3. **Game Layer:** mini-game, achievements, sound toggle, level-up effects, portal unlock. ~15%.
4. **Polish/QA:** Lighthouse, mobile/reduced-motion passes, SEO/OG tags, favicon, README. ~10%.

## 7. Open Decisions
1. Stack: React+R3F (richest) vs vanilla Three.js (lighter/faster)?
2. Content: confirm bio, photo/avatar, resume PDF, email/socials, flagship project list/order.
3. Mascot: ship only, astronaut avatar, or text-only HUD?
4. Name/branding lock: "DataNostradamus Nebula" wording OK?

## 8. Risks
- 3D kills low-end mobile perf -> mitigate: quality tiers + fallback.
- Scroll-jacking annoys recruiters -> ship has "Skip flight / Classic view" toggle always visible.
- Timeline creep -> MVP deploys first, 3D layers on top.

---
**Next step on approval:** scaffold Phase 1 in this folder, deploy preview, then layer 3D + game systems section by section.
