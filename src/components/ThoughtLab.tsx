import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SELECTED_WORK } from '../constants';
import { LAB_COUNT, OTHER_ENTRIES } from '../utils/lab';
import type { Route } from '../utils/routes';
import { PauseClips } from './LoopVideo';
import PageLink from './PageLink';
import Section from './Section';
import WorkCard from './WorkCard';

const LAB: Route = { page: 'thought-lab', id: null };

// The home page's Thought Lab section: the selected work, then every other entry in plain sight.
// Each one opens its own write-up, so nobody has to find the full page to see what's there.
const ThoughtLab: React.FC<{ onOpen: (route: Route) => void }> = ({ onOpen }) => (
  <Section id="lab" title="Thought Lab" action={<PauseClips />} wide>
    <h3 className="mb-4 text-[15px] font-medium text-ink">Selected work</h3>
    <ul className="grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
      {SELECTED_WORK.map((work) => (
        <li key={work.title}>
          <WorkCard work={work} onOpen={onOpen} />
        </li>
      ))}
    </ul>

    <h3 className="mt-11 text-[15px] font-medium text-ink">More from the lab</h3>
    {/* Phones swipe through the row; from md up it's the same five-column grid as the opening clips */}
    <ul className="no-scrollbar -mx-5 mt-4 flex gap-4 overflow-x-auto px-5 md:mx-0 md:grid md:grid-cols-5 md:gap-x-3 md:gap-y-6 md:overflow-visible md:px-0">
      {OTHER_ENTRIES.map(({ route, title, cover }) => (
        <li key={title} className="w-36 flex-shrink-0 md:w-auto">
          <PageLink route={route} onOpen={onOpen} className="group block">
            <img src={cover} alt="" loading="lazy" className="aspect-[16/10] w-full rounded-sm bg-wash object-cover outline outline-1 -outline-offset-1 outline-ink/10" />
            <span className="mt-1.5 block text-[13px] leading-snug text-ink transition-colors group-hover:text-accent">{title}</span>
          </PageLink>
        </li>
      ))}
      {/* Two columns wide, which completes the second row */}
      <li className="w-36 flex-shrink-0 md:col-span-2 md:w-auto">
        <PageLink
          route={LAB}
          onOpen={onOpen}
          className="flex aspect-[16/10] w-full items-end md:aspect-[3.3] justify-between gap-2 rounded-sm bg-ink p-3 text-sm font-medium leading-snug text-paper transition-colors hover:bg-accent"
        >
          All {LAB_COUNT}, by how they were made
          <ArrowRight size={16} className="flex-shrink-0" />
        </PageLink>
      </li>
    </ul>
  </Section>
);

export default ThoughtLab;
