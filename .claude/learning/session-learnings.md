# Session learnings

## 2026-11-26

- The user rejected deployments made without explicit permission. Do not run `git push`, SSH, Docker, Coolify API calls or DNS changes unless the current user message explicitly asks for deployment.
- The user requires the AI chat prompt to be visible on the landing page hero, not only inside the hidden workspace. The workspace still opens from the existing `.menu`.
- The user requires the original animation work to be preserved: Nuxt runtime, GSAP, WebGL, basis transcoder, custom cursor and 90 transition frames stay. Do not strip or delete them.
- The user asked to replace the original girl/inherited images with the supplied Praveen images, not to remove the animation system. `assets.py` rewrites the KTX2 textures and transition frames while keeping the same filenames and animation flow.
- The brand logo must stay a small brand mark in the header/footer/splash; the profile and hero images must use the supplied face photos.
- Brand logo, profile image and the user's personal image are different assets. Never reuse the brand logo as an agent, profile or project image.
- Canonical assets: `/img/praveenlogo.png`, `/img/px/profile-avatar.jpg`, `/img/px/personal-photo.jpg`, `/img/px/brain-icon.png`, `/img/px/project-*.jpg`.
- The previous `/img/px/ai-brain.png` was a flattened copy of the brand logo and has been removed from references.
- Workspace must stay fast: build only on `.menu` click, create audio only on music click, lazy-load images, no animation loops.
- Preferred UX: one clean centered prompt on landing, centered profile view, structured data-driven content, inline SVG design-system icons.
- Coolify app `aewwltc5v3nmdj2rvd7bn68w` exposes internal `80/tcp` only. Host 3000 is Dokploy; 80/443/8080 are Coolify proxy. Never publish host ports.
- OpenCode project-local multi-agent setup lives in `.opencode/agents` and `.opencode/skills`; deploy safety is enforced with `ask` shell permissions in `opencode.jsonc`.
