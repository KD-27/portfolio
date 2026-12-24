import React from 'react';
import type { SelectedWork } from '../types';
import type { Route } from '../utils/routes';
import PageLink from './PageLink';

// One piece of selected work, on the home page and at the top of the Thought Lab
const WorkCard: React.FC<{ work: SelectedWork; onOpen: (route: Route) => void }> = ({ work, onOpen }) => (
  <PageLink route={work.route} onOpen={onOpen} className="group block">
    <div className="overflow-hidden rounded-sm border border-rule bg-wash">
      <img
        src={work.image}
        alt=""
        loading="lazy"
        className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
      />
    </div>
    <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-faint">
      <span className={work.status === 'Simulated' ? 'text-warn' : 'text-ok'}>{work.status}</span> · {work.year}
    </p>
    <h3 className="mt-1 font-serif text-xl leading-snug text-ink transition-colors group-hover:text-accent">{work.title}</h3>
    <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{work.description}</p>
    <p className="mt-1.5 text-sm text-ink">{work.part}</p>
  </PageLink>
);

export default WorkCard;
