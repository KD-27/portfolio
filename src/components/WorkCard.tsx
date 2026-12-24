import React from 'react';
import type { SelectedWork } from '../types';
import type { Route } from '../utils/routes';
import { LoopVideo } from './LoopVideo';
import PageLink from './PageLink';

// One piece of selected work in the home page's Thought Lab section
const WorkCard: React.FC<{ work: SelectedWork; onOpen: (route: Route) => void }> = ({ work, onOpen }) => (
  <PageLink route={work.route} onOpen={onOpen} className="group block">
    {work.clip ? (
      <LoopVideo file={work.clip} />
    ) : (
      <img src={work.image} alt="" loading="lazy" className="aspect-[16/10] w-full rounded-sm bg-wash object-cover outline outline-1 -outline-offset-1 outline-ink/10" />
    )}
    <h4 className="mt-3 font-serif text-xl leading-snug text-ink transition-colors group-hover:text-accent">{work.title}</h4>
    <p className="mt-1 text-sm leading-relaxed text-muted">{work.description}</p>
    <p className="mt-1.5 text-sm text-ink">
      <span className={work.status === 'Simulated' ? 'text-warn' : 'text-ok'}>{[work.status, work.year].filter(Boolean).join(', ')}.</span>{' '}
      {work.part}
    </p>
  </PageLink>
);

export default WorkCard;
