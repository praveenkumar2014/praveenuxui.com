# Handover: PRAVEENUXUI mirrored site

## Goal
Rebranded static mirror of the Amaterasu site as PRAVEENUXUI's UX/UI portfolio. Original animations and runtime are preserved; only imagery and copy are replaced.

**Do not deploy, push, restart, call Coolify, change DNS, or publish host ports without explicit user approval.** The user asked to check locally first.

## Local run
From `/Users/mac/amaterasu-local`:

```sh
node serve.mjs
```

Open `http://localhost:3000/`. Hard reload with `Cmd + Shift + R` after changes.

## Asset roles (do not mix)
- Brand logo: `/img/praveenlogo.png` (source `~/Downloads/praveenlogo.png`) — small header/footer/favicons/OG only.
- Avatar: `/img/px/profile-avatar.jpg` (source `praveen2.png`).
- Personal/hero/splash face: `/img/px/personal-photo.jpg` (source `praveen_portfolio.png`, the clear face/art image). The splash pseudo-element now uses this image.
- AI icon: `/img/px/brain-icon.png` (source `robo.png`).
- Projects: `/img/px/project-*.jpg`.
- WebGL KTX2 textures and 90 transition frames are regenerated in place; original filenames and animation paths are intact.

## Files
- `site/index.html`, `site/aleph/index.html` — generated SSR HTML with restored Nuxt runtime.
- `site/px-enhance.js` — single deferred script; landing AI prompt plus in-page workspace.
- `rebrand.mjs` — canonical copy/brand/HTML/bundle generator. Run `node rebrand.mjs` after copy or markup changes.
- `assets.py` — canonical image/audio/KTX2/transition-frame generator. Run `python3 assets.py` after source image changes.
- `serve.mjs` — local static server.
- `PROJECT_GUIDE.md`, `.claude/learning/session-learnings.md`, `.opencode/skills/praveenuxui-workspace/SKILL.md` — updated project memory.

## Required behavior
- Landing prompt is visible inside `main.home .hero`, calls `window.PX.ask(q)`.
- Deterministic workspace is built only on `.menu` click; answers stay grounded in profile data; no external LLM/backend.
- Memory uses `localStorage` key `px-workspace-memory-v1`.
- Audio is created only on music click; do not preload/create audio nodes on page load.
- Keep original layout, theme, fonts, six home sections, GSAP, WebGL, custom cursor, transition frames, and Basis transcoder. Do not delete the Nuxt runtime.

## Recent fixes
- Splash label SSR/client mismatch patch: SSR now includes `<div class="label" data-v-feeb5cb6>Welcome</div>` and the bundle keeps `x=k("Welcome")` so GSAP SplitText still receives chars. Applied in `rebrand.mjs`, both HTML files, and `site/_nuxt/CbftJdqN.js`.
- Splash now shows `/img/px/personal-photo.jpg` as a circular face image instead of the brand logo.
- Missing UI MP3s were generated; prior audio decode errors are gone.

## Known issue to verify
An intermittent Vue warning still appears: `Hydration completed but contains mismatches.` It is not caused by `px-enhance.js` (reproduced with that script aborted). The splash-label patch reduced/removed it in some fresh loads. If it persists, compare rebrand replacements against `git show HEAD:site/index.html` and instrument all `ur()` calls in `site/_nuxt/BBC8YLjw.js`, not just the `d()` call.

## Validation already done
- `node --check rebrand.mjs` and `node --check site/px-enhance.js` pass.
- Local HTTP checks returned 200 for `/`, `/aleph/`, `/px-enhance.js`, `/img/praveenlogo.png`, `/img/px/*`, `/og.png`, KTX2 textures, transition frames, and `/js/basis/basis_transcoder.js`.
- Browser checks confirmed prompt visible, workspace opens from chip, prompt rect around `[586,705,620,136]`, canvases present, WebGL true, header logo is `/img/praveenlogo.png` at 22x22.

## Cleanup
Removed the Playwright MCP temp/console cache at `/Users/mac/.playwright-mcp`. No deploy or remote changes were made.
