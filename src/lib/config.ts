/**
 * Central site configuration.
 * Edit values here – every page, SEO tag, counter and comment box reads from this file.
 */
export const site = {
  name: 'Madan Belbase',
  url: 'https://blog.madanbelbase.com.np',
  tagline: 'Machine Learning, Computer Vision, AI & Software Engineering',
  description:
    'Madan Belbase – personal website and minimalist technical blog covering Machine Learning, AI, Computer Vision, and Software Engineering.',
  locale: 'en_US',
  language: 'en',
  defaultOgImage: '/og-default.png', // 1200x630, lives in /public
  author: {
    name: 'Madan Belbase',
    bio: 'Computer Engineering student writing about Machine Learning, Computer Vision, AI and Software Engineering.',
    url: 'https://madanbelbase.com.np',
    github: 'https://github.com/madanbelbase',
    linkedin: 'https://www.linkedin.com/in/madan-belbase/',
  },
  /** Add your X/Twitter handle (without @) to enable twitter:creator + "via @handle" in shares. */
  twitterHandle: '',
};

/**
 * Visitor / views / likes counters (free service: https://abacus.jasoncameron.dev – no sign-up).
 * Change `namespace` only if you want to start every counter again from zero.
 */
export const counters = {
  enabled: true,
  endpoint: 'https://abacus.jasoncameron.dev',
  namespace: 'madanbelbase-blog',
};

/**
 * Comments powered by giscus (GitHub Discussions) – free, no ads, no database.
 * Setup (2 minutes):
 *   1. Make the GitHub repo public and enable  Settings → General → Features → Discussions.
 *   2. Install the giscus app: https://github.com/apps/giscus
 *   3. Go to https://giscus.app, enter your repo, pick the "Announcements" category,
 *      then copy the generated `data-repo-id` and `data-category-id` below.
 * Until repoId + categoryId are filled in, the comment box is simply hidden on the live site.
 */
export const giscus = {
  repo: 'madanbelbase/Blog-Page', // ← change to your "owner/repo"
  repoId: '',
  category: 'Announcements',
  categoryId: '',
};
