import { HERO_DATA, PROJECTS, THOUGHT_LAB_DATA } from '../constants';

/*
 * Every page has a real URL under the Vite base, so search engines can list each one:
 *   /                      home
 *   /thought-lab/          Thought Lab index
 *   /thought-lab/<id>/     one article
 *   /projects/<slug>/      one project
 *   /honours/              all honours
 * The build (scripts/prerender.ts) writes an index.html for each, with that page's title and
 * description, so links work on GitHub Pages and previews show the right page.
 */

export type PageView = 'home' | 'thought-lab' | 'thought-lab-article' | 'honours' | 'project';

export interface Route {
  page: PageView;
  /** Article id or project slug */
  id: string | null;
}

const BASE = import.meta.env.BASE_URL;

export const pathFor = ({ page, id }: Route): string => {
  switch (page) {
    case 'thought-lab':
      return `${BASE}thought-lab/`;
    case 'thought-lab-article':
      return `${BASE}thought-lab/${encodeURIComponent(id ?? '')}/`;
    case 'project':
      return `${BASE}projects/${encodeURIComponent(id ?? '')}/`;
    case 'honours':
      return `${BASE}honours/`;
    default:
      return BASE;
  }
};

/** Articles whose link changed: old id -> new id. The build also writes a page at each old link. */
export const RENAMED_ARTICLES: Record<string, string> = { omi: 'games' };

/** Reads 'thought-lab/games', 'projects/elissa', 'honours' etc. (from a path or an old #link) */
const parseParts = (raw: string): Route => {
  const [section, rawId] = raw.replace(/^[#/]+/, '').split('/').filter(Boolean);
  const id = rawId ? decodeURIComponent(rawId) : null;
  if (section === 'honours') return { page: 'honours', id: null };
  if (section === 'projects' && id) return { page: 'project', id };
  if (section === 'thought-lab') return id ? { page: 'thought-lab-article', id: RENAMED_ARTICLES[id] ?? id } : { page: 'thought-lab', id: null };
  return { page: 'home', id: null };
};

export const currentRoute = (): Route => {
  const { pathname, hash } = window.location;
  // Links shared before the move used '#thought-lab/<id>'; send them to the real page
  const legacy = parseParts(hash);
  if (legacy.page !== 'home') {
    window.history.replaceState(null, '', pathFor(legacy));
    return legacy;
  }
  const path = pathname.startsWith(BASE) ? pathname.slice(BASE.length) : pathname;
  const route = parseParts(path);
  // An old article link still opens the article; show its new address
  const oldId = path.match(/^thought-lab\/([^/]+)/)?.[1];
  if (oldId && RENAMED_ARTICLES[oldId]) window.history.replaceState(null, '', pathFor(route));
  return route;
};

export interface PageMeta {
  title: string;
  description: string;
  /** Absolute or base-relative image for link previews; undefined keeps the site card */
  image?: string;
  imageAlt?: string;
}


export const metaFor = ({ page, id }: Route): PageMeta | null => {
  switch (page) {
    case 'thought-lab':
      return {
        title: `Thought Lab | ${HERO_DATA.name}`,
        description: "Robots and research projects, software I've released, hardware I've built by hand, and things I've built with AI, each written up with what worked and what didn't.",
      };
    case 'thought-lab-article': {
      const article = THOUGHT_LAB_DATA.articles.find((a) => a.id === id && a.status !== 'draft');
      if (!article) return null;
      return {
        title: `${article.title}: ${article.subtitle} | ${HERO_DATA.name}`,
        description: article.introduction.length > 200 ? `${article.introduction.slice(0, 197).trimEnd()}…` : article.introduction,
        image: article.coverImage,
        imageAlt: article.title,
      };
    }
    case 'project': {
      const project = PROJECTS.find((p) => p.slug === id);
      if (!project) return null;
      return {
        title: `${project.title} | ${HERO_DATA.name}`,
        description: project.description,
        image: project.gallery?.find((src) => /\.(webp|png|jpe?g)$/i.test(src)),
        imageAlt: project.title,
      };
    }
    case 'honours':
      return { title: `Honours and awards | ${HERO_DATA.name}`, description: `Awards and recognition for ${HERO_DATA.name}.` };
    default:
      // The home page keeps the title and tags written in index.html
      return { title: HERO_DATA.name, description: '' };
  }
};

/** Every page the build writes out, in sitemap order */
export const allRoutes = (): Route[] => [
  { page: 'home', id: null },
  ...PROJECTS.map((p): Route => ({ page: 'project', id: p.slug })),
  { page: 'thought-lab', id: null },
  ...THOUGHT_LAB_DATA.articles.filter((a) => a.status !== 'draft').map((a): Route => ({ page: 'thought-lab-article', id: a.id })),
  { page: 'honours', id: null },
];
