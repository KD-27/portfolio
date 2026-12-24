import { OPENING_CLIPS, PROJECTS, SELECTED_WORK, THOUGHT_LAB_DATA } from '../constants';
import type { Project } from '../types';
import { isVideo } from './media';
import type { Route } from './routes';

// The Thought Lab holds everything: side projects written up as articles, and university projects
export const LAB_ARTICLES = THOUGHT_LAB_DATA.articles.filter((a) => a.status !== 'draft');
export const LAB_COUNT = LAB_ARTICLES.length + PROJECTS.length;

/** First still image, since video frames don't always render as thumbnails */
export const projectCover = (project: Project) => project.gallery?.find((m) => !isVideo(m));

interface LabEntry {
  route: Route;
  title: string;
  cover: string;
}

const isFeatured = ({ page, id }: Route) =>
  [...OPENING_CLIPS, ...SELECTED_WORK].some(({ route }) => route.page === page && route.id === id);

/** Everything the home page doesn't already feature */
export const OTHER_ENTRIES: LabEntry[] = [
  ...LAB_ARTICLES.map((a): LabEntry => ({ route: { page: 'thought-lab-article', id: a.id }, title: a.title, cover: a.coverImage })),
  ...PROJECTS.map((p): LabEntry => ({ route: { page: 'project', id: p.slug }, title: p.title, cover: projectCover(p) ?? '' })),
].filter((entry) => entry.cover && !isFeatured(entry.route));
