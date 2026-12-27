# EduSphere — Learning Marketplace, Sandbox & Studio

> **Connecting Learning, Practice, and Collaboration in One Digital Ecosystem.**

**EduSphere** is an integrated online learning platform prototype that unites four core modules — **Student Marketplace**, **Interactive Sandbox & Peer Study Rooms**, **Instructor Studio**, and **Administrator Console** — into a single web experience for students, instructors, and administrators.

- **Live Prototype:** https://edutech-1.ai.studio/
- **Group Name:** Remaster
- **Deliverables:** `EduSphere_Presentation.pptx` (10 slides, 16:9), `EduSphere_Presentation.pdf` (10 slides, 16:9)

<hr>

## Table of Contents

1. [Project Overview](#project-overview)
2. [Problem Statement & Motivation](#problem-statement--motivation)
3. [Platform Modules & Key Features](#platform-modules--key-features)
4. [System Structure & User Workflows](#system-structure--user-workflows)
5. [Project Directory Structure](#project-directory-structure)
6. [Prototype Scope vs. Future Development](#prototype-scope-vs-future-development)
7. [Team Members & Responsibilities](#team-members--responsibilities)
8. [Presentation Deliverables](#presentation-deliverables)

<hr>

## Project Overview

EduSphere brings together course discovery, hands-on coding practice, peer collaboration, course authoring, and platform governance inside one cohesive digital ecosystem. Rather than forcing learners and educators to jump between separate tools, EduSphere routes each user role to a dedicated workspace from a unified entry point.

| Core Component | Primary Role | Purpose |
| :--- | :--- | :--- |
| **Student Marketplace** | Student | Browse, filter, inspect, and track enrolled courses |
| **Sandbox & Peer Learning** | Student | Practice coding beside video lessons with peer rooms and mentor hints |
| **Instructor Studio** | Instructor | Create courses, build curricula, manage video status, pricing, and Q&A |
| **Admin Console** | Administrator | Monitor revenue/payouts, audit pending courses, verify instructors, set rules |

<hr>

## Problem Statement & Motivation

EduSphere was designed to address five practical challenges in online education:

- **Fragmented Learning Resources:** Learners often switch between separate platforms for video courses, code editors, and study groups.
- **Limited Hands-On Practice:** Video-only lessons can leave students without an immediate environment to apply concepts directly.
- **Isolated Student Collaboration:** Self-paced learners frequently lack visibility into peer progress or quick access to mentor hints.
- **Instructor Management Friction:** Educators need centralized tools to structure curricula, manage video uploads, configure pricing, and track performance.
- **Decentralized Admin Oversight:** Platform operators need a single console for course approval workflows, instructor verification, and operational monitoring.

<hr>

## Platform Modules & Key Features

### 1. Student Marketplace
- Browse and filter courses across **Development**, **Business**, **Design**, and **Marketing**.
- Search courses and inspect detailed descriptions, collapsible curricula, ratings, and student reviews.
- Slide-over shopping cart drawer displaying queued items, total price, removal controls, and enrollment action.
- **My Learning** hub with filters (`All Courses`, `In Progress`, `Completed`, `Live Sandbox Rooms`) and visual progress bars.

### 2. Interactive Sandbox & Peer Learning
- Split-screen classroom pairing an HD video player (1.0x–2.0x speed, captions, syllabus) with a browser-based code editor.
- Interactive exercises with step indicators, reset controls, and simulated assertion checks.
- **Peer Room** tab displaying classmates currently working on or passing the same exercise step.
- **Mentor Hints & Live Office Hours** inline form for submitting help requests and reviewing pinned guidance.

### 3. Instructor Studio
- Instructor dashboard displaying published and draft courses, enrollment counts, ratings, and revenue.
- **Create New Course Draft** modal with category, pricing, and sandbox lab toggle.
- **Curriculum Builder** for organizing sections, adding video lectures or sandbox exercises, and viewing upload/processing status (`HD Ready`, `Processing 74%`, `Upload Video`).
- Pricing tier configuration, promotional discount toggle, Live Office Hours queue (`Communication`), and `70%` creator payout tracking.

### 4. Administrator Console
- **Overview** dashboard with KPI cards, a 6-month revenue vs. payouts comparison chart, pending review table, and recent activity feed.
- **Course Queue** (`Course Approval & Sandbox Audit`) with search/category/status filters, inspection drawer, automated sandbox check status, reviewer notes, and `Approve` / `Reject` actions.
- **Instructors** directory with verification status and pending profile verification action.
- **Payouts** operations table tracking paid and scheduled creator distributions.
- **Platform Rules** panel displaying policy toggles for sandbox checks, revenue split, promos, and peer rooms.

<hr>

## System Structure & User Workflows

EduSphere connects three main user roles behind a unified **role-based login direction / workspace switcher**:

- **Student Workflow:**
  `Register / Login` → `Browse Courses` → `Purchase Course` → `Enroll in My Learning` → `Learn Lessons` → `Practice in Sandbox` → `Track Progress`
- **Instructor Workflow:**
  `Register / Login` → `Create Course` → `Organize Curriculum` → `Publish Course` → `Monitor Performance`
- **Administrator Workflow:**
  `Access Admin Console` → `Review Courses` → `Verify Instructors` → `Monitor Revenue` → `Manage Operations`

**Cross-Role Connection:** Instructors draft and publish courses → Administrators review and approve them inside the Course Queue → Approved courses appear to students in the Marketplace.

<hr>

## Project Directory Structure

Reference multi-page project layout provided for EduSphere:

```text
edtech-platform/
├── asset/
├── data/
├── pages/
│   ├── admin/
│   │   ├── console.html
│   │   ├── course-queue.html
│   │   ├── instructor.html
│   │   ├── marketplace.html
│   │   └── payout.html
│   └── instructor/
│       ├── communication.html
│       ├── marketplace.html
│       ├── performance.html
│       ├── preview.html
│       └── studio.html
├── src/
├── student/
│   ├── myLearning.html
│   ├── sandbox.html
│   └── stu-marketplace.html
├── login.html
└── register.html
```

<hr>

## Prototype Scope vs. Future Development

### Current Prototype Scope (Observed on Live URL)
- Runs as a **client-side single-page application (SPA)** with simulated state and sample demo data.
- Interactive workspace switching, accordion expansion, simulated sandbox solution checking, course draft modal, and admin review queue work locally in the browser.
- No live backend database, real payment processing, or server-side container execution is active in the inspected prototype.

### Proposed Future Improvements (Roadmap — Not Yet Implemented)
- Real-time multi-cursor collaborative coding inside shared sandboxes.
- AI-powered course recommendations and adaptive learning hints.
- Expanded sandbox language support (Python, Java, C++, SQL, cloud environments).
- Advanced student analytics and retention diagnostics.
- Mobile application support (native or PWA).
- Integrated live payment gateway, persistent database, and authentication backend.

<hr>

## Team Members & Responsibilities

**Group Name:** **Remaster**

| Member | Assigned Responsibility |
| :--- | :--- |
| **Phorn Piseth** | Organized project workflows and contributed to Instructor Studio pages |
| **Vanna Sambathreach** | Responsible for Administrator Console pages |
| **Art Vandy** | Responsible for Student Marketplace & Sandbox pages |
| **Ly Rathana** | Responsible for Login direction / routing logic (directing login input to Admin, Instructor, or Student workspace) |

<hr>

## Presentation Deliverables

All final presentation files are saved in `/home/antigravity/edusphere_output/`:

- **`EduSphere_Presentation.pptx`** — Editable 10-slide 16:9 PowerPoint presentation with embedded live screenshots, vector ecosystem & workflow diagrams, and speaker notes.
- **`EduSphere_Presentation.pdf`** — Print- and share-ready PDF export of the 10-slide presentation.
- **`screenshots/`** — High-resolution (1440×900) captures from `https://edutech-1.ai.studio/` used in the slides.

---

*Built and documented by Group **Remaster** — EduSphere Project.*
