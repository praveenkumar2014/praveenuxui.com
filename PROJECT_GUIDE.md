# PRAVEENUXUI project guide

## What is where

- `site/` is the static site copied into the Docker image.
- `site/px-enhance.js` owns the landing prompt and the in-page AI workspace. It is the only place new product UI should be added.
- The landing prompt is injected into the existing `.hero`; submitting it opens the workspace with a multi-agent answer.
- The original Nuxt runtime, GSAP, WebGL character, basis transcoder, custom cursor and 90 transition frames are preserved. Their image assets are replaced with Praveen's supplied artwork.
- `assets.py` regenerates favicons, OG images, profile assets, WebGL KTX2 textures and transition frames from the supplied images. Run it after changing any source image.
- `rebrand.mjs` regenerates copy and brand markup from the original Nuxt mirror. Run it only after changing copy or metadata.
- `.opencode/agents/` contains project-local subagents: UX reviewer, asset auditor, deploy guard and memory steward.
- `.opencode/skills/praveenuxui-workspace/` contains the workspace rules and workflow.
- `.claude/learning/session-learnings.md` is the durable project memory.
- `opencode.jsonc` asks for approval before push, SSH, Docker and POST curl commands.

## Asset map

| Slot | File | Source |
| --- | --- | --- |
| Brand logo | `site/img/praveenlogo.png` | `~/Downloads/praveenlogo.png` |
| Profile avatar | `site/img/px/profile-avatar.jpg` | `~/Downloads/creations/praveen2.png` |
| Personal photo | `site/img/px/personal-photo.jpg` | `~/Downloads/creations/praveen_portfolio.png` |
| AI agent image | `site/img/px/brain-icon.png` | `~/Downloads/creations/robo.png` |
| Project art | `site/img/px/project-*.jpg` | three distinct crops of `~/Downloads/creations/pranu.png` |
| WebGL portraits | `site/webgl/**/*.ktx2` | `praveen_portfolio.png` (home) and `pranu.png` (work) |
| Transition frames | `site/img/transition/transition-*.webp` | `praveen_portfolio.png` |

## Multi-agent workspace

- The landing page has a visible prompt inside the existing hero. The workspace also opens from the existing `.menu` control.
- Workspace landing view is a single centered prompt with recent local memory.
- Prompts are routed to ATLAS, NOVA, PIXEL, VECTOR or ECHO based on keywords or `@agent`.
- Memory is stored in `localStorage` under `px-workspace-memory-v1`; no backend is required.
- Audio is created on first music click only.

## Deploy rule

No deployment without an explicit user request in the current message. When approved, the Coolify container must keep exposing only internal `80/tcp`.
