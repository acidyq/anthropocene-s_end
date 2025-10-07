Windsurf Prompt: Anthropocene’s End

1. Project Summary

“Anthropocene’s End” is a survival management simulation set years after a global nuclear war has plunged Earth into a perpetual nuclear winter. The remnants of humanity cling to life in scattered underground shelters across the United States, each struggling to survive the freezing wasteland above. The player oversees one such shelter, managing scarce resources, maintaining order, and making impossible moral decisions to ensure their people’s survival.

Unlike Fallout Shelter, where humanity’s end feels distant, Anthropocene’s End captures the bleak immediacy of extinction. Like Frostpunk, every action carries weight: the warmth of one room might mean darkness for another. The tone is somber and heavy, with occasional flashes of dark humor that highlight the absurdity of survival in a dead world.

Players will manage survivors, allocate labor, build rooms, ration food and heat, and face the moral decay of leadership under pressure. As the game progresses, shelters across the country can communicate via HAM radio, forging alliances, trade routes, and bartering networks—each decision shaping not just your shelter, but the fragile hope of rebuilding civilization itself.

This document focuses on developer clarity, outlining gameplay goals, tone, and systems design in preparation for implementation.

⸻

2. Core Technical Intent

Goal: Ship a browser-playable prototype with robust local persistence, clean modular architecture, and future-ready (but unused) backend scaffolding.

2.1 Stack & Project Layout
	•	Frontend: TypeScript + React + Vite
	•	Routing: React Router (configure basename for GitHub Pages)
	•	State: Zustand (serializable store slices; no non-serializable refs)
	•	Persistence: Browser localStorage and manual Savefile Export/Import (download/upload JSON file)
	•	Testing: Vitest + React Testing Library (store + component smoke tests)
	•	Code Quality: ESLint + Prettier; strict TypeScript settings (strict: true)
	•	Folders:
	•	/src – app code (components, systems, hooks, lib)
	•	/src/systems – resource, survivor, room, event, task, save modules (isolated)
	•	/assets – public domain placeholders; /assets/descriptions for art JSONs
	•	/server – Node/Express scaffolding only (not used in MVP)
	•	/.github/workflows – CI/CD (deploy to GitHub Pages)

2.2 Backend Scaffold (created now, unused at runtime)
	•	Create /server with:
	•	index.ts (Express app), routes/health.ts (GET /health), routes/version.ts (GET /version)
	•	package.json with scripts (dev, build, start), TypeScript config
	•	README explaining it is not wired to the client yet (no network calls)
	•	Purpose: establish future extension points (trading, world events, telemetry) without committing to multiplayer/sync now.

2.3 Persistence Strategy
	•	Primary: Zustand + localStorage (auto-save on significant state changes; throttle to avoid spam).
	•	Manual Savefiles: UI buttons for Save ➜ Download JSON and Load ➜ Select JSON.
	•	Include schemaVersion, timestamp, and a simple integrity checksum.
	•	Graceful migration function for older schemas (no breaking loads).
	•	No Cloud/Multiplayer: Do not implement or mention server sync; design store to remain portable if needed later.

2.4 Build & Deployment
	•	Vite base: '/anthropocene-s_end/', React Router basename to match
	•	GitHub Actions workflow for Pages deploy (build ➜ upload artifact ➜ deploy)
	•	Ensure local and production asset paths are identical (no absolute URLs)

2.5 Non-Goals (MVP)
	•	No real-time multiplayer or online trading
	•	No external databases or auth
	•	No server-side authoritative simulation

⸻

3. Explicit UI Goals

View & Layout
	•	Grid-based base view (side-view cross-section). Rooms snap to grid cells.
	•	Primary layout regions:
	•	Top HUD: resources (food, water, power, heat, morale) + currencies (Favor, Salvage, Precious Metals, Trade Goods) with tooltips and trend arrows.
	•	Left Sidebar: Rooms & Facilities palette (categories: Living, Utility, Production, Medical, Farming, Crafting, Control).
	•	Center Stage: grid canvas showing multi-level underground base, survivor sprites, room states, and activity icons.
	•	Right Context Panel: dynamic details for selected survivor/room/event (collapsible).
	•	Bottom Bar: event log ticker + clock/pause/speed controls.

Camera & Input
	•	Pan & Zoom: mouse/trackpad zoom; click-and-drag to pan; WASD for keyboard panning.
	•	Selection: left-click selects survivor/room; right-click cancels/clears current action.
	•	Tooltips: hover for costs, effects, operational states.

Build Flow
	•	Sidebar ➜ click room type ➜ ghost placement on grid ➜ cost summary ➜ confirm.
	•	Show resource/currency requirements (Salvage / Trade Goods / Precious Metals / Favor if applicable) before confirm.
	•	Validate placement (adjacency/support rules); inline error hints near cursor.

