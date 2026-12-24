import type { Route } from './utils/routes';

/** One line in the dated list under the intro; links to a page on this site or elsewhere */
export interface NewsItem {
  date: string;
  headline: string;
  text: string;
  /** Only the lead story, the first item, shows one */
  photo?: { src: string; caption: string };
  route?: Route;
  href?: string;
}

/** A silent loop on the first screen */
export interface OpeningClip {
  route: Route;
  file: string;
  caption: string;
}

/** A featured piece of work on the home page, whichever part of the site its write-up lives in */
export interface SelectedWork {
  route: Route;
  title: string;
  /** What state it is really in */
  status: 'Built' | 'Released' | 'Simulated';
  year?: string;
  description: string;
  /** What I did, or how it was made */
  part: string;
  image: string;
  /** Plays public/home/<clip>.mp4 as a silent loop, with `image` as its still */
  clip?: string;
}

export interface Project {
  id: string;
  /** Used in the page link: #projects/<slug> */
  slug: string;
  /** Its group in the Thought Lab: 'hardware' = Built by hand, 'perspective' = Perspectives */
  category: 'hardware' | 'perspective';
  title: string;
  description: string;
  longDescription?: string;
  tags: string[]; 
  gallery?: string[];
  details: string[];
  /** What I did on a team project, shown above the overview */
  role?: string;
  /** Long-form write-up below the key features, rendered with the Thought Lab content blocks */
  sections?: ContentBlock[];
  link?: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
  /** Projects on this site where these tools were used */
  usedIn?: string[];
  /** Where the skills came from when there's no project on the site to point to */
  context?: string;
  icon: string;
}

export interface ProcessStep {
  title: string;
  description: string;
  year: string;
  image: string;
  /** Description always shown on the home page; the others open with "Show details" */
  highlight?: boolean;
}

export interface ResearchPaper {
  id: string;
  title: string;
  abstract: string;
  /** A real figure or photo from the work, not a picture of the first page */
  image: string;
  link: string;
  publisher: string;
  /** Short venue name shown on the badge, e.g. 'ACRA' */
  venue: string;
  /** Author list in citation order; the entry equal to OWN_NAME is bolded */
  authors: string[];
  /** Author position and exactly what I did, e.g. 'Second author: wrote the paper' */
  contribution: string;
  /** Publication year, 'Accepted', or 'Under Review' */
  date: string;
  /** Skimmable summary; result and limitation are left out where the paper gives none */
  summary: {
    problem: string;
    built: string;
    result?: string;
    limitation?: string;
  };
  /** The one number worth stopping for. Shown on the lead paper, the first in the list */
  highlight?: { value: string; label: string };
  tags: string[];
}

export interface Achievement {
  id: string;
  title: string;
  image: string;
  /** One line under the title, for awards whose name doesn't explain itself */
  description?: string;
  /** Shown before "See all"; the rest appear when the list is expanded */
  featured?: boolean;
}

// =========================================
// 🧪 THOUGHT LAB TYPES
// =========================================

