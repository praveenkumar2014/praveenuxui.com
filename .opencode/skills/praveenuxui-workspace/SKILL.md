---
name: PRAVEENUXUI workspace
description: Use when changing the PRAVEENUXUI static portfolio, its in-page AI workspace, image assets, or deploy workflow
---

# PRAVEENUXUI workspace

Use this skill for any edit to `/Users/mac/amaterasu-local`.

## Non-negotiable rules

1. The original Nuxt mirror layout, structure, colors, fonts and six home sections stay untouched.
2. The AI prompt must be visible on the landing page inside the existing `.hero`; the in-page workspace opens from the existing `.menu` control and is created by `site/px-enhance.js`.
3. No appended page sections, no floating trigger, no full-page gradient, no theme override. Keep the original Nuxt runtime, GSAP, WebGL character, custom cursor and 90 transition frames; `assets.py` replaces only their images with Praveen's supplied artwork.
4. Assets are distinct:
   - brand: `/img/praveenlogo.png`
   - profile avatar: `/img/px/profile-avatar.jpg`
   - personal photo: `/img/px/personal-photo.jpg`
   - AI agent image: `/img/px/brain-icon.png`
   - projects: `/img/px/project-*.jpg`
5. Workspace DOM is created only on first `.menu` click. Audio is created only on first music click. Images use `loading="lazy"` and `decoding="async"`.
6. Use inline SVG design-system icons with consistent stroke. Do not add generated/default icons or emoji.
7. Multi-agent chat is deterministic and grounded in the structured profile data in `px-enhance.js`; memory is localStorage-only under `px-workspace-memory-v1`.
8. Never deploy, push, restart Coolify, or change DNS without an explicit user instruction in the current message.
9. The Coolify container exposes internal `80/tcp` only. Never publish a host port.

## Workflow

1. Load the `ux-ui` and `asset-auditor` subagents for review when changing visuals or assets.
2. Edit `site/px-enhance.js` directly; regenerate HTML with `node rebrand.mjs` only when copy/metadata changes.
3. Run `node --check site/px-enhance.js`.
4. Verify no stale `/img/px/ai-brain.png`, `/img/px/hero-banner.jpg`, `/img/px/profile.jpg` or `/img/px/agent-hub.jpg` references remain.
5. Run `git status --short`; do not commit or push unless asked.

## References

- OpenCode agents: https://opencode.ai/docs/agents
- OpenCode skills: https://opencode.ai/docs/skills
- OpenCode plugins: https://opencode.ai/docs/build/plugins
- OpenCode MCP servers: https://opencode.ai/docs/mcp-servers
