<div align="center">

<img src="assets/header.svg" width="100%" alt="Atharv Pawar - Developer, Problem Solver, Builder" />

<a href="https://github.com/Atharv005-A">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=22&duration=3000&pause=1000&color=36BCF7&center=true&vCenter=true&width=720&lines=Learning+by+building.+Building+by+solving.;BCA+Graduate+%E2%86%92+MCA+Student;Full-Stack+%7C+AI+%7C+Databases;Hackathon+winner+%F0%9F%8F%86;Learn+%E2%86%92+Build+%E2%86%92+Break+%E2%86%92+Debug+%E2%86%92+Repeat" alt="typing" />
</a>

<br/><br/>

<img src="https://komarev.com/ghpvc/?username=Atharv005-A&label=Profile%20Views&color=0e75b6&style=for-the-badge" alt="views" />
<img src="https://img.shields.io/github/followers/Atharv005-A?label=Followers&style=for-the-badge&logo=github&color=24292e" alt="followers" />
<img src="https://img.shields.io/github/stars/Atharv005-A?label=Stars&style=for-the-badge&logo=github&color=e3b341" alt="stars" />
<img src="https://img.shields.io/github/created-at/Atharv005-A?label=On%20GitHub%20Since&style=for-the-badge&logo=github&color=2ea043" alt="since" />

</div>

---

## 👋 Hey, I'm Atharv Pawar

> **Learning by building. Building by solving.**

I'm a **BCA graduate and MCA student** who enjoys turning ideas into practical software. I'm passionate about **software development, AI, web technologies, databases, and problem solving**.

I believe the best way to learn technology is simple:

<div align="center">

**Learn → Build → Break → Debug → Improve → Repeat. 🚀**

</div>

---

## 🧑‍💻 About Me

- 🎓 BCA Graduate → Currently pursuing **MCA**
- 💡 Interested in **Software Development & Artificial Intelligence**
- 🌐 Building **web applications and full-stack projects**
- 🧠 Exploring how AI can solve real-world problems
- 🏆 Participating in **hackathons, project competitions & technical events**
- 🌱 Constantly learning new technologies and improving my development skills

---

## ⚡ Tech Stack

<div align="center">

**Languages**

<img src="https://skillicons.dev/icons?i=java,python,cpp,js,ts,php&perline=6" alt="languages" />

**Web Development**

<img src="https://skillicons.dev/icons?i=html,css,react,tailwind,nodejs&perline=5" alt="web" />

**Databases**

<img src="https://skillicons.dev/icons?i=mysql,postgres,mongodb,supabase&perline=4" alt="databases" />

**Tools & Technologies**

<img src="https://skillicons.dev/icons?i=git,github,vscode,postman,linux&perline=5" alt="tools" />

<br/>

<img src="https://img.shields.io/badge/REST%20APIs-009688?style=for-the-badge" />
<img src="https://img.shields.io/badge/AI%20Integration-8A2BE2?style=for-the-badge" />
<img src="https://img.shields.io/badge/OCR-F57C00?style=for-the-badge" />
<img src="https://img.shields.io/badge/Computer%20Vision-1976D2?style=for-the-badge" />
<img src="https://img.shields.io/badge/NLP-D81B60?style=for-the-badge" />

</div>

---

## 🚀 Projects

### 🎓 AlmaLink — Alumni Management & Engagement Platform

> Centralized alumni verification, event matchmaking, contribution scoring, and annual recognition platform built for **MES Institute of Management & Career Courses (IMCC), Pune**. Replaces manual alumni spreadsheets with one role-based system.

<div align="center">

<img src="https://skillicons.dev/icons?i=ts,react,vite,tailwind,express,prisma,postgres,supabase&perline=8" alt="AlmaLink stack" />

<br/>

<img src="https://img.shields.io/badge/Zod-3E67B1?style=flat-square&logo=zod&logoColor=white" />
<img src="https://img.shields.io/badge/TanStack%20Query-FF4154?style=flat-square&logo=reactquery&logoColor=white" />
<img src="https://img.shields.io/badge/Brevo%20API-0B996E?style=flat-square" />
<img src="https://img.shields.io/badge/Vitest-6E9F18?style=flat-square&logo=vitest&logoColor=white" />
<img src="https://img.shields.io/badge/ESLint-4B32C3?style=flat-square&logo=eslint&logoColor=white" />
<img src="https://img.shields.io/badge/Prettier-F7B93E?style=flat-square&logo=prettier&logoColor=black" />

<br/><br/>