Survivor Assignment
	•	Drag-and-drop a survivor onto a room to assign a job (Fallout Shelter-style).
	•	Context panel: job, required skill, expected output, fatigue/heat impact; quick reassign button.

Scavenging (Missions Panel)
	•	Simple mission list (no world map in MVP). Columns: name, duration, risk, required crew/gear, expected yields (Salvage, Trade Goods, Precious Metals, Favor), depart/return times.
	•	New mission flow: choose destination profile (urban ruins, industrial yard, convoy ambush, frozen farmland), crew, gear, rations ➜ confirm.
	•	Danger model uses numeric danger score (0–100) with modifiers for crew skill, weather, gear, and morale.

Crafting (Inline in Room Panel)
	•	Crafting rooms expose recipes inline in the room’s panel: ingredients, time, output, and queue.
	•	Queue management (reorder/cancel); show shortages with quick links to scavenging.

Accessibility & UX
	•	Shortcuts: build (B), pause/speeds (Space/1–3), missions (M), save/load (Ctrl/Cmd+S, Ctrl/Cmd+O).
	•	Color-blind-friendly indicators (icons/shapes). Target 1366×768+.

⸻

4. Core Game Systems

Resource System – Food, water, power, heat, morale; production/consumption cycles.

Currency System – Four primary currencies govern trade, influence, and crafting:
	•	Favor – Represents trust, reputation, and social leverage. Earned through altruism or leadership; non-tradable, used to call in favors, sway decisions, or gain temporary advantages.
	•	Salvage – Scavenged materials (metal, electronics, tools). Primary crafting and repair currency.
	•	Precious Metals – Rare, high-value items used in advanced tech and luxury or black-market trades.
	•	Trade Goods – Tangible necessities (food, water, fuel, energy). Act as both resources and barter items.
	•	Currency values float dynamically based on scarcity, morale, and shelter condition.

Survivor System – Stats, needs, health, skills, relationships, and backstories.

Room System – Construction, upgrades, and resource production.

Event System – Random and scripted crises with moral trade-offs.

Task System – Assign survivors to work; performance influenced by stats and morale.

Scavenging System – Missions to collect Salvage, Trade Goods, Precious Metals, or rare gear. Danger evaluated via numeric risk score (0–100) with modifiers from crew skill, morale, weather, and equipment.

Crafting System – Survivors create tools, upgrades, and consumables using Salvage and Trade Goods. Recipes unlock via research or discovery. Efficiency and output tied to worker skill and equipment.

Save/Load System – Zustand-driven serialization with localStorage persistence and manual savefile export/import.

Art System – JSON-based descriptions mapped to public domain placeholders for future AI generation.

⸻

5. Strengthened Deliverables

Goal: Establish a complete, functional MVP with clean scaffolding, documented workflows, and extensible systems.

5.1 Project Scaffold
	•	.gitignore, package.json, tsconfig.json, vite.config.ts, and README.md pre-configured.
	•	GitHub Actions CI/CD configured via .github/workflows/deploy.yml for automated builds and deployments.
	•	Backend folder (/server) initialized but not wired to the client (placeholder for future expansion).

5.2 Core Gameplay Prototype
	•	Main Menu: Start, Load, and Settings.
	•	New Game Flow: initializes shelter with default survivors, resources, and random world conditions.
	•	Shelter Rendering: functional multi-level grid view with at least 6 grid rows and dynamic camera.
	•	Room Construction: functional demo allowing room placement, costing, and validation.
	•	Survivor Simulation: at least one survivor capable of performing tasks, assigned via drag-and-drop.
	•	Farming System: prototype of mushroom room generating food over time.
	•	Scavenging Demo: 1–2 missions with numeric risk scoring, randomized yields, and event feedback.
	•	Crafting Demo: functional recipe system producing small-scale upgrades or consumables.
	•	Event System: one moral-choice event with resource and morale consequences.

5.3 Data & State Management
	•	Zustand store: modular slices for resources, survivors, rooms, events, and scavenging.
	•	Persistence: autosave on key state changes; export/import JSON savefiles.
	•	Testing: unit test stubs for store and components (Vitest + React Testing Library).
	•	Linting: ESLint + Prettier for consistent code style.
	•	Type Safety: TypeScript strict mode enforced.

5.4 Assets & Documentation
	•	Art Placeholders: all temp art from public domain with corresponding JSON descriptors.
	•	JSON Descriptors: include tags, descriptions, and sources for each asset.
	•	Docs: detailed README covering setup, dev workflow, deployment steps, and asset handling.
	•	Contribution Guide: outlines branching, linting, testing, and commit conventions.

