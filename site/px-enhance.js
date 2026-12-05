(function () {
  'use strict';

  /* One in-page workspace. Nothing here is created until the site's own menu is used. */

  var BRAND = '/img/praveenlogo.png';
  var AVATAR = '/img/px/profile-avatar.jpg';
  var PHOTO = '/img/px/personal-photo.jpg';
  var ROBOT = '/img/px/brain-icon.png';
  var MEMORY_KEY = 'px-workspace-memory-v1';

  var CAREER = [
    { role: 'Independent Consultant | AI Product, Agentic Systems & UX Engineering', company: 'Self-Employed / Strategic Consulting', period: 'Jun 2023 - Present', place: 'Global / Remote', summary: 'Designs and builds end-to-end AI product experiences, agentic workflows, and self-hosted model environments. Translates human intent into structured model execution with human-in-the-loop validation.', outcomes: ['Designed reference architectures for custom OpenAI-compatible multi-model gateways.', 'Upskilled 2,300+ students and professionals in AI and digital product development.', 'Built full-stack React/Next.js prototypes connecting model APIs to interactive visual canvases.'], tools: 'React, TypeScript, Next.js, Docker, Ollama, LiteLLM, MCP, FastAPI, PostgreSQL' },
    { role: 'User Experience Design Manager', company: "Lowe's Innovation Labs & India", period: 'Jun 2022 - May 2024', place: 'Bengaluru / USA', summary: 'Led UX revamp for retail platforms and innovation initiatives with atomic design systems, AI-augmented design workflows, and continuous usability benchmarking.', outcomes: ['+14% checkout task completion on key web retail journeys.', 'Scaled an atomic design system across cross-functional product squads.', 'Integrated Azure Static Web Apps previews with GitHub Actions regression testing.'], tools: 'Figma, Atomic Design, Design Tokens, React, Flutter, Hotjar, WCAG 2.1 AA' },
    { role: 'Mobile / Web UX/UI Technology Supervisor', company: 'Guaranty Trust Bank (GTBank)', period: 'Jun 2019 - Jul 2021', place: 'Nigeria / Remote', summary: 'Supervised UX/UI and technology delivery across web and mobile banking solutions, transforming complex financial flows into intuitive customer journeys.', outcomes: ['Redesigned core digital banking journeys across five product lines.', 'Mentored a team of 12 designers and frontend developers.', 'Improved mobile banking adoption and reduced friction in transfer flows.'], tools: 'Mobile UX, Figma, Design Systems, iOS/Android Guidelines, Agile/Scrum' },
    { role: 'Senior UX Architect / UX Consultant', company: 'SociallyGood / Soczen Technologies', period: 'Apr 2018 - Jun 2019', place: 'India', summary: 'Led experience architecture for an international philanthropic marketplace connecting non-profits with corporate donors and individual supporters.', outcomes: ['+23% increase in first-time donation conversion.', 'Lighthouse accessibility and performance scores raised to 90+.', 'Optimized single-page donation with transparent tax-receipt generation.'], tools: 'UX Strategy, Journey Mapping, Information Architecture, Lighthouse' },
    { role: 'Team Lead - UX/UI & Web Delivery', company: 'Accenture India', period: 'Jan 2014 - Apr 2018', place: 'India', summary: 'Led multidisciplinary design and web development teams delivering enterprise-scale multilingual travel booking platforms and corporate enablement.', outcomes: ['Delivered multilingual booking portal with multi-currency support.', 'Trained 1,252 new joiners across frontend and UX standards.'], tools: 'Enterprise UX, Multilingual UI, JavaScript, Responsive Design, Bootstrap' },
    { role: 'Senior Associate Consultant / Lead UX Architect', company: 'ITC Infotech', period: 'Feb 2012 - Jan 2014', place: 'India', summary: 'Architected responsive banking journeys, depository portals for low-bandwidth environments, and enterprise planning modernization to SAP Fiori.', outcomes: ['Reduced error rates in complex financial transfer forms.', 'Delivered portals operable over constrained 2G/3G connections.'], tools: 'SAP UI5, SAP Fiori, HTML5, CSS3, JavaScript, Banking UX' },
    { role: 'Senior Visual / Web UX/UI Designer & Front-End Developer', company: 'PurpleTalk India', period: 'Aug 2010 - Feb 2012', place: 'Hyderabad, India', summary: 'Designed and developed customer-facing web and mobile experiences from creative visual concepts through clean frontend implementation.', outcomes: ['Shipped 10+ web and mobile applications with international reach.'], tools: 'Photoshop, Illustrator, HTML, CSS, JavaScript, PHP' },
    { role: 'Graphic / Web & UI Designer and Developer', company: 'SamanInfoTech & XL Yellow Pages', period: 'Apr 2006 - Aug 2010', place: 'India', summary: 'Built foundational expertise in layout systems, visual communication, accessibility, and front-end coding.', outcomes: ['Developed design and frontend foundations across 30+ client projects.'], tools: 'HTML, CSS, JavaScript, Photoshop, CorelDraw' }
  ];

  var EDUCATION = [
    { degree: 'Bachelor of Science (B.Sc)', school: 'Osmania University - Spoorthy Degree College', period: '2005 - 2009', focus: 'Computer Science & Physical Sciences' },
    { degree: 'Diploma in Multimedia & Interactive Design', school: 'Arena Animation', period: '2004 - 2006', focus: 'Visual Communication, Digital Media & Interface Prototyping' },
    { degree: 'Board of Intermediate Education (10+2)', school: 'GSR Junior College, Guntur', period: '2002 - 2005', focus: 'Mathematics, Physics, Chemistry (MPC)' },
    { degree: 'Secondary School Certificate (SSC)', school: 'Naveena Vidya Nikethan', period: 'Completed 2001', focus: 'General Academics & Foundation Studies' }
  ];

  var CERTS = [
    { name: 'Enterprise UX Center of Excellence (CoE)', issuer: 'Industry CoE', year: '2022', focus: 'Design governance & scale' },
    { name: 'WCAG 2.1 AA Accessibility Standards', issuer: 'W3C Guidelines', year: '2023', focus: 'Accessible digital experiences' },
    { name: 'AI & Agentic Systems Architecture', issuer: 'Independent Research', year: '2024', focus: 'MCP, RAG & LLM orchestration' },
    { name: 'Scrum Master & Agile Delivery', issuer: 'Enterprise Agile', year: '2020', focus: 'Cross-functional team leadership' }
  ];

  var AGENTS = [
    { id: 'atlas', name: 'ATLAS', role: 'Research Scout', icon: 'search', color: '#4cc9f0', tagline: 'Finds the signal in the noise.', output: 'Research synthesis delivered: 14 stakeholder interviews clustered into 5 opportunity themes; the top friction point was identified in the checkout flow with supporting evidence.' },
    { id: 'nova', name: 'NOVA', role: 'Experience Architect', icon: 'route', color: '#ff9d09', tagline: 'Turns ambiguity into structure.', output: 'Experience map delivered: a 7-stage customer journey with decision points, failure states and recovery paths aligned to business goals.' },
    { id: 'pixel', name: 'PIXEL', role: 'Design Systems Bot', icon: 'component', color: '#b06bff', tagline: 'Consistency, component by component.', output: 'Component library delivered: 42 tokenized components, responsive variants and accessibility notes ready for engineering handoff.' },
    { id: 'vector', name: 'VECTOR', role: 'AI Workflow Agent', icon: 'workflow', color: '#3ecf8e', tagline: 'Orchestrates intelligence with guardrails.', output: 'Workflow delivered: a multi-step agent pipeline with verification loop, human approval gate and graceful fallback on low-confidence output.' },
    { id: 'echo', name: 'ECHO', role: 'Prototype Runner', icon: 'play', color: '#ff5c74', tagline: 'Ideas you can actually click.', output: 'Interactive prototype delivered: key flows wired with realistic states and transitions, validated against 6 usability scenarios.' }
  ];

  var PROJECTS = [
    { title: 'Enterprise Retail Experience', kind: 'UX LEADERSHIP', img: '/img/px/project-retail.jpg', blurb: 'Retail journeys rebuilt for clarity, speed and measurable task completion.' },
    { title: 'Agentic AI Hub', kind: 'AI PRODUCT', img: '/img/px/project-agent-hub.jpg', blurb: 'A multi-agent workspace where roles collaborate with human approval gates.' },
    { title: 'Design System Engine', kind: 'SYSTEMS', img: '/img/px/project-design-system.jpg', blurb: 'Tokenized component architecture scaled across product squads.' }
  ];

  var ANSWERS = [
    { keys: ['experience', 'career', 'work', 'role', 'lowe', 'bank'], head: '18+ years across enterprise UX, AI and delivery', body: 'Praveen has led experience and technology work for Lowe\'s Innovation Labs, GTBank, Accenture, SociallyGood and ITC Infotech - from retail checkout journeys to banking for millions of users. Today he consults on AI product strategy and agentic systems.', metrics: [['18+', 'Years'], ['8', 'Roles'], ['14+', 'Countries']] },
    { keys: ['agent', 'ai', 'mcp', 'llm', 'workflow'], head: 'Agentic AI, built with guardrails', body: 'Multi-agent workflows are designed as orchestrated pipelines with verification loops, human approval gates, MCP tool usage and hybrid RAG. Intelligence is architected before the interface is polished.', metrics: [['100+', 'AI tests'], ['30%', 'Faster'], ['MCP', 'Native']] },
    { keys: ['education', 'degree', 'cert', 'bsc', 'diploma'], head: 'Education and certifications', body: 'A B.Sc from Osmania University, a multimedia and interactive design diploma from Arena Animation, plus certifications in enterprise UX, WCAG 2.1 AA accessibility, agentic systems architecture and agile delivery.', metrics: [['B.Sc', 'Osmania'], ['4', 'Certs'], ['WCAG', '2.1 AA']] },
    { keys: ['project', 'showcase', 'portfolio', 'case'], head: 'Selected project showcases', body: 'Explore enterprise retail experiences, an agentic AI hub and a design system engine - each built around clarity, measurable outcomes and human-centred decisions.', metrics: [['3', 'Projects'], ['UX', 'Leadership'], ['AI', 'Product']] },
    { keys: ['contact', 'hire', 'call', 'talk'], head: 'Start a conversation', body: 'Open to fractional advisory, AI product strategy and design systems leadership. Reach out at hello@praveenuxui.com or connect on LinkedIn.', metrics: [['24h', 'Response'], ['Remote', 'Global'], ['Open', 'Advisory']] }
  ];

  var ICONS = {
    spark: '<path d="M12 3l1.6 5.1L19 9.7l-5.4 1.6L12 17l-1.6-5.7L5 9.7l5.4-1.6L12 3z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z"/>',
    chat: '<path d="M21 12a8 8 0 0 1-8 8H7l-4 2 1-5a8 8 0 1 1 17-5z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
    send: '<path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 12l9 5 9-5"/><path d="M3 16l9 5 9-5"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.4 8.3-8 10-4.6-1.7-8-5-8-10V6l8-3z"/>',
    book: '<path d="M4 4h7a3 3 0 0 1 3 3v13a3 3 0 0 0-3-3H4z"/><path d="M20 4h-3a3 3 0 0 0-3 3v13a3 3 0 0 1 3-3h3z"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    route: '<circle cx="6" cy="19" r="3"/><circle cx="18" cy="5" r="3"/><path d="M8.6 17.5C14 16 10 8 15.4 6.5"/>',
    component: '<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/><path d="M11 7h4a2 2 0 0 1 2 2v4"/>',
    workflow: '<rect x="3" y="4" width="6" height="5" rx="1.5"/><rect x="15" y="4" width="6" height="5" rx="1.5"/><rect x="9" y="15" width="6" height="5" rx="1.5"/><path d="M9 6.5h6M6 9v3h6v3M18 9v3h-3"/>',
    nodes: '<circle cx="6" cy="6" r="2"/><circle cx="18" cy="6" r="2"/><circle cx="12" cy="18" r="2"/><path d="M8 6h8M7 8l4 8M17 8l-4 8"/>',
    play: '<path d="M7 4l13 8-13 8V4z"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"/>'
  };

  function icon(name, cls) {
    return '<svg class="px-icon ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[name] || ICONS.spark) + '</svg>';
  }

  var CSS = [
    '#px-workspace{position:fixed;inset:0;z-index:80;display:none}',
    '#px-workspace.px-on{display:block}',
    '#px-workspace .px-scrim{position:absolute;inset:0;background:rgba(0,4,16,.6);backdrop-filter:blur(3px);cursor:pointer}',
    '#px-workspace .px-frame{position:absolute;top:0;right:0;bottom:0;width:min(920px,96vw);background:radial-gradient(circle at 18% 82%,rgba(255,157,9,.20),transparent 42%),radial-gradient(circle at 68% 58%,rgba(141,12,57,.22),transparent 46%),radial-gradient(circle at 86% 18%,rgba(2,9,58,.95),transparent 54%),#080d1b;border-left:1px solid rgba(255,255,255,.16);box-shadow:-28px 0 90px rgba(0,0,0,.72);transform:translateX(100%);transition:transform .4s cubic-bezier(.16,1,.3,1);display:flex;flex-direction:column}',
    '#px-workspace.px-on .px-frame{transform:none}',
    '#px-workspace .px-chrome{height:44px;flex-shrink:0;display:flex;align-items:center;gap:10px;padding:0 14px;background:#111827;border-bottom:1px solid rgba(255,255,255,.1)}',
    '#px-workspace .px-brand-mini{width:22px;height:22px;object-fit:contain;flex-shrink:0}',
    '#px-workspace .px-url{flex:1;margin-left:2px;font-size:10px;letter-spacing:.12em;color:#8fa0bd;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '#px-workspace .px-close,#px-workspace .px-music{border:1px solid rgba(255,255,255,.12);background:#0a0f1f;color:#cbd5e8;cursor:pointer;display:grid;place-items:center;flex-shrink:0}',
    '#px-workspace .px-close{width:30px;height:30px;border-radius:8px}',
    '#px-workspace .px-music{width:30px;height:30px;border-radius:50%;border-color:rgba(255,157,9,.45);color:#ffb347}',
    '#px-workspace .px-icon{width:16px;height:16px;display:block;flex-shrink:0}',
    '#px-workspace .px-body{display:flex;flex:1;min-height:0}',
    '#px-workspace .px-rail{width:218px;flex-shrink:0;background:#070b16;border-right:1px solid rgba(255,255,255,.08);display:flex;flex-direction:column;overflow:auto}',
    '#px-workspace .px-rail-head{padding:18px 16px 8px;font-size:10px;letter-spacing:.2em;color:#7f8da8;font-weight:700}',
    '#px-workspace .px-rail-item{display:flex;align-items:center;gap:11px;padding:11px 16px;cursor:pointer;border-left:2px solid transparent;transition:background .2s}',
    '#px-workspace .px-rail-item:hover{background:rgba(255,255,255,.04)}',
    '#px-workspace .px-rail-item.px-sel{background:rgba(255,157,9,.10);border-left-color:var(--accent,#ff9d09)}',
    '#px-workspace .px-rail-item .px-rail-icon{width:30px;height:30px;border-radius:9px;display:grid;place-items:center;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.09);color:var(--accent,#ffb347)}',
    '#px-workspace .px-rail-item .px-rail-icon img{width:22px;height:22px;object-fit:contain;border-radius:6px}',
    '#px-workspace .px-rail-item .px-rn{font-size:12px;font-weight:700;color:#e9eef8;letter-spacing:.07em}',
    '#px-workspace .px-rail-item .px-rr{font-size:10px;color:#7f8da8}',
    '#px-workspace .px-rail-foot{margin-top:auto;padding:14px 16px;border-top:1px solid rgba(255,255,255,.08);font-size:10px;color:#66748f;line-height:1.6}',
    '#px-workspace .px-stage{flex:1;min-width:0;display:flex;flex-direction:column}',
    '#px-workspace .px-view{flex:1;overflow:auto;padding:30px 34px;line-height:1.7;font-family:var(--font-f-neo-sans-pro-medium,Arial,sans-serif);color:#c5cee0}',
    '#px-workspace .px-view h3{font-size:22px;margin:0 0 6px;color:#fff}',
    '#px-workspace .px-view .px-sub{font-size:11px;color:#ffb347;margin-bottom:22px;letter-spacing:.08em}',
    '#px-workspace .px-view h5{font-size:10px;letter-spacing:.18em;color:#7f8da8;text-transform:uppercase;margin:20px 0 8px}',
    '#px-workspace .px-view p,#px-workspace .px-view li{font-size:13px;color:#c5cee0}',
    '#px-workspace .px-view ul{padding-left:18px}',
    '#px-workspace .px-tag{display:inline-block;background:rgba(255,157,9,.14);border:1px solid rgba(255,157,9,.4);color:#ffc06b;border-radius:999px;padding:5px 11px;font-size:10px;margin:0 6px 6px 0}',
    '#px-workspace .px-output{border-left:3px solid var(--accent,#ff9d09);background:rgba(255,255,255,.03);padding:15px 18px;border-radius:0 12px 12px 0;margin-top:16px}',
    '#px-workspace .px-shot{width:100%;max-height:220px;object-fit:cover;border-radius:14px;margin-bottom:18px}',
    '#px-workspace .px-metrics{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:18px}',
    '#px-workspace .px-metrics div{background:rgba(0,0,0,.32);border:1px solid rgba(255,255,255,.08);border-radius:12px;padding:12px;text-align:center}',
    '#px-workspace .px-metrics b{display:block;color:#ffb347;font-size:15px}',
    '#px-workspace .px-metrics small{color:#8996b0;font-size:10px}',
    '#px-workspace .px-thread{display:flex;flex-direction:column;gap:12px}',
    '#px-workspace .px-msg{max-width:88%;padding:12px 15px;border-radius:14px;font-size:13px;line-height:1.6}',
    '#px-workspace .px-msg.px-user{align-self:flex-end;background:rgba(255,157,9,.16);border:1px solid rgba(255,157,9,.34);color:#ffe2bd}',
    '#px-workspace .px-msg.px-agent{align-self:flex-start;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.09);color:#c5cee0}',
    '#px-workspace .px-tabs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:20px}',
    '#px-workspace .px-tabs button{background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.14);color:#b9c4d8;padding:8px 15px;border-radius:999px;font-size:11px;cursor:pointer;display:inline-flex;align-items:center;gap:7px}',
    '#px-workspace .px-tabs button.px-sel{background:linear-gradient(115deg,#ff9d09,#f34d11);color:#fff;border-color:transparent}',
    '#px-workspace .px-card{background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.09);border-radius:14px;padding:18px;margin-bottom:12px}',
    '#px-workspace .px-card h4{margin:0 0 4px;font-size:15px;color:#fff;line-height:1.35}',
    '#px-workspace .px-card .px-meta{font-size:11px;color:#ffb347;margin-bottom:10px}',
    '#px-workspace .px-card p{font-size:12px;margin:0 0 10px}',
    '#px-workspace .px-card ul{font-size:11px;color:#c5cee0;margin:0;padding-left:18px}',
    '#px-workspace .px-card li{margin-bottom:4px}',
    '#px-workspace .px-open{margin-top:10px;background:transparent;border:1px solid rgba(255,157,9,.5);color:#ffc06b;padding:7px 12px;border-radius:9px;font-size:10px;font-weight:700;cursor:pointer}',
    '#px-workspace .px-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px}',
    '#px-workspace .px-proj{border-radius:14px;overflow:hidden;background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.09);cursor:pointer}',
    '#px-workspace .px-proj img{width:100%;height:130px;object-fit:cover;display:block}',
    '#px-workspace .px-proj-body{padding:14px}',
    '#px-workspace .px-proj .px-kind{font-size:9px;letter-spacing:.18em;color:#ffb347;font-weight:700}',
    '#px-workspace .px-proj h4{margin:6px 0;font-size:15px;color:#fff}',
    '#px-workspace .px-proj p{font-size:11px;margin:0}',
    '#px-workspace .px-compose{flex-shrink:0;border-top:1px solid rgba(255,255,255,.09);padding:14px 18px;background:#0a0f1f}',
    '#px-workspace .px-compose form{display:flex;gap:8px}',
    '#px-workspace .px-compose input{flex:1;min-width:0;background:#0e1425;border:1px solid rgba(255,255,255,.12);border-radius:10px;padding:11px 14px;color:#fff;font-size:13px;outline:none}',
    '#px-workspace .px-compose input:focus{border-color:#ff9d09}',
    '#px-workspace .px-compose button{border:0;border-radius:10px;padding:0 18px;background:linear-gradient(115deg,#ffd466,#ff9d09,#f34d11);color:#1a0b00;font-weight:700;font-size:12px;cursor:pointer;display:inline-flex;align-items:center;gap:7px}',

    '#px-workspace .px-home{min-height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;max-width:640px;margin:0 auto}',
    '#px-workspace .px-badge{display:inline-flex;align-items:center;gap:8px;border:1px solid rgba(255,157,9,.35);background:rgba(255,157,9,.08);color:#ffc06b;border-radius:999px;padding:7px 14px;font-size:10px;letter-spacing:.16em;font-weight:700}',
    '#px-workspace .px-home-avatar{width:78px;height:78px;border-radius:50%;object-fit:cover;border:2px solid rgba(255,157,9,.55);box-shadow:0 12px 40px rgba(0,0,0,.5);margin:26px 0 14px}',
    '#px-workspace .px-home h2{font-size:clamp(28px,4vw,44px);line-height:1.15;margin:0 0 10px;color:#fff;letter-spacing:-.03em}',
    '#px-workspace .px-home .px-lede{font-size:14px;color:#9facbf;margin:0 0 28px;max-width:520px}',
    '#px-workspace .px-prompt-card{width:100%;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.12);border-radius:18px;padding:8px;text-align:left;box-shadow:0 20px 60px rgba(0,0,0,.3)}',
    '#px-workspace .px-prompt-card form{display:flex;gap:8px;align-items:center}',
    '#px-workspace .px-prompt-card input{flex:1;min-width:0;background:transparent;border:0;outline:0;color:#fff;font-size:14px;padding:10px 12px}',
    '#px-workspace .px-prompt-card button{width:42px;height:42px;border-radius:12px;padding:0;justify-content:center}',
    '#px-workspace .px-chips{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:16px}',
    '#px-workspace .px-chips button{font-size:10px;padding:7px 12px}',
    '#px-workspace .px-memory{margin-top:22px;width:100%;border-top:1px solid rgba(255,255,255,.08);padding-top:16px;text-align:left}',
    '#px-workspace .px-memory-head{display:flex;align-items:center;justify-content:space-between;font-size:10px;letter-spacing:.14em;color:#7f8da8;margin-bottom:10px}',
    '#px-workspace .px-memory button{background:transparent;border:0;color:#ff9d09;cursor:pointer;font-size:10px;display:inline-flex;align-items:center;gap:6px}',
    '#px-workspace .px-memory-list{display:flex;gap:8px;flex-wrap:wrap}',
    '#px-workspace .px-memory-list span{font-size:10px;color:#aab6cc;background:rgba(255,255,255,.045);border:1px solid rgba(255,255,255,.08);border-radius:999px;padding:6px 10px;max-width:220px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '#px-workspace .px-agent-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:18px}',
    '#px-workspace .px-agent-card{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.09);border-radius:14px;padding:16px;text-align:left}',
    '#px-workspace .px-agent-card .px-agent-head{display:flex;align-items:center;gap:9px;margin-bottom:8px}',
    '#px-workspace .px-agent-card .px-agent-ic{width:28px;height:28px;border-radius:8px;display:grid;place-items:center;background:color-mix(in srgb,var(--accent) 16%,transparent);border:1px solid color-mix(in srgb,var(--accent) 40%,transparent);color:var(--accent)}',
    '#px-workspace .px-agent-card b{font-size:11px;letter-spacing:.1em;color:#fff}',
    '#px-workspace .px-agent-card p{font-size:11px;margin:0;color:#aab6cc}',
    '#px-workspace .px-profile-hero{text-align:center;max-width:560px;margin:0 auto 26px}',
    '#px-workspace .px-avatar{width:104px;height:104px;border-radius:50%;object-fit:cover;border:2px solid rgba(255,157,9,.5);box-shadow:0 16px 44px rgba(0,0,0,.45)}',
    '#px-workspace .px-profile-hero h3{margin-top:16px;font-size:26px}',
    '#px-workspace .px-profile-hero .px-role{font-size:12px;color:#ffb347;margin-bottom:10px}',
    '#px-workspace .px-photo{max-width:420px;margin:0 auto;display:block}',
    '#px-workspace .px-empty{text-align:center;color:#7f8da8;font-size:12px;padding:30px 0}',
    '#px-workspace .px-stage.px-landing .px-compose{display:none}',
    '#px-workspace .px-mode-row{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;width:100%;margin-top:18px}',
    '#px-workspace .px-mode-tile{display:flex;flex-direction:column;align-items:center;gap:7px;padding:13px 8px;border-radius:13px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.035);color:#b9c4d8;font-size:10px;cursor:pointer}',
    '#px-workspace .px-mode-tile:hover{border-color:rgba(255,157,9,.5);background:rgba(255,157,9,.1);color:#ffc06b}',
    '#px-workspace .px-view.px-profile{text-align:center}',
    '#px-workspace .px-panel{text-align:left;max-width:640px;margin:18px auto 0}',
    '@media(max-width:700px){#px-workspace .px-rail{width:150px}#px-workspace .px-view{padding:22px}#px-workspace .px-metrics{grid-template-columns:1fr}#px-workspace .px-agent-cards{grid-template-columns:1fr}}'
  ].join('\n');

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function esc(s) { return String(s).replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); }
  function img(src, cls, alt) { return '<img class="' + cls + '" src="' + src + '" alt="' + esc(alt || '') + '" loading="lazy" decoding="async">'; }

  /* Keep the original animations intact. Only add the landing prompt. */
  var LANDING_CSS = [
    'main.home .hero.px-prompt-ready{visibility:visible!important}',
    '#px-landing-prompt{position:absolute;left:50%;top:48%;transform:translateX(-50%);z-index:3;width:min(620px,88vw);padding:14px;border:1px solid rgba(255,157,9,.42);border-radius:18px;background:rgba(5,9,19,.78);box-shadow:0 24px 70px rgba(0,0,0,.5);font-family:var(--font-f-neo-sans-pro-medium,Arial,sans-serif)}',
    '#px-landing-prompt .px-land-eyebrow{display:flex;align-items:center;justify-content:center;gap:8px;color:#ffb347;font-size:10px;letter-spacing:.18em;font-weight:700;margin-bottom:10px}',
    '#px-landing-prompt .px-land-eyebrow svg{width:15px;height:15px}',
    '#px-landing-prompt form{display:flex;gap:8px;align-items:center}',
    '#px-landing-prompt input{flex:1;min-width:0;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.16);border-radius:12px;padding:12px 14px;color:#fff;font-size:14px;outline:none}',
    '#px-landing-prompt input:focus{border-color:#ff9d09}',
    '#px-landing-prompt input::placeholder{color:#8c99b2}',
    '#px-landing-prompt button{width:44px;height:44px;flex:none;border:0;border-radius:12px;background:linear-gradient(115deg,#ffd466,#ff9d09,#f34d11);color:#1a0b00;display:grid;place-items:center;cursor:pointer}',
    '#px-landing-prompt button svg{width:18px;height:18px}',
    '#px-landing-prompt .px-land-chips{display:flex;gap:7px;flex-wrap:wrap;justify-content:center;margin-top:11px}',
    '#px-landing-prompt .px-land-chips button{width:auto;height:auto;padding:6px 10px;border:1px solid rgba(255,255,255,.12);border-radius:999px;background:rgba(255,255,255,.04);color:#b9c4d8;font-size:10px}',
    '@media(max-width:600px){#px-landing-prompt{top:50%;width:92vw;padding:11px}#px-landing-prompt input{font-size:13px;padding:10px 11px}#px-landing-prompt .px-land-chips button:nth-child(n+4){display:none}}'
  ].join('\n');

  function injectLandingCSS() {
    if (document.getElementById('px-landing-style')) return;
    var st = document.createElement('style');
    st.id = 'px-landing-style';
    st.textContent = LANDING_CSS;
    document.head.appendChild(st);
  }

  var landingObserver = null;
  function watchLanding(hero) {
    if (landingObserver || !window.MutationObserver) return;
    landingObserver = new MutationObserver(function () {
      if (document.body.contains(hero) && !document.getElementById('px-landing-prompt')) initLanding();
    });
    landingObserver.observe(hero.parentNode || document.body, { childList: true, subtree: true });
  }

  function initLanding() {
    var hero = document.querySelector('main.home .hero');
    if (!hero || document.getElementById('px-landing-prompt')) return;
    var prompt = el('div', '',
      '<div class="px-land-eyebrow">' + icon('spark') + 'ASK PRAVEENUXUI</div>' +
      '<form><input type="text" aria-label="Ask the workspace" placeholder="Ask about experience, agents, projects..."><button type="submit" aria-label="Send prompt">' + icon('send') + '</button></form>' +
      '<div class="px-land-chips">' +
      ['Tell me about your experience', 'Show agentic AI work', 'Showcase projects', 'How to work together']
        .map(function (c) { return '<button type="button" data-land-chip="' + esc(c) + '">' + esc(c) + '</button>'; }).join('') +
      '</div>');
    prompt.id = 'px-landing-prompt';
    hero.classList.add('px-prompt-ready');
    hero.appendChild(prompt);
    watchLanding(hero);
    var form = prompt.querySelector('form');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      window.PX.ask(form.querySelector('input').value);
    });
    Array.prototype.forEach.call(prompt.querySelectorAll('[data-land-chip]'), function (b) {
      b.addEventListener('click', function () { window.PX.ask(b.getAttribute('data-land-chip')); });
    });
  }

  window.PX = {
    ask: function (q) {
      q = String(q || '').trim();
      if (!q) return;
      if (!document.getElementById('px-workspace')) build();
      reveal();
      showChat(q);
    },
    open: function () {
      if (!document.getElementById('px-workspace')) build();
      reveal();
    },
    close: close
  };

  function findAnswer(q) {
    var ql = (q || '').toLowerCase();
    return ANSWERS.find(function (a) { return a.keys.some(function (k) { return ql.indexOf(k) >= 0; }); }) || {
      head: 'PRAVEENUXUI workspace',
      body: 'I combine enterprise UX leadership, AI product architecture and design systems to turn ambiguity into products people understand. Ask me about experience, agents, education, projects or how to work together.',
      metrics: [['18+', 'Years'], ['100k+', 'Learners'], ['AI', 'Product']]
    };
  }
  function metricsHTML(a) {
    return '<div class="px-metrics">' + a.metrics.map(function (p) { return '<div><b>' + p[0] + '</b><small>' + p[1] + '</small></div>'; }).join('') + '</div>';
  }
  function routeAgents(q) {
    var ql = (q || '').toLowerCase();
    var named = AGENTS.filter(function (a) { return ql.indexOf('@' + a.id) >= 0; });
    if (named.length) return [named[0], AGENTS[0], AGENTS[2]].filter(function (a, i, arr) { return arr.indexOf(a) === i; });
    if (/agent|workflow|mcp|ai|intelligence/.test(ql)) return [AGENTS[3], AGENTS[0], AGENTS[2]];
    if (/image|photo|portrait|visual|design system|icon/.test(ql)) return [AGENTS[2], AGENTS[4], AGENTS[0]];
    if (/project|case|portfolio|showcase/.test(ql)) return [AGENTS[1], AGENTS[2], AGENTS[4]];
    return [AGENTS[0], AGENTS[1], AGENTS[3]];
  }
  function agentOutput(a, q) {
    var base = findAnswer(q);
    if (a.id === 'atlas') return 'Signal: ' + base.head + '. Evidence drawn from role history, outcomes and worked examples.';
    if (a.id === 'nova') return 'Structure: goal -> intent -> action -> feedback -> evaluation. Mapped into a clear seven-stage experience loop.';
    if (a.id === 'pixel') return 'System: tokens, type scale, spacing, radii and accessible component states prepared for reuse.';
    if (a.id === 'vector') return 'Orchestration: ' + base.body.split('.')[0] + '. Verification loop and human approval gate included.';
    return 'Prototype: key flow wired with realistic states, transitions and six usability scenarios.';
  }
  function loadMemory() {
    try { return JSON.parse(localStorage.getItem(MEMORY_KEY) || '[]'); } catch (e) { return []; }
  }
  function saveMemory(q, head) {
    try {
      var m = loadMemory();
      var fact = String(q).match(/(?:my name is|i am|i work (?:in|on)|i need|i prefer)\s+([^.?!,]+)/i);
      if (fact) m.unshift({ q: 'Remember: ' + fact[1].trim(), a: 'User context', ts: Date.now() });
      m.unshift({ q: String(q).slice(0, 90), a: head, ts: Date.now() });
      localStorage.setItem(MEMORY_KEY, JSON.stringify(m.slice(0, 12)));
    } catch (e) { /* private mode: memory stays session-only */ }
  }
  function clearMemory() { try { localStorage.removeItem(MEMORY_KEY); } catch (e) {} }

  var ws, view, stage, urlEl, composeInput, audio;
  function select(id) {
    Array.prototype.forEach.call(ws.querySelectorAll('.px-rail-item'), function (n) {
      n.classList.toggle('px-sel', n.getAttribute('data-id') === id);
    });
  }
  function setUrl(s) { urlEl.textContent = 'workspace / ' + s; }
  function setMode(mode) {
    view.className = 'px-view' + (mode === 'home' ? ' px-landing' : mode === 'profile' ? ' px-profile' : '');
    stage.classList.toggle('px-landing', mode === 'home');
    view.style.setProperty('--accent', '#ff9d09');
  }
  function go(id) {
    if (id === 'home') return showHome();
    if (id === 'chat') return showHome();
    if (id === 'profile') return showProfile();
    if (id === 'projects') return showProjects();
    var a = AGENTS.filter(function (x) { return x.id === id; })[0];
    if (a) showAgent(a);
  }
  function reveal() { ws.classList.add('px-on'); document.body.style.overflow = 'hidden'; }
  function close() {
    ws.classList.remove('px-on');
    document.body.style.overflow = '';
    if (audio && !audio.paused) audio.pause();
  }

  function showHome() {
    setMode('home'); select('chat'); setUrl('chat');
    var memory = loadMemory();
    var memHTML = memory.length
      ? '<div class="px-memory"><div class="px-memory-head"><span>RECENT CONTEXT / LOCAL MEMORY</span><button data-clear>' + icon('trash') + 'Clear</button></div><div class="px-memory-list">' + memory.map(function (m) { return '<span title="' + esc(m.a) + '">' + esc(m.q) + '</span>'; }).join('') + '</div></div>'
      : '<div class="px-memory"><div class="px-memory-head"><span>RECENT CONTEXT / LOCAL MEMORY</span></div><div class="px-empty">Nothing remembered yet. Your prompts stay in this browser.</div></div>';
    view.innerHTML = '<div class="px-home">' +
      '<span class="px-badge">' + icon('spark') + 'PRAVEENUXUI / AGENTIC WORKSPACE</span>' +
      img(AVATAR, 'px-home-avatar', 'Praveen Kumar K') +
      '<h2>Design with clarity.<br>Build with intelligence.</h2>' +
      '<p class="px-lede">A clean workspace for UX thinking, agent collaboration and grounded answers from a real design practice.</p>' +
      '<div class="px-prompt-card"><form><input type="text" placeholder="Ask about experience, agents, projects, images..." aria-label="Ask the workspace"><button type="submit" aria-label="Run prompt">' + icon('send') + '</button></form></div>' +
      '<div class="px-mode-row">' +
      [['profile', 'user', 'Profile'], ['projects', 'grid', 'Projects'], ['atlas', 'nodes', 'Agents'], ['vector', 'workflow', 'AI Ops']]
        .map(function (m) { return '<button type="button" class="px-mode-tile" data-go="' + m[0] + '">' + icon(m[1]) + '<span>' + m[2] + '</span></button>'; }).join('') + '</div>' +
      '<div class="px-chips">' +
      ['Tell me about your experience', 'Show agentic AI work', 'Generate design system icons', 'Showcase projects', 'How to work together']
        .map(function (c) { return '<button data-chip="' + esc(c) + '">' + esc(c) + '</button>'; }).join('') + '</div>' +
      memHTML + '</div>';
    var form = view.querySelector('.px-prompt-card form');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      showChat(form.querySelector('input').value);
    });
    Array.prototype.forEach.call(view.querySelectorAll('[data-go]'), function (b) {
      b.addEventListener('click', function () { go(b.getAttribute('data-go')); });
    });
    Array.prototype.forEach.call(view.querySelectorAll('[data-chip]'), function (b) {
      b.addEventListener('click', function () { showChat(b.getAttribute('data-chip')); });
    });
    var clr = view.querySelector('[data-clear]');
    if (clr) clr.addEventListener('click', function () { clearMemory(); showHome(); });
  }

  function showChat(q) {
    if (!q || !q.trim()) return showHome();
    q = q.trim();
    setMode(''); select('chat'); setUrl('chat');
    var base = findAnswer(q);
    saveMemory(q, base.head);
    var agents = routeAgents(q);
    var cards = agents.map(function (a) {
      return '<div class="px-agent-card" style="--accent:' + a.color + '"><div class="px-agent-head"><span class="px-agent-ic">' + icon(a.icon) + '</span><b>' + a.name + '</b></div><p>' + esc(agentOutput(a, q)) + '</p></div>';
    }).join('');
    var images = '';
    if (/image|photo|portrait|visual|icon|design system|project/.test(q.toLowerCase())) {
      images = '<h5>Generated from supplied assets</h5><div class="px-grid">' + PROJECTS.map(function (p) {
        return '<div class="px-proj">' + img(p.img, '', p.title) + '<div class="px-proj-body"><div class="px-kind">' + p.kind + '</div><h4>' + esc(p.title) + '</h4></div></div>';
      }).join('') + '</div>';
    }
    view.innerHTML = '<div class="px-sub">AI COPILOT / MULTI-AGENT RESPONSE</div>' +
      '<div class="px-thread"><div class="px-msg px-user">' + esc(q) + '</div>' +
      '<div class="px-msg px-agent">' + esc(base.head) + '</div></div>' +
      '<h3>' + esc(base.head) + '</h3><p>' + esc(base.body) + '</p>' + metricsHTML(base) +
      '<h5>Agents consulted</h5><div class="px-agent-cards">' + cards + '</div>' + images;
  }

  function showProfile() {
    setMode('profile'); select('profile'); setUrl('profile');
    view.style.setProperty('--accent', '#ff9d09');
    view.innerHTML = '<div class="px-sub">PROFILE / EXPERIENCE, EDUCATION & CERTIFICATIONS</div>' +
      '<div class="px-profile-hero">' + img(AVATAR, 'px-avatar', 'Praveen Kumar K') +
      '<h3>Praveen Kumar K</h3><div class="px-role">AI Product, Experience & Technology Leader</div>' +
      '<p>18+ years of enterprise UX, product strategy, design systems and technology delivery.</p></div>' +
      '<div class="px-tabs">' +
      '<button data-tab="experience">' + icon('layers') + 'Work</button>' +
      '<button data-tab="education">' + icon('book') + 'Education</button>' +
      '<button data-tab="certifications">' + icon('shield') + 'Certifications</button>' +
      '<button data-tab="photo">' + icon('user') + 'My Photo</button></div>' +
      '<div class="px-panel" id="px-profile-content"></div>';
    var content = view.querySelector('#px-profile-content');
    function tab(name) {
      Array.prototype.forEach.call(view.querySelectorAll('[data-tab]'), function (b) { b.classList.toggle('px-sel', b.getAttribute('data-tab') === name); });
      if (name === 'experience') {
        content.innerHTML = CAREER.map(function (r, i) {
          return '<div class="px-card"><h4>' + esc(r.role) + '</h4><div class="px-meta">' + esc(r.company) + ' | ' + esc(r.period) + '</div>' +
            '<p>' + esc(r.summary) + '</p><ul>' + r.outcomes.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') + '</ul>' +
            '<div style="font-size:10px;color:#66748f">' + esc(r.tools) + '</div>' +
            '<button class="px-open" data-doc="' + i + '">Open document &rarr;</button></div>';
        }).join('');
        Array.prototype.forEach.call(content.querySelectorAll('[data-doc]'), function (b) {
          b.addEventListener('click', function () { showDocument(CAREER[parseInt(b.getAttribute('data-doc'), 10)]); });
        });
      } else if (name === 'education') {
        content.innerHTML = EDUCATION.map(function (e) {
          return '<div class="px-card"><h4>' + esc(e.degree) + '</h4><div class="px-meta">' + esc(e.school) + ' | ' + esc(e.period) + '</div><p>' + esc(e.focus) + '</p></div>';
        }).join('');
      } else if (name === 'certifications') {
        content.innerHTML = CERTS.map(function (c) {
          return '<div class="px-card"><h4>' + esc(c.name) + '</h4><div class="px-meta">' + esc(c.issuer) + ' | ' + esc(c.year) + '</div><p>' + esc(c.focus) + '</p></div>';
        }).join('');
      } else {
        content.innerHTML = img(PHOTO, 'px-shot px-photo', 'Praveen Kumar K') +
          '<p style="text-align:center">Praveen Kumar K - UX/UI design and AI product work.</p>';
      }
    }
    Array.prototype.forEach.call(view.querySelectorAll('[data-tab]'), function (b) {
      b.addEventListener('click', function () { tab(b.getAttribute('data-tab')); });
    });
    tab('experience');
  }

  function showDocument(r) {
    setMode(''); setUrl('document');
    view.innerHTML = '<div class="px-sub">DOCUMENT VIEWER / WORK EXPERIENCE</div><h3>' + esc(r.role) + '</h3>' +
      '<div class="px-sub">' + esc(r.company) + ' | ' + esc(r.period) + ' | ' + esc(r.place) + '</div>' +
      '<h5>Summary</h5><p>' + esc(r.summary) + '</p>' +
      '<h5>Outcomes</h5><ul>' + r.outcomes.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') + '</ul>' +
      '<h5>Toolkit</h5><div>' + r.tools.split(',').map(function (t) { return '<span class="px-tag">' + esc(t.trim()) + '</span>'; }).join('') + '</div>';
  }

  function showAgent(a) {
    setMode(''); select(a.id); setUrl('agent / ' + a.id);
    view.style.setProperty('--accent', a.color);
    view.innerHTML = '<div class="px-agent-card" style="--accent:' + a.color + '"><div class="px-agent-head"><span class="px-agent-ic">' + icon(a.icon) + '</span><b>' + a.name + '</b></div><p>' + esc(a.role) + '</p></div>' +
      '<h3>' + esc(a.name) + ' <span style="font-size:13px;color:#7f8da8;font-weight:400">/ ' + esc(a.role) + '</span></h3>' +
      '<div class="px-sub">' + esc(a.tagline) + '</div>' +
      img(ROBOT, 'px-shot', a.name) +
      '<h5>Output</h5><div class="px-output"><p>' + esc(a.output) + '</p></div>' +
      '<div style="margin-top:22px"><span class="px-tag">Output ready</span><span class="px-tag">Human reviewed</span><span class="px-tag">Verified</span></div>';
  }

  function showProjects() {
    setMode(''); select('projects'); setUrl('projects');
    view.innerHTML = '<div class="px-sub">SELECTED WORK / PROJECT SHOWCASES</div><h3>Project showcases</h3><p>Open a project to view its output inside the workspace.</p>' +
      '<div class="px-grid">' + PROJECTS.map(function (p, i) {
        return '<div class="px-proj" data-p="' + i + '">' + img(p.img, '', p.title) + '<div class="px-proj-body"><div class="px-kind">' + p.kind + '</div><h4>' + esc(p.title) + '</h4><p>' + esc(p.blurb) + '</p></div></div>';
      }).join('') + '</div>';
    Array.prototype.forEach.call(view.querySelectorAll('[data-p]'), function (n) {
      n.addEventListener('click', function () {
        var p = PROJECTS[parseInt(n.getAttribute('data-p'), 10)];
        view.innerHTML = '<div class="px-sub">' + p.kind + ' / PROJECT OUTPUT</div><h3>' + esc(p.title) + '</h3>' +
          img(p.img, 'px-shot', p.title) + '<h5>Outcome</h5><p>' + esc(p.blurb) + '</p>' +
          '<h5>What I owned</h5><p>Experience strategy, interaction design and delivery oversight from discovery through release.</p>';
      });
    });
  }

  function railItem(id, name, role, iconName, color, onClick) {
    var it = el('div', 'px-rail-item',
      '<span class="px-rail-icon">' + icon(iconName) + '</span><div><div class="px-rn">' + name + '</div><div class="px-rr">' + esc(role) + '</div></div>');
    it.setAttribute('data-id', id);
    if (color) it.style.setProperty('--accent', color);
    it.addEventListener('click', onClick);
    railEl.appendChild(it);
  }

  var railEl;
  function build() {
    if (document.getElementById('px-workspace')) return;
    var st = document.createElement('style');
    st.id = 'px-workspace-style';
    st.textContent = CSS;
    document.head.appendChild(st);

    ws = el('div', '', ''); ws.id = 'px-workspace';
    var scrim = el('div', 'px-scrim', '');
    scrim.addEventListener('click', close);
    var frame = el('div', 'px-frame', '');

    var chrome = el('div', 'px-chrome', '<img class="px-brand-mini" src="' + BRAND + '" alt="">');
    urlEl = el('div', 'px-url', 'workspace / home');
    chrome.appendChild(urlEl);

    var music = el('button', 'px-music', icon('music'));
    music.setAttribute('aria-label', 'Toggle ambient music');
    music.addEventListener('click', function () {
      if (!audio) {
        audio = document.createElement('audio');
        audio.src = '/audio/ambient.mp3'; audio.loop = true; audio.volume = 0.45; audio.preload = 'none';
      }
      if (audio.paused) audio.play().then(function () { music.classList.add('px-playing'); }).catch(function () {});
      else { audio.pause(); music.classList.remove('px-playing'); }
    });
    chrome.appendChild(music);

    var x = el('button', 'px-close', icon('close'));
    x.setAttribute('aria-label', 'Close workspace');
    x.addEventListener('click', close);
    chrome.appendChild(x);

    var body = el('div', 'px-body', '');
    railEl = el('div', 'px-rail', '<div class="px-rail-head">WORKSPACE</div>');
    railItem('chat', 'CHAT', 'Ask the workspace', 'chat', '#ff9d09', showHome);
    railItem('profile', 'PROFILE', 'Experience / education', 'user', '#4cc9f0', showProfile);
    railItem('projects', 'PROJECTS', 'Selected work', 'grid', '#b06bff', showProjects);
    railEl.appendChild(el('div', 'px-rail-head', 'AGENTS'));
    AGENTS.forEach(function (a) {
      railItem(a.id, a.name, a.role, a.icon, a.color, function () { showAgent(a); });
    });
    railEl.appendChild(el('div', 'px-rail-foot', 'PRAVEENUXUI / AGENTIC WORKSPACE<br>MEMORY ON / PRIVATE SESSION'));

    stage = el('div', 'px-stage', '');
    view = el('div', 'px-view', '');
    var compose = el('div', 'px-compose', '<form><input type="text" placeholder="Ask the workspace..." aria-label="Ask the workspace"><button type="submit">' + icon('send') + 'Run</button></form>');
    composeInput = compose.querySelector('input');
    compose.querySelector('form').addEventListener('submit', function (e) {
      e.preventDefault();
      var q = composeInput.value.trim();
      if (!q) return;
      composeInput.value = '';
      showChat(q);
    });

    stage.appendChild(view); stage.appendChild(compose);
    body.appendChild(railEl); body.appendChild(stage);
    frame.appendChild(chrome); frame.appendChild(body);
    ws.appendChild(scrim); ws.appendChild(frame);
    document.body.appendChild(ws);

    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    showHome();
  }

  injectLandingCSS();
  // Let Vue finish hydrating the SSR hero before adding prompt markup; injecting
  // earlier makes Nuxt report hydration mismatches.
  function scheduleLanding() {
    setTimeout(initLanding, 1200);
  }
  if (document.readyState === 'complete') scheduleLanding();
  else window.addEventListener('load', scheduleLanding, { once: true });

  // Capture before Vue's bubble handler so the original navigation does not open.
  document.addEventListener('click', function (e) {
    var menu = e.target && e.target.closest ? e.target.closest('.menu') : null;
    if (!menu || !document.body.contains(menu)) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (!document.getElementById('px-workspace')) build();
    reveal();
  }, true);
})();