| 🧩 Prisma Models | 📄 React Pages | 🔌 API Route Modules | 🧪 Vitest Suites | ✅ Unit Tests | 👥 RBAC Roles |
|:--:|:--:|:--:|:--:|:--:|:--:|
| **15** | **27** | **11** | **21** | **142** | **4** |

</div>

**Key architecture & contributions**

- 🧱 **Type-safe PERN monorepo** (`client/`, `server/`, `shared/`): a shared `@almalink/shared` package holds Zod schemas, RBAC role enums (`SUPER_ADMIN`, `COLLEGE_ADMIN`, `CELL_COORDINATOR`, `ALUMNI`), DTO contracts and institutional academic-year helpers.
- 🎯 **Smart tag matchmaking & event lifecycle:** cell-scoped events (`DRAFT → PUBLISHED → ONGOING → COMPLETED`), skill-tag intersection scoring to rank alumni, duplicate-invite prevention, RSVP tracking and one-click reminders.
- 🏅 **Contribution points engine & dual sign-off:** an immutable participation ledger, configurable scoring rubric, persisted high-point threshold, and a College Admin approval queue so unverified high-point entries cannot skew rankings.
- ✉️ **Transactional emails via Brevo:** HTML-escaped notifications for verification results, event invitations, published-event broadcasts and RSVP reminders, with a safe dev simulation fallback.
- 🔐 **Security, accessibility & testing:** coordinator cell-isolation and alumnus RSVP-ownership guards, mobile card fallbacks under 768px, shimmer skeleton loaders, accessible tables and modals, verified by Vitest, ESLint and Prettier.

<details>
<summary><b>🏗️ Tech stack (PERN + Supabase)</b></summary>

<br/>

| Layer | Technology | Details |
| :-- | :-- | :-- |
| **Database** | Supabase (PostgreSQL) | pgBouncer pooling for the app, direct connection for migrations |
| **ORM** | Prisma | Type-safe models, relations and transactions |
| **Backend** | Express.js (TypeScript) | REST APIs, JWT auth with RBAC, Brevo email client |
| **Frontend** | React 18 + Vite (TypeScript) | React Router v6, TanStack Query, React Hook Form + Zod |
| **UI** | Tailwind CSS + shadcn/ui | Accessible design system, Work Sans typography |
| **Storage** | Supabase Storage | Event evidence uploads and award certificate PDFs |
| **Runtime** | Node.js (LTS v20+) | Server and tooling |

</details>

<details>
<summary><b>👥 The 8 modules</b></summary>

<br/>

| # | Module | What it does |
| :--: | :-- | :-- |
| 1 | **Auth & Onboarding** | Registration with institutional reference IDs, JWT auth, password reset, staff invitations |
| 2 | **Alumni Verification & Portal** | Review queue (`PENDING`, `CHANGES_REQUESTED`, `VERIFIED`, `REJECTED`, `INACTIVE`), alumni dashboard, notifications |
| 3 | **Activity & Event Lifecycle** | Cell-scoped events, seeded categories, publish broadcasts by email and in-app |
| 4 | **Smart Matchmaking & Invitations** | Tag-intersection scoring, bulk invites, RSVP and reminders |
| 5 | **College Cells & Staff Directory** | Engagement cells, coordinator and admin invitations |
| 6 | **Attendance, Ledger & Dual Sign-Off** | Attendance, evidence URLs, scoring rubric, admin approval queue |
| 7 | **Leaderboard & Annual Awards** | Academic-year leaderboard, nominations, blind voting, printable certificate |
| 8 | **Analytics, Exports & Governance** | CSV/Excel reports, immutable audit log, notification feed |

</details>

<details>
<summary><b>📁 Repository structure</b></summary>

```text
AlmaLink/
├── client/    # React 18 + Vite frontend (SPA)
├── server/    # Express.js + Prisma backend API
├── shared/    # Shared TypeScript enums, types and Zod schemas
└── README.md
```

</details>

<br/>

### More projects

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🏙️ Civic-Eye AI</h3>
      <p>An <b>AI-powered civic complaint management platform</b> connecting citizens, authorities, and field workers.</p>
      <ul>
        <li>📍 Geo-tagged complaints</li>
        <li>📸 Citizen evidence &amp; image analysis</li>
        <li>🤖 AI-powered complaint analysis</li>
        <li>👷 Worker assignment</li>
        <li>📊 Complaint &amp; resolution tracking</li>
        <li>🗺️ Map-based visualization</li>
        <li>🧠 Predictive analysis</li>
        <li>⭐ Public Trust Score</li>
      </ul>
      <i>Technology with a purpose — turning complaints into actionable insights.</i>
    </td>
    <td width="50%" valign="top">
      <h3>📚 EaseAttend</h3>
      <p>A smart attendance concept using <b>Bluetooth Low Energy (BLE)</b> to automate attendance and reduce manual work.</p>
      <i>Exploring how automation can make everyday systems simpler.</i>
    </td>
  </tr>