5.5 MVP Success Criteria
	•	Game launches locally via npm run dev and deploys to GitHub Pages without errors.
	•	Shelter rendering, room construction, scavenging, and crafting all operational.
	•	Manual savefile export/import verified functional.
	•	At least one narrative event integrated and reactive to player state.
	•	Code passes lint and basic unit tests.

⸻

6. Deployment Enhancements

Goal: Ensure seamless development-to-production deployment via GitHub Pages with reproducible results.

6.1 GitHub Integration
	•	Repository: https://github.com/acidyq/anthropocene-s_end
	•	Branch structure: main (stable), dev (active development).
	•	Configure GitHub Actions CI/CD pipeline using .github/workflows/deploy.yml:
	•	Run npm ci ➜ npm run build ➜ upload dist as artifact ➜ deploy to GitHub Pages.
	•	Auto-trigger on push to main.
	•	Cache dependencies for faster build times.

6.2 Vite & Router Configuration
	•	Vite base: '/anthropocene-s_end/' for consistent asset resolution.
	•	React Router basename='/anthropocene-s_end' to align with static hosting.
	•	Validate both local dev and production builds for identical routing and asset behavior.

6.3 Environment & Build Settings
	•	vite.config.ts includes environment-aware configuration:
	•	mode detection (development / production).
	•	Conditional logging and debug toggles.
	•	package.json scripts:
	•	dev: start local server with hot reload.
	•	build: optimized production build.
	•	preview: serve built files locally for QA.
	•	deploy: manually trigger GitHub Pages publish if needed.

6.4 Deployment Verification
	•	Verify deployment URL: https://acidyq.github.io/anthropocene-s_end/.
	•	Confirm static asset paths load correctly under subdirectory routing.
	•	Validate save/load persistence across sessions.
	•	README includes full deployment instructions, rollback steps, and known issues.

6.5 Continuous Improvement Hooks
	•	Optional GitHub Action job lint-test.yml:
	•	Run ESLint + Prettier checks on PRs.
	•	Execute Vitest unit tests in CI.
	•	Post summary to PR comments.
	•	Add future placeholder for backend-deploy.yml (disabled) to support server API once activated.

⸻

7. JSON Art Schema Example

