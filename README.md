# Madan Belbase — Personal Blog

A professional, minimal, and high-performance personal blog and website built with **Astro 5**, **Tailwind CSS 4**, and **MDX**.

A space where I document my learning journey, share technical knowledge, explore ideas, and write about topics related to **Artificial Intelligence, Machine Learning, Software Engineering, and Technology**.

🌐 **Live Website:** [blog.madanbelbase.com.np](https://blog.madanbelbase.com.np)

👨‍💻 **Author:** [Madan Belbase](https://github.com/MadanBelbase)

---

## ✨ Features

- 🚀 **Built with Astro 5** for excellent performance, fast page loads, and optimized static generation.
- 🎨 **Tailwind CSS 4** for a modern, clean, and responsive design.
- 📝 **MDX Support** for writing rich blog posts with Markdown, JSX, and interactive components.
- 📱 **Fully Responsive Design** that provides a consistent reading experience across desktop, tablet, and mobile devices.
- 🔍 **SEO Optimized** with canonical URLs, Open Graph and Twitter cards, JSON-LD structured data (`BlogPosting`, `BreadcrumbList`, `WebSite`, `Person`), sitemap, `robots.txt`, RSS, clean tag URLs, and a custom 404 page.
- 🏷️ **Dynamic Categorization** for organizing blog posts and interests.
- 👁️ **Analytics Counters** for tracking visitors, page views, individual post views, and likes on every page.
- 💬 **Comments Integration** using giscus (GitHub Discussions) for community interaction.
- 🔗 **Social Sharing** with native share, X, LinkedIn, Facebook, WhatsApp, Reddit, email, and copy-link support.
- 📄 **Docs-style Article Typography** with readable line heights, consistent paragraph spacing, structured lists, tables, and figures.
- ⚡ **Lightweight Architecture** with no unnecessary backend infrastructure for core website functionality.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| [Astro 5](https://astro.build/) | Web framework and static site generation |
| [Tailwind CSS 4](https://tailwindcss.com/) | Styling and responsive design |
| [MDX](https://mdxjs.com/) | Blog content and interactive components |
| [TypeScript](https://www.typescriptlang.org/) | Type safety |
| [giscus](https://giscus.app/) | Comments using GitHub Discussions |
| [Abacus](https://abacus.jasoncameron.dev/) | Visitor and engagement counters |

## 📂 Project Structure

The project follows Astro's standard directory structure.

```text
madanbelbase-blog/
├── .github/              # GitHub configuration
├── .vscode/              # Editor configuration
├── public/               # Static assets and public files
├── src/
│   ├── content/          # Blog content and posts
│   ├── components/       # Reusable UI components
│   ├── layouts/          # Page layouts
│   ├── pages/            # Website routes
│   └── lib/              # Configuration and utilities
├── CNAME                 # Custom domain configuration
├── astro.config.mjs      # Astro configuration
├── tailwind.config.mjs   # Tailwind configuration
├── tsconfig.json         # TypeScript configuration
├── package.json          # Dependencies and scripts
└── README.md
```

## 🚀 Getting Started

You can run the project locally to explore the codebase or make your own modifications.

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- npm

### Installation

1. Clone the repository:

```bash
git clone https://github.com/MadanBelbase/madanbelbase-blog.git
```

2. Navigate to the project directory:

```bash
cd madanbelbase-blog
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local development URL displayed in your terminal.

## ⚙️ Site Configuration

The main website settings are managed through:

```text
src/lib/config.ts
```

This file contains the central configuration for:

- Website name and URL.
- Author information and profile details.
- Visitor and engagement counters.
- Comments integration.
- Other site-wide settings.

This makes it easier to maintain and customize the website without modifying multiple components.

### 💬 Enable Comments (giscus)

The website uses [giscus](https://giscus.app/), which integrates GitHub Discussions to provide a lightweight commenting system.

To enable comments:

1. Make the repository public.
2. Enable **Settings → General → Features → Discussions**.
3. Install the [giscus GitHub App](https://github.com/apps/giscus).
4. Visit [giscus.app](https://giscus.app).
5. Enter your repository and select the `Announcements` category.
6. Copy `data-repo-id` and `data-category-id` into the giscus configuration in `src/lib/config.ts`.

Until both IDs are configured, the comment section remains hidden on the live website.

### 👁️ Analytics and Counters

The website uses the free [Abacus API](https://abacus.jasoncameron.dev/) to track:

- Total visitors.
- Page views.
- Individual blog post views.
- Post likes.

No separate backend or sign-up is required.

Additional behavior:
- Counting is skipped on `localhost`.
- Visitors with Do-Not-Track enabled are excluded.
- Counters can be reset by changing `counters.namespace` in the configuration.

### 🔍 SEO Configuration

The website includes built-in SEO support to improve discoverability and social sharing.

Supported features:

- Canonical URLs.
- Open Graph metadata.
- Twitter/X cards.
- JSON-LD structured data.
- XML sitemap.
- `robots.txt`.
- RSS feed.
- Clean tag URLs.
- Custom 404 page.

Individual blog posts can also define additional SEO metadata through frontmatter.

Example:

```yaml
updatedDate: "2026-12-10"
image: "/og/my-post.png"
```

- `updatedDate`: Displays the updated date and sets `dateModified`.
- `image`: Defines a custom social-sharing image (recommended size: 1200 × 630 pixels).

## 📝 Writing Blog Posts

Blog content is written using **Markdown and MDX**, making it easy to create technical articles, tutorials, research notes, and other long-form content.

MDX also allows reusable components and interactive elements to be included directly in articles.

## 🌱 Future Improvements

Some areas that can be explored as the website evolves:

- More interactive technical articles and visual explanations.
- Improved search and content discovery.
- Additional educational resources and learning notes.
- More experiments with interactive web components.

## 📄 License

This repository contains my personal website and blog. Please contact me before reusing its content, branding, or personal materials.

---

<div align="center">

**Built and maintained by [Madan Belbase](https://github.com/MadanBelbase)**

[Website](https://blog.madanbelbase.com.np) · [Portfolio](https://madanbelbase.com.np) · [GitHub](https://github.com/MadanBelbase)

</div>