/*
 * CONTENT BLOCK TYPES:
 * 
 * 1. TEXT BLOCK - Regular paragraph
 *    { type: 'text', content: 'Your paragraph here...' }
 * 
 * 2. HEADING BLOCK - Section headers
 *    { type: 'heading', content: 'Section Title', level: 2 }  // level 2 or 3
 * 
 * EQUATION BLOCK - spaces and 
 line breaks are kept, so related equations can share a block
 *    { type: 'equation', content: 'a = b + c
d = e − f' }
 *
 * 3. IMAGE BLOCK - Image with optional caption
 *    { type: 'image', src: '/path/to/image.jpg', caption: 'Description here', alt: 'Alt text' }
 *    { type: 'image', src: '/path/to/small.jpg', narrow: true }  // small or tall figures, centred instead of full width
 * 
 * 4. VIDEO BLOCK - Video with optional caption (YouTube or local file)
 *    { type: 'video', src: 'https://youtube.com/watch?v=xxx', caption: 'Video description' }
 *    { type: 'video', src: '/path/to/video.mp4', caption: 'Local video' }
 *    { type: 'video', src: '/path/to/short.mp4', vertical: true }  // 9:16 portrait clip
 * 
 * 5. QUOTE BLOCK - Blockquote with optional author
 *    { type: 'quote', content: 'Quote text here...', author: 'Person Name' }
 * 
 * 6. LIST BLOCK - Bullet or numbered list
 *    { type: 'list', items: ['Item 1', 'Item 2', 'Item 3'], ordered: false }
 * 
 * 7. DIVIDER BLOCK - Horizontal separator
 *    { type: 'divider' }
 * 
 * 8. CALLOUT BLOCK - Highlighted info box
 *    { type: 'callout', content: 'Important note here', variant: 'info' }  // info, warning, or tip
 *
 * 9. FLOW BLOCK - Flowchart of connected steps, optionally forking into outputs
 *    { type: 'flow', steps: [{ title: 'Fetch', detail: '...', icon: 'Download', phase: 'FIND', tools: ['Lichess API'] }],
 *      outputs: [{ label: 'Video', icon: 'Monitor' }] }
 *
 * 10. TIMELINE BLOCK - Stages on a vertical rail, each with a stat, chips and media
 *    { type: 'timeline', entries: [{ label: 'WEEK 1', title: '...', detail: '...', stat: { value: '2x', label: '...' },
 *      added: ['...'], media: [{ type: 'video', src: '...', vertical: true }] }] }
 *
 * 11. GALLERY BLOCK - Grid of images, e.g. test results or CAD views
 *    { type: 'gallery', images: [{ src: '/path/a.jpg', caption: 'Red' }, { src: '/path/b.jpg' }], caption: '...' }
 *    { type: 'gallery', images: [...], contain: true }  // letterbox diagrams instead of cropping them
 */

export interface FlowStep {
  title: string;
  detail: string;
  /** lucide icon name, see FLOW_ICONS in ThoughtLabArticlePage */
  icon?: string;
  /** steps sharing a phase share a color */
  phase?: string;
  tools?: string[];
  /** a dashed side note, e.g. a fallback path */
  note?: string;
}

export interface TimelineEntry {
  /** short badge, e.g. 'WEEK 1' */
  label: string;
  title: string;
  detail: string;
  /** headline number for this stage */
  stat?: { value: string; label: string };
  /** what was added in this stage, shown as chips */
  added?: string[];
  media?: { type: 'image' | 'video'; src: string; caption?: string; vertical?: boolean }[];
}

export interface FlowOutput {
  label: string;
  detail?: string;
  icon?: string;
}

export type ContentBlock =
  | { type: 'text'; content: string }
  | { type: 'heading'; content: string; level?: 2 | 3 | 4 }
  | { type: 'image'; src: string; caption?: string; alt?: string; narrow?: boolean }
  | { type: 'video'; src: string; caption?: string; vertical?: boolean }
  | { type: 'quote'; content: string; author?: string }
  | { type: 'list'; items: string[]; ordered?: boolean }
  | { type: 'divider' }
  | { type: 'callout'; content: string; variant?: 'info' | 'warning' | 'tip' }
  | { type: 'equation'; content: string }
  | { type: 'flow'; steps: FlowStep[]; outputs?: FlowOutput[]; caption?: string }
  | { type: 'timeline'; entries: TimelineEntry[] }
  | { type: 'gallery'; images: { src: string; caption?: string }[]; caption?: string; contain?: boolean };

export interface ThoughtLabArticle {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  coverImage: string;
  /** A live site for the project, shown as a button on the card and the article page */
  liveLink?: { href: string; label: string };
  introduction: string;
  contentBlocks: ContentBlock[];
  tags: string[];
  status: 'published' | 'draft' | 'coming-soon';
  publishedDate?: string;
  readTime?: string;
  /** 'perspective' = written essays/analysis (default). 'hardware' = physical builds. 'project' = built AI projects/apps. */
  category?: 'perspective' | 'hardware' | 'project';
}

export interface ThoughtLabData {
  pageTitle: string;
  pageSubtitle: string;
  introduction: string;
  ctaTitle: string;
  ctaSubtitle: string;
  articles: ThoughtLabArticle[];
}