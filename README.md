# Madan Belbase -Blog

A professional, minimal, and high-performance personal portfolio and blog built with **Astro 5** and **Tailwind CSS 4**.

[Live Demo](https:/blog./madanbelbase.com.np)

## ✨ Features

- 🚀 **Built with Astro 5** for ultimate speed and performance.
- 🎨 **Tailwind CSS 4** for a modern, sleek, and responsive design.
- 📝 **MDX Support** for advanced blog content with interactive components.
- 📱 **Fully Responsive** layout that looks great on any device.
- 🔍 **SEO Optimized**: canonical URLs, Open Graph + Twitter cards, JSON-LD (`BlogPosting`, `BreadcrumbList`, `WebSite`, `Person`), sitemap, `robots.txt`, RSS, clean tag URLs, 404 page.
- 🏷️ **Dynamic Categorization** for blog posts and interests.
- 👁️ **Visitor, page-view, post-view and like counters** on every page (free, no backend).
- 💬 **Comments** via giscus (GitHub Discussions) and a **share bar** (native share, X, LinkedIn, Facebook, WhatsApp, Reddit, email, copy link).
- 📄 **Docs-style article typography**: steady line height, one paragraph gap, tight lists, tables, figures.

## ⚙️ Site settings

Everything is configured in `src/lib/config.ts`: site name/URL, author, counters, comments.

### Turn on comments (2 minutes)
1. Make the repo public and enable **Settings → General → Features → Discussions**.
2. Install the giscus app: https://github.com/apps/giscus
3. Open https://giscus.app, enter your repo, pick the *Announcements* category, then copy `data-repo-id` and `data-category-id` into `giscus` in `src/lib/config.ts`.

Until those two IDs are filled in, the comment box is hidden on the live site.

### Counters
Counts are stored by the free [Abacus](https://abacus.jasoncameron.dev) API (no sign-up). Counting is skipped on `localhost` and for visitors with Do-Not-Track. To restart from zero, change `counters.namespace`.

### Per-post SEO (optional front-matter)
```yaml
updatedDate: "2026-12-10"      # shows "Updated …" + dateModified
image: "/og/my-post.png"       # custom share image (file in /public, 1200x630)
```

## 🛠️ Tech Stack

- **Framework:** [Astro](https://astro.build/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Content:** [MDX](https://mdxjs.com/)
- **Type Safety:** [TypeScript](https://www.typescriptlang.org/)

## 🚀 Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed.

### Installation

1. Clone the repository:
   ```sh
   git clone https://github.com/madanbelbase/MySpace.git
   ```
2. Install dependencies:
   ```sh
   npm install
   ```

### Development

Start the local development server:
```sh
npm run dev
```
The site will be available at `http://localhost:4321`.

### Build

Build the production-ready site:
```sh
npm run build
```

## 📂 Project Structure

```text
/
├── public/          # Static assets (images, robots.txt, etc.)
├── src/
│   ├── assets/      # Local images and icons
│   ├── components/  # Reusable UI components
│   ├── content/     # Blog posts and content collections
│   ├── layouts/     # Page templates
│   └── pages/       # Route files (.astro, .md, .mdx)
├── astro.config.mjs # Astro configuration
└── package.json     # Project dependencies and scripts
```

## 📄 License

This project is licensed under the MIT License.

---
Built with ❤️ by [Madan Belbase](https://github.com/madanbelbase)
