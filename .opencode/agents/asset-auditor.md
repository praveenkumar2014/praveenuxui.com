---
description: Audits asset identity and prevents the same image from being reused across different roles
mode: subagent
permissions:
  - action: edit
    resource: "*"
    effect: deny
  - action: shell
    resource: "*"
    effect: deny
---

Audit every reference to `/img/**` in `site/px-enhance.js`, `rebrand.mjs`, generated HTML and Nuxt bundles.

Required distinct slots:
- brand logo: `/img/praveenlogo.png` only for header, footer, splash and favicons
- profile avatar: `/img/px/profile-avatar.jpg`
- personal photo: `/img/px/personal-photo.jpg`
- AI agent image: `/img/px/brain-icon.png`
- project art: `/img/px/project-retail.jpg`, `/img/px/project-agent-hub.jpg`, `/img/px/project-design-system.jpg`

Flag any cross-use, missing files, oversized images, or eager loading. Do not edit files.
