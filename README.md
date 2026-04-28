<div align="center">

<img src="https://capsule-render.vercel.app/api?type=venom&color=0:0d1117,50:1a1a2e,100:16213e&height=200&section=header&text=Mini%20Content%20Tracker&fontSize=48&fontColor=c9d1d9&fontAlignY=55&desc=Your%20personal%20research%20scratchpad%20%E2%80%94%20powered%20by%20HackerNews%20%2B%20SQLite&descAlignY=75&descSize=16&animation=fadeIn" width="100%" alt="Header"/>

<br/>

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white)

<br/>

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&amp;weight=600&amp;size=20&amp;pause=1000&amp;color=58A6FF&amp;center=true&amp;vCenter=true&amp;width=700&amp;lines=%F0%9F%94%8D+Search+HackerNews+in+Real+Time;%F0%9F%93%9A+Store+%26+Filter+Articles+Locally;%F0%9F%96%BC%EF%B8%8F+Upload+%26+Tag+Reference+Images;%E2%9A%A1+Full-Stack+in+Under+1+Hour" alt="Feature Highlights" />

</div>

---

## 📌 The Challenge

> **Interview Challenge: Mini Content Tracker**
> ⏱️ Time Limit: 1 Hour | 🤖 AI Tools: Allowed & Encouraged

This project was built as a timed full-stack engineering challenge. The goal was not pixel-perfect UI — it was to demonstrate how I **think, design, and leverage AI** to ship a working product end-to-end, fast.

**Acceptance Criteria:**
1. ✅ Run backend + frontend with clear README instructions
2. ✅ Search "rust" in Tab 1 — results appear and persist to SQLite
3. ✅ Switch to Tab 2 — see results, filter with search box
4. ✅ Switch to Tab 3 — upload an image with title/source/tags, see it appear
5. ✅ Restart the server — all data and images are still there

---

## 🧭 Project Purpose & Overview

During research phases or deep technical learning, developers constantly bounce between reading HackerNews articles, taking screenshots of architectural diagrams, and bookmarking reference images — all spread across different tabs and apps.

**Mini Content Tracker** is a **unified, consolidated research scratchpad** where you can:

- 🔍 Search Algolia's HackerNews API and save articles to a local SQLite database
- 📋 Browse and filter all previously collected articles in one place
- 🖼️ Upload and tag local images (diagrams, mockups, references) with searchable metadata
- 🧠 Keep your research context intact — no more lost tabs or scattered bookmarks

---

## 🛠️ Tech Stack

<table>
<thead>
<tr><th>Layer</th><th>Technology</th><th>Why</th></tr>
</thead>
<tbody>
<tr>
  <td><b>Frontend Framework</b></td>
  <td>React + Vite</td>
  <td>Fast HMR, optimized production builds</td>
</tr>
<tr>
  <td><b>Language</b></td>
  <td>TypeScript</td>
  <td>Type safety across all components and API calls</td>
</tr>
<tr>
  <td><b>Icons</b></td>
  <td>Lucide React</td>
  <td>Sharp, consistent, modern iconography</td>
</tr>
<tr>
  <td><b>Styling</b></td>
  <td>Vanilla CSS</td>
  <td>Bespoke glassmorphic system; zero library bloat</td>
</tr>
<tr>
  <td><b>Backend</b></td>
  <td>Node.js + Express</td>
  <td>Lightweight, robust REST API</td>
</tr>
<tr>
  <td><b>Database</b></td>
  <td>SQLite (better-sqlite3)</td>
  <td>Zero-setup, synchronous, no async ceremony</td>
</tr>
<tr>
  <td><b>File Uploads</b></td>
  <td>Multer</td>
  <td>Reliable multipart/form-data handling</td>
</tr>
</tbody>
</table>

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔎 **Live HN Search** | Hits the Algolia HN API; auto-deduplicates results in SQLite |
| 📁 **Browse & Filter** | Client-side instant search across all stored articles |
| 🖼️ **Image Repository** | Upload files + metadata; persisted to `/uploads` and SQLite |
| 🎨 **Premium UI/UX** | Dark mode, glassmorphic cards, slide-up animations, micro-interactions |
| 💾 **Persistent Storage** | All data survives server restarts — SQLite + local filesystem |
| ♻️ **Reusable Components** | Single `Card` component renders both articles and image uploads |

---

## 🗂️ Folder Structure

```text
Mini-Content-Tracker/
├── backend/
│   ├── src/
│   │   ├── db.ts           # SQLite init, schema creation, table definitions
│   │   ├── routes.ts       # Express routes: /search, /articles, /images
│   │   └── server.ts       # App entrypoint, static file serving, middleware
│   ├── uploads/            # Physical image files stored here
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Card.tsx         # Dynamic card (article OR image, same component)
│   │   │   ├── SearchTab.tsx    # Tab 1 — HN keyword search
│   │   │   ├── ArticlesTab.tsx  # Tab 2 — Stored articles + filter
│   │   │   └── ImagesTab.tsx    # Tab 3 — Upload form + image gallery
│   │   ├── App.tsx         # Root: tab state routing + animated transitions
│   │   ├── index.css       # Design system, CSS variables, keyframes
│   │   └── main.tsx        # React mount point
│   ├── package.json
│   └── vite.config.ts
├── .gitignore
└── README.md
```

---

## 🚀 Setup & Running

> **Prerequisites:** Node.js ≥ 18 installed on your machine.

### Step 1 — Clone the Repository

```bash
git clone https://github.com/kinshukkush/Mini-Content-Tracker.git
cd Mini-Content-Tracker
```

### Step 2 — Start the Backend

```bash
cd backend
npm install
npm run dev
```

> ✅ Backend runs at `http://localhost:5000`
> ✅ Auto-generates `database.sqlite` and `uploads/` folder on first start

### Step 3 — Start the Frontend

```bash
# In a new terminal tab
cd frontend
npm install
npm run dev
```

> ✅ Frontend runs at `http://localhost:5173`

### Step 4 — Open in Browser

Navigate to `http://localhost:5173` and you're live.

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/search?query=<keyword>` | Hits Algolia HN API, saves unique results to SQLite, returns hits |
| `GET` | `/api/articles?search=<optional>` | Returns all stored articles; optional title/author filter |
| `POST` | `/api/images` | Accepts `multipart/form-data`: `file`, `title`, `source`, `tags` |
| `GET` | `/api/images` | Returns all uploaded image metadata records |

**External API used:**