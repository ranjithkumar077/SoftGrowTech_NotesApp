# 📝 AetherNotes | Premium Sticky Notes & Organizing Application

A visually stunning, ultra-premium, and highly responsive Notes Taking Web Application built with native HTML5, CSS3, and modern Vanilla JavaScript. Features touch-friendly drag grids, advanced search, notes prioritization, full localStorage database persistence, and adaptive theme controls.

Created as a high-end submission for the **SoftGrowTech Web Development Internship (Task 2 - Project 3)**.

---

## 🚀 High-End Features

### 🌟 Priority Pinning & Double Sorting
Mark critical thoughts by "Pinning" them. Pinned notes automatically bubble up to the top of your board with glowing golden stars, while the rest are sorted chronologically.

### 🎨 Authentic Curated Sticky Themes
Choose from five gorgeous pastel color palettes (Aether Blue, Emerald Green, Amber Gold, Coral Pink, and Mystic Violet). The note card backgrounds, border stripes, and text details adapt dynamically to give you a authentic digital sticky-note feel.

### 🔍 Live Matching Engine & Tag Filters
Search notes instantly by title, body, or category tag. Narrow down your dashboard view instantly with smooth category filtering pills (🏠 Personal, 💼 Work, 💡 Ideas, 📚 Study, 🔥 Urgent).

### 📊 Real-time Dashboard Analytics
Stay productive with an integrated stats panel tracking your total note count, pinned note priority stack size, and the number of active categories dynamically.

### 💾 Safe LocalStorage Storage & XSS Shield
All notes persist securely in the user's browser, enabling instant offline access. All input titles and text bodies pass through a secure HTML entity sanitizer to protect the client side from security vulnerabilities.

### 📤 JSON Backup Ecosystem
Easily export your entire sticky note collection as a single formatted `.json` backup file or restore your board instantly using the secure file import terminal.

### 🌗 Adaptive Custom Variable Theme Engine
Smoothly shift the application background, typography colors, and card borders between Dark and Light mode using native CSS Custom HSL Properties.

---

## 📂 Project Directory Structure

```directory
SoftGrowTech_NotesApp/
│
├── index.html     # Semantic, SEO-optimized markup and layout structures
├── style.css      # Core HSL styling system, layout grids, and deletion keyframes
├── script.js     # Notes controller, sorting rules, local storage, and file utilities
└── README.md      # Detailed installation guide and developer architecture overview
```

---

## 🛠 Advanced Technologies & Styling Used

- **Semantic HTML5**: Native elements (`<header>`, `<main>`, `<aside>`, `<section>`, `<article>`, `<footer>`) with strict ARIA descriptions and accessibility controls.
- **Modern CSS3 Grids & Flexbox**:
  - Two-Column responsive dashboard layout (`grid-template-columns: 360px 1fr`) that wraps perfectly on tablets and mobiles.
  - Core styling relies completely on HSL CSS custom variable tokens (`--bg-app`, `--bg-card`, `--text-main`, etc.) for seamless transition rendering.
  - High-end glassmorphic modal styling using backdrops blur (`backdrop-filter: blur(8px)`).
  - Smooth animation timelines: Scale-in entry curves, floating empty-states, and custom collapse keyframes (`fadeOutCollapse`) for deletion feedback.
- **Vanilla JavaScript ES6**:
  - Granular `localStorage` serialization.
  - Programmatic DOM building, secure entity escaping, custom event delegating, and dynamic keypress handlers.
  - Native browser `FileReader` API for JSON backup restoring.

---

## ▶ How to Run the App Locally

1. **Clone or Download** the `SoftGrowTech_NotesApp` folder.
2. Locate `index.html` inside the directory.
3. **Double-click** or right-click `index.html` and choose **Open with Web Browser** (Chrome, Edge, Firefox, or Safari).
4. *No compiling or web servers required! The application runs fully locally in your web browser.*

---

## 📌 Submission Information

- **Project**: Project 3 – Notes Taking Website
- **Folder Name**: `SoftGrowTech_NotesApp`
- **GitHub Repository Name**: `SoftGrowTech_NotesApp`
- **Created For**: SoftGrowTech Web Development Internship Task 2
- **Developer State**: Fully finished, tested, responsive, and deployment-ready!
