# RP-WEB Project Mindmap

A stunning, dark-bluish interactive architecture flowchart and mindmap for the RP-WEB Physiotherapy Platform.

**This UI was fully generated based on the "RP-WEB Flowchart" project requirements**, creating a robust, interactive tool that allows new developers to understand the entire system architecture in 10-15 minutes.

## 🚀 Key Features Built
- **Centralized Data Model:** All configuration (nodes, APIs, badges, descriptions, roles) powered by a single strongly typed source of truth `project-structure.ts`. No hardcoded HTML UI data.
- **Deeply Interactive Tree:** Fully recursive tree view using `@angular/animations`. Supports expanding, collapsing, and branch visualization.
- **Advanced Filtering & Search:**
  - Fast search instantly locating nodes, tags, API endpoints, or descriptions. Auto-expands necessary branches.
  - Role-based tabs (Auth, Dashboard, Case, Website, Feature) highlighting specific parts of the project scope.
- **Rich Details Panel:** Clicking any node reveals detailed breakdown — displaying exact API endpoints, method badges, tags, and sub-module counts.
- **Dark Bluish Aesthetic:** Built with pure bespoke SCSS (fully custom, no bulky external frameworks needed). Employs deep navy backgrounds, active glowing blue borders, and precision glassmorphism effects.

## 💻 Tech Stack
- Angular 17.3+
- RxJS (State management)
- SCSS & Custom Variables
- HTML5 / Typescript
- `Inter` & `JetBrains Mono` fonts

## 🛠️ Setup Instructions

Since the code is completely generated in this folder, you just need to install and run:

1. **Prerequisites:** Ensure you have Node.js (v18+) installed.
2. **Install Dependencies:**
   Open a terminal in this directory and run:
   ```bash
   npm install
   ```
3. **Start Development Server:**
   ```bash
   npm run start
   ```
   *or*
   ```bash
   ng serve --open
   ```
4. **View App:** Navigate to `http://localhost:4200` in your browser.

## 🎨 Design System
- **Backgrounds:** `#060d1a`, `#0a1628`
- **Accents:** Tailwind-inspired blue scale (`#3b82f6` primary, with soft glow variants)
- **Roles & Semantic Colors:**
  - `GET` APIs: Emerald Green
  - `POST` APIs: Bright Blue
  - `DELETE` APIs: Soft Red
  - `Public` Badges: Indigo Soft
  - `Patient Only` Badges: Cyan Soft

---
*Created by Antigravity*
