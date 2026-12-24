import { PROJECTS, SELECTED_WORK, THOUGHT_LAB_DATA } from '../constants';
import type { Project } from '../types';
import { isVideo } from './media';
import type { Route } from './routes';

// The Thought Lab holds everything: side projects written up as articles, and university projects
export const LAB_ARTICLES = THOUGHT_LAB_DATA.articles.filter((a) => a.status !== 'draft');
export const LAB_COUNT = LAB_ARTICLES.length + PROJECTS.length;

/** First still image, since video frames don't always render as thumbnails */
export const projectCover = (project: Project) => project.gallery?.find((m) => !isVideo(m));

const isSelected = (page: Route['page'], id: string) =>
  SELECTED_WORK.some(({ route }) => route.page === page && route.id === id);

/** Covers of everything the home page doesn't already feature */
export const OTHER_COVERS = [
  ...LAB_ARTICLES.filter((a) => !isSelected('thought-lab-article', a.id)).map((a) => a.coverImage),
  ...PROJECTS.filter((p) => !isSelected('project', p.slug)).map(projectCover),
].filter((src) => src !== undefined);