</table>

<!-- Add repo links when ready, for example:
<a href="https://github.com/Atharv005-A/REPO-NAME"><img src="https://github-readme-stats.vercel.app/api/pin/?username=Atharv005-A&repo=REPO-NAME&theme=tokyonight&hide_border=true" /></a>
-->

---

## 🏆 Achievements

<div align="center">

| 🏅 | Achievement |
|:--:|:--|
| 🥇 | **1st Prize** — State-Level IT-VISION 2026 Project Presentation |
| 🥇 | **1st Prize** — College E-Biz Quiz |
| 🏆 | **Winner** — Future Forge Hackathon |
| 💡 | Participated in multiple **hackathons and technical competitions** |

</div>

---

## 🧠 Currently Exploring

<div align="center">

```text
Artificial Intelligence     ███████████████████░
Full-Stack Development      ██████████████████░░
Problem Solving             ████████████████████
Database Systems            ████████████████░░░░
System Design               ███████████████░░░░░
Open Source                 █████████████░░░░░░░
```

</div>

Currently focused on becoming a stronger **full-stack developer** while exploring the practical use of **AI in software applications**.

---

## 📊 GitHub Stats (live)

<div align="center">

<img height="180" src="https://github-readme-stats.vercel.app/api?username=Atharv005-A&show_icons=true&theme=tokyonight&hide_border=true&count_private=true&include_all_commits=true" alt="stats" />
<img height="180" src="https://github-readme-stats.vercel.app/api/top-langs/?username=Atharv005-A&layout=compact&theme=tokyonight&hide_border=true&langs_count=8" alt="top languages" />

<br/>

<img src="https://streak-stats.demolab.com?user=Atharv005-A&theme=tokyonight&hide_border=true" alt="streak" />

<br/>

<img src="https://ghchart.rshah.org/36BCF7/Atharv005-A" alt="contribution chart" width="95%" />

</div>

---

## 🏙️ Year in Code

<div align="center">
  <img src="assets/city.svg" width="100%" alt="3D city of my contributions over the last 12 months" />
</div>

<sub>Every building is a day. Taller and warmer colours mean more contributions. Rebuilt every morning.</sub>

---

## 🐟 Fish Tank

<div align="center">
  <img src="assets/fish.svg" width="100%" alt="A fish that eats only my empty days" />
</div>

<sub>Khaali din = fish food. Commit wale din bach jaate hain. 🐠</sub>

---

## 🐍 Contribution Snake

<div align="center">
  <img src="https://raw.githubusercontent.com/Atharv005-A/Atharv005-A/output/github-contribution-grid-snake-dark.svg" alt="contribution snake" />
</div>

---

## 💭 My Philosophy

> **Don't just collect technologies. Build something with them.**

Every project is an opportunity to learn something new — whether it's understanding a framework, designing a database, integrating an API, debugging a difficult problem, or figuring out why something suddenly stopped working. 😄

<div align="center">
  <img src="https://quotes-github-readme.vercel.app/api?type=horizontal&theme=tokyonight" alt="quote" />
</div>

---

## 📈 GitHub

This profile is a collection of my:

**Projects • Experiments • Learning • Ideas • Code**

I'm continuously working on improving my skills and building better things.

---

## 🤝 Let's Connect

I'm always open to:

- 💡 Interesting ideas
- 🤖 AI & software projects
- 🏆 Hackathons
- 🤝 Collaborations
- 🌱 Learning opportunities
- 🚀 Building something useful

<div align="center">

[![GitHub](https://img.shields.io/badge/GitHub-Atharv005--A-181717?style=for-the-badge&logo=github)](https://github.com/Atharv005-A)
<!-- Add yours, then remove the comment markers:
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/YOUR-ID)
[![Email](https://img.shields.io/badge/Email-Contact-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:YOUR-EMAIL)
-->

<br/>

⭐ Thanks for visiting my profile!

```text
Code. Create. Learn. Repeat. 🚀
```

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:2c5364,100:0f2027&height=110&section=footer" width="100%" alt="footer" />

</div>
