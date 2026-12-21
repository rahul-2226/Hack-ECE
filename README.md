# CircuitForge ECE — Hackathon Management Platform (Frontend Prototype)

A clean, responsive, **frontend-only** React application for managing an Electronics & Communication Engineering (ECE) Hackathon across separate **Participant** and **Organizer** portals.

> **Important Scope Notice:** This application is a **strictly frontend-only demonstration prototype**. It has no backend server, database, cloud storage, or server-side authentication. All state is powered by React Context (`EventDataContext`) and browser `localStorage` / `sessionStorage`.

---

## Technology Stack

- **React 19** (JavaScript / JSX)
- **Vite 6**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **React Router DOM v7**
- **Lucide React** icons

---

## Installation & Running Locally

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Build for production
npm run build
```

Once running, open **http://localhost:5173/** in your browser.

---

## Demo Credentials

### Organizer / Admin Portal (`/admin/login`)
- **Username:** `ADMIN001`
- **Password:** `Admin@123`

### Participant Team Portal (`/login`)
- **Team 1:** `TEAM001` / `Team@123` *(Silicon Pulse — PS unselected, Round 1 mock sample submitted)*
- **Team 2:** `TEAM002` / `Team@456` *(Signal Craft — `PS-ECE-04` pre-locked, Rounds 1 & 2 mock samples submitted)*
- **Team 3:** `TEAM003` / `Team@789` *(Logic Wave — PS unselected, no submissions)*

*(Organizers can also create additional teams such as `TEAM004` and assign/regenerate demo credentials in `/admin/teams` and `/admin/credentials`; newly created teams can immediately sign in at `/login`.)*

---

## Application Routes

### Entry Route
- `/` — Redirects directly to `/login` (Team Login)

### Participant Portal (`/login` & `/team/*`)
- `/login` — Centered Team Login (navigates to `/team/instructions`)
- `/team/instructions` — Stage 2: Mandatory examination rules & acknowledgement
- `/team/problem-statements` — Stage 3 & 4: Searchable/filterable ECE Problem Statement catalog with per-PS windows (`Not Started`, `Selection Open`, `Selection Closed`) and two-step lock confirmation
- `/team/exam` — Stage 5: Three-zone LeetCode/EAMCET examination workspace (Top sequential Round 1/2/3 tabs, sticky Left PS panel, Right examination website iframe/fallback viewer; `/team/dashboard` redirects here)
- `/team/rounds` — All 3 independent hackathon rounds overview
- `/team/rounds/1`, `/team/rounds/2`, `/team/rounds/3` — Round details, instructions, schedule countdown, external example activity link, and submission preview
- `/team/rounds/1/submit`, `/team/rounds/2/submit`, `/team/rounds/3/submit` — Dynamic per-round submission forms with two-step verification
- `/team/rounds/:roundId/submit/success` — Submission success receipt with client-generated millisecond timestamp
- `/team/submissions` — Team submission history with search, filters, sorting, and detail modal

### Organizer / Admin Portal (`/admin/*`)
- `/admin/login` — Organizer Login (`ADMIN001`)
- `/admin/dashboard` — Admin Overview KPIs, summaries, and Organizer-only **Demo Reset**
- `/admin/instructions` — Edit examination instructions, rules, closed-window guidance, and acknowledgement toggle
- `/admin/teams` — Team directory, create/edit/delete teams, search/filter/sort
- `/admin/credentials` — Assign, regenerate, reveal, and copy demo team credentials
- `/admin/problem-statements` — Create, edit, delete, and enable/disable Problem Statements
- `/admin/scheduling` — Configure per-PS opening/closing schedules (`Upcoming`, `Open`, `Closed`, `Disabled`)
- `/admin/rounds` — Customize the 3 independent rounds (details, instructions, criteria, schedules, access)
- `/admin/activity-links` — Configure and preview external example activity URLs per round
- `/admin/submission-settings` — Configure per-round submission types (PDF, ZIP, images, multiple files, URLs, text, confirmation-only), limits, deadlines, and resubmission permissions
- `/admin/submissions` — Live submission monitoring across all teams and rounds
- `/admin/timestamps` — Millisecond-resolution timestamp audit log
- `/admin/announcements` — Publish and manage participant examination notices

---

## Shared Mock Data Architecture

All Organizer and Participant views share one central state provider, [`EventDataContext`](src/context/EventDataContext.jsx), backed by [`eventDataStore.js`](src/utils/eventDataStore.js):

- **Teams & Credentials:** `ece_hackathon_demo_teams_v1`
- **Problem Statement Catalog & Windows:** `ece_hackathon_demo_ps_catalog_v1`
- **3-Round Configurations & Activity Links:** `ece_hackathon_demo_rounds_v1`
- **Per-Round Submission Settings:** `ece_hackathon_demo_sub_configs_v1`
- **Team PS Selections (Locked):** `ece_hackathon_demo_ps_selections`
- **Recorded Demo Submissions (Metadata Only):** `ece_hackathon_demo_submissions_v1`
- **Isolated Demo Sessions (`sessionStorage`):**
  - Participant: `ece_hackathon_demo_team_session`
  - Organizer: `ece_hackathon_demo_admin_session`

Updates made in the Organizer Console (creating teams/credentials, adding/scheduling Problem Statements, editing round schedules/URLs, or changing submission requirements) immediately reflect across the Participant Portal and sync across browser tabs via `storage` events.

---

## Frontend-Only & Timestamp Limitations

1. **No Server Authentication or Security:** Demo credentials and `sessionStorage` route guards are for UI demonstration only. Real deployments must authenticate users and enforce authorization on a backend server.
2. **Client-Generated Timestamps:** Submission timestamps (including seconds and milliseconds, ISO 8601, and browser timezone) are generated from the participant's local `Date` clock. They are **not** server-verified, tamper-proof, or authoritative event deadline records.
3. **In-Memory File Staging:** Selected files (`File` objects) remain strictly in React component state during form editing/review and are never serialized to `localStorage` or uploaded to a remote server. Only file metadata (`name`, `size`, `extension`, `type`) is saved in demo records.
4. **Client-Side Timers:** Countdown timers and window checks use the browser's local clock for demonstration and cannot securely enforce official deadlines.

---

## How to Reset Demo Data

1. Sign in to the Organizer Console at `/admin/login` (`ADMIN001` / `Admin@123`).
2. On `/admin/dashboard`, click the **Demo Reset** button in the top action bar.
3. Confirm inside the **Reset Frontend Demonstration Data** modal.

This clears local `localStorage` demonstration submissions, team PS locks, and organizer overrides, restoring the initial mock dataset (local browser data only).