Purpose: Every temporary/public-domain visual asset must include a paired JSON descriptor to enable future AI-assisted replacement. Store descriptors in /assets/descriptions/*.json and reference them from code alongside the placeholder asset path.

7.1 Schema (v1)

{
  "schemaVersion": 1,
  "assetId": "string",
  "category": "room|prop|ui|portrait|tileset|icon",
  "title": "Human-readable name",
  "description": "One-paragraph prompt-quality description",
  "tags": ["list", "of", "keywords"],
  "visual": {
    "composition": "Framing and major shapes",
    "palette": ["#hex", "#hex"],
    "lighting": "e.g., dim biolights, cold rim light",
    "camera": "orthographic side-view|isometric|close-up portrait",
    "style": "pixel art, 1x or 2x; gritty, industrial decay"
  },
  "usage": {
    "inGameScale": 1,
    "grid": {"cols": 3, "rows": 2},
    "frame": {"width": 64, "height": 64},
    "spritesheet": {"rows": 1, "cols": 4, "fps": 6, "loop": true}
  },
  "placeholders": {
    "imagePath": "/assets/placeholders/mushroom_room.png",
    "sourceUrl": "https://example.org/public-domain/mushroom_farm.png",
    "license": "Public Domain / CC0",
    "attribution": "If required, name of source/creator"
  },
  "aiGuidance": {
    "positive": ["underground farm", "bioluminescent glow", "condensation"],
    "negative": ["cartoonish", "bright saturated toy colors"],
    "variants": [
      {"id": "dark_cycle", "note": "low power mode"},
      {"id": "harvested", "note": "after output collection"}
    ]
  }
}

7.2 Example – Room: Mushroom Farm

{
  "schemaVersion": 1,
  "assetId": "room_mushroom_farm_v1",
  "category": "room",
  "title": "Mushroom Farm",
  "description": "A damp underground mushroom room lined with stacked trays; faint biolights and condensation on steel pipes; insulated bulkhead walls; steam wisps in cold air.",
  "tags": ["underground", "fungus", "farming", "industrial", "decay", "cold"],
  "visual": {
    "composition": "two-tier racks, left maintenance pipe, right access door",
    "palette": ["#2a2e32", "#556b6f", "#8aa38b", "#b9c2b0"],
    "lighting": "cool rim with green biolight accents",
    "camera": "orthographic side-view",
    "style": "pixel art 2x, gritty, subtle dither"
  },
  "usage": {
    "inGameScale": 1,
    "grid": {"cols": 3, "rows": 2},
    "frame": {"width": 64, "height": 64},
    "spritesheet": {"rows": 1, "cols": 3, "fps": 4, "loop": true}
  },
  "placeholders": {
    "imagePath": "/assets/placeholders/rooms/mushroom_farm.png",
    "sourceUrl": "https://publicdomain.example/rooms/mushroom_farm.png",
    "license": "CC0",
    "attribution": "N/A"
  },
  "aiGuidance": {
    "positive": ["bioluminescent trays", "steel pipes frost", "breath mist"],
    "negative": ["cartoon", "bright toy colors"],
    "variants": [{"id": "low_power"}, {"id": "overgrown"}]
  }
}



⸻

8. Documentation Requirements

Goal: Guarantee consistent developer onboarding, workflow transparency, and reproducible builds.

8.1 README.md
	•	Overview of the project and summary of gameplay goals.
	•	Installation instructions (npm install, npm run dev, npm run build).
	•	Explanation of persistence, savefile, and deployment systems.
	•	Developer guidelines: naming conventions, commit message standards, and pull request flow.
	•	Troubleshooting guide for common issues (build path errors, GitHub Pages routing, etc.).

8.2 CONTRIBUTING.md
	•	Branching model (feature branches from dev, merge via PRs).
	•	Code review checklist.
	•	ESLint + Prettier formatting enforcement.
	•	Testing requirements for new features.
	•	Workflow diagram showing CI/CD triggers.

8.3 DEPLOYMENT.md
	•	Step-by-step guide for GitHub Pages deployment.
	•	Instructions for verifying asset paths and validating routing.
	•	Fallback instructions for manual deployment (npm run deploy).
	•	Notes on environment variables and local .env handling.

8.4 ASSETS.md
	•	Policy for placeholder assets and JSON descriptors.
	•	Naming convention for descriptors (e.g., portrait_engineer_f_v1.json).
	•	Guidelines for maintaining consistent palettes and visual tone.
	•	Notes on AI generation workflows for future assets.

8.5 FUTURE_BACKEND.md
	•	Description of /server scaffold.
	•	Potential endpoints for trading, radio communication, and global shelter network.
	•	Security and privacy placeholder sections (for future multiplayer or sync features).

⸻

9. Nice-to-Have Backlog

Optional enhancements for later development milestones.

9.1 Systems Expansion
	•	HAM Radio Network: enable limited communications between shelters for trade, diplomacy, and event news.
	•	Caravan Trade: AI-controlled caravans exchanging Trade Goods and Salvage across settlements.
	•	Leadership Morale System: evolving player reputation impacting Favor generation.
	•	Weather & Season Simulation: nuclear blizzards, radiation storms, and rare warming events.
	•	Shelter Politics: introduce factions, internal elections, and mutiny scenarios.

9.2 Gameplay Features
	•	Advanced Crafting Tree: progressive unlocks with complex recipes.
	•	Research System: slow tech recovery through relics and rediscovered knowledge.
	•	Expanded Scavenging Map: visual mission nodes with global modifiers.
	•	Narrative Events: moral dilemmas that branch storylines or permanently change survivor behavior.

9.3 Technical Enhancements
	•	Procedural Generation: dynamic shelter layouts and randomized ruins for replayability.
	•	Analytics Logging: optional local analytics for balance tuning.
	•	Localization Support: modular string tables for multi-language builds.
	•	Accessibility Improvements: text scaling, high-contrast modes, input remapping.

9.4 Aesthetic & Audio
	•	Ambient Soundscape: low hums, drips, distant echoes for isolation.
	•	Dynamic Lighting Mock: simulated power failures and flickering illumination.
	•	Music System: adaptive tracks reflecting morale and temperature.

⸻

10. Future Expansion Notes

Long-term architectural vision — extendable beyond MVP.

10.1 Multiplayer Potential (Non-MVP)

While not planned for MVP, the modular structure (frontend + server stub) supports potential expansion:
	•	Turn-based async trading or diplomacy between shelters.
	•	Shared world state synchronized via lightweight API.
	•	Optional cooperative survival mode.

10.2 Cloud Integration (Optional Future Phase)
	•	Cloud save persistence via REST endpoints.
	•	User authentication and encrypted save storage.
	•	Integration hooks for telemetry and player metrics.

10.3 Modding Support
	•	JSON-defined events, rooms, and items.
	•	External mod folder auto-loaded on start.
	•	In-game mod manager UI for toggling community content.

⸻

11. Final Developer Notes

Tone & Philosophy:
The game’s heart lies in despair tempered by fleeting hope. Every subsystem—from resource graphs to survivor chatter—should reinforce the atmosphere of scarcity and moral ambiguity. Humor exists only as a coping mechanism.

Success is not prosperity; success is survival.