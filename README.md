# Mini Content Tracker

A full-stack, aesthetically immersive web application designed for researching, browsing, storing, and organizing HackerNews articles alongside custom visual assets.

---

## 1. Project Purpose & Overview
**Why does this exist?**
During research phases or deep technical learning, developers often bounce between reading articles on HackerNews and taking screenshots/finding architectural diagrams. This project serves as a **unified, consolidated hub** where you can:
1. Search Algolia's HackerNews database and seamlessly save interesting reads to your own local database without cluttering your browser bookmarks.
2. Upload, tag, and securely store local images (like technical diagrams or mockups) that relate to your research.

By keeping these assets under one local dashboard with a sleek, premium UI, the "Mini Content Tracker" prevents context switching and ensures valuable knowledge isn't lost in a sea of tabs.

## 2. Tech Stack
**Frontend:**
- **React (via Vite)**: Fast development environment and optimized production builds.
- **TypeScript**: Ensuring type safety across the board.
- **Lucide React**: For sharp, consistent, modern iconography.
- **Vanilla CSS**: A custom-built, premium glassmorphic UI system utilizing CSS variables, flexbox/grid layouts, and native keyframe animations, specifically avoiding the bloat of external CSS libraries.

**Backend:**
- **Node.js & Express**: A lightweight, robust REST API.
- **SQLite (`better-sqlite3`)**: Synchronous, high-performance local database storing your articles and image metadata seamlessly.
- **Multer**: Handling multipart form data for reliable local image uploads.

## 3. Features
- **Live HackerNews Search**: Hooks into the Algolia HN API. Searches automatically save unique articles to your SQLite DB to prevent duplicate logging.
- **Browse & Filter**: A dedicated tab to view all historically searched and stored articles, filterable instantly via a client-side search.
- **Image Repository**: Upload local image files. The system safely stores the file in `/uploads` and indexes its metadata (Title, Source/Author, Tags, Timestamp) in SQLite.
- **Premium UI/UX**: Features an immersive dark mode gradient background, frosted glass (glassmorphism) cards, slide-up animations, and subtle micro-interactions to create a 'Wow' factor.

## 4. Folder Structure
```text
.
├── backend/
│   ├── src/
│   │   ├── db.ts           # SQLite initialization and schema execution
│   │   ├── routes.ts       # Express API routes (Search, Articles, Images)
│   │   └── server.ts       # Express app entrypoint and static file serving
│   ├── uploads/            # Local storage for physical image files
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── components/     # React components (Card, SearchTab, ArticlesTab, ImagesTab)
│   │   ├── App.tsx         # Main entry point and animated Tab state routing
│   │   ├── index.css       # Core design system and keyframe animations
│   │   └── main.tsx        # React mount point
│   ├── package.json
│   └── vite.config.ts
├── .gitignore
└── README.md
```

## 5. Setup Instructions

### Backend Setup:
```bash
cd backend
npm install
npm run dev
```
*Note: The backend runs on `http://localhost:5000` by default and will auto-generate the `database.sqlite` file and the `uploads/` folder upon start.*

### Frontend Setup:
```bash
cd frontend
npm install
npm run dev
```
*Note: The frontend runs on `http://localhost:5173`.*

## 6. How to Use
1. Ensure both the backend and frontend development servers are running.
2. Open your browser to the local frontend URL.
3. Use the **Search HN** tab to lookup keywords (e.g., "React", "AI"); results will be displayed and simultaneously saved to your local database.
4. Switch to the **Stored Articles** tab to browse through previously searched articles. Filter them easily by typing in the input box.
5. In the **Images** tab, use the premium upload form to attach a local file with metadata, which will instantly animate into the gallery below.

## 7. API Endpoints

- `GET /api/search?query=<keyword>`: Fetches from Algolia HN API and saves unique articles to DB.
- `GET /api/articles?search=<optional>`: Returns stored articles, optionally filtered by `title` or `author`.
- `POST /api/images`: Accepts `multipart/form-data` with `file`, `title`, `source`, `tags`. Saves file to `/uploads` and metadata to DB.
- `GET /api/images`: Returns a list of all uploaded image records.

## 8. Design decisions worth flagging
- **Minimal, Hand-Crafted CSS**: Built a bespoke CSS framework utilizing CSS variables and standard flexbox/grid to keep the bundle small, strictly avoiding "AI-generated glassmorphism" or overly complex themes as per requirements.
- **`better-sqlite3`**: Chosen for its synchronous, high-performance API which drastically simplifies database queries in Node.js without needing extensive async/await wrapper logic.
- **Component Reusability**: The `Card` component is highly dynamic, rendering conditionally based on whether it is displaying a text-based HN article or a visual image upload, perfectly mirroring Tab 2 and Tab 3 layouts.

## 9. What I'd do with another hour
- Implement robust server-side pagination for infinite scrolling through large numbers of stored articles.
- Add client-side image compression (e.g., using Canvas API) before sending files to the server to save disk space.
- Write a comprehensive test suite (Jest + React Testing Library) for both the UI components and the backend route handlers.

---

## 👨‍💻 Developer

<img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif" width="100%">

<div align="center">

### **Kinshuk Saxena**

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=500&size=18&pause=1000&color=6c63ff&center=true&vCenter=true&width=500&lines=Frontend+Developer;HTML+%7C+CSS+%7C+JavaScript+Enthusiast;React+%7C+Next.js+%7C+TypeScript;AI+%2B+ML+Enthusiast+%F0%9F%8E%B5;Always+Learning+%F0%9F%9A%80" alt="Typing SVG" />

<br/>

[![GitHub](https://img.shields.io/badge/GitHub-kinshukkush-181717?style=for-the-badge&logo=github)](https://github.com/kinshukkush)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-kinshuk--saxena-0077B5?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/kinshuk-saxena-/)
[![Portfolio](https://img.shields.io/badge/Portfolio-Visit_Website-6c63ff?style=for-the-badge&logo=google-chrome&logoColor=white)](https://portfolio-frontend-mu-snowy.vercel.app/)
[![Email](https://img.shields.io/badge/Email-kinshuksaxena3%40gmail.com-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:kinshuksaxena3@gmail.com)
[![Phone](https://img.shields.io/badge/Phone-%2B91%209057538521-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](tel:+919057538521)

<br/>

**Made with ❤️ and passion for education by Kinshuk Saxena**

⭐ **Star this repo if you found it helpful!** ⭐

<a href="https://github.com/kinshukkush">
  <img src="https://img.shields.io/github/followers/kinshukkush?style=social" alt="GitHub Followers"/>
</a>

</div>

<img src="https://readme-typing-svg.demolab.com?font=Share+Tech+Mono&size=16&pause=1000&color=6c63ff&center=true&vCenter=true&width=500&lines=Transforming+Education+with+AI+%26+Spaced+Repetition" alt="Footer" />

<img src="https://capsule-render.vercel.app/api?type=waving&color=000000:0d1b4b&height=150&section=footer&animation=fadeIn" width="100%" alt="Footer" />
