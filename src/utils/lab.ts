import { PROJECTS, SELECTED_WORK, THOUGHT_LAB_DATA } from '../constants';
import type { Project } from '../types';
import { isVideo } from './media';
import type { Route } from './routes';

// The Thought Lab holds everything: selected work, university projects and side projects.
// Selected work is shown first, so it is left out of the other groups.
const isSelected = (page: Route['page'], id: string) =>
  SELECTED_WORK.some(({ route }) => route.page === page && route.id === id);

const ENTRIES = THOUGHT_LAB_DATA.articles.filter((a) => a.status !== 'draft');

export const OTHER_ARTICLES = ENTRIES.filter((a) => !isSelected('thought-lab-article', a.id));
export const OTHER_PROJECTS = PROJECTS.filter((p) => !isSelected('project', p.slug));
export const LAB_COUNT = SELECTED_WORK.length + OTHER_ARTICLES.length + OTHER_PROJECTS.length;

/** First still image, since video frames don't always render as thumbnails */
export const projectCover = (project: Project) => project.gallery?.find((m) => !isVideo(m));
