import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SELECTED_WORK } from '../constants';
import { LAB_COUNT, OTHER_ENTRIES } from '../utils/lab';
import type { Route } from '../utils/routes';
import PageLink from './PageLink';
import Section from './Section';
import WorkCard from './WorkCard';

// The row moves at a fixed pace per cover, so adding entries never speeds it up
const SECONDS_PER_COVER = 7;

const LAB: Route = { page: 'thought-lab', id: null };

// `copy` is the second run that makes the loop seamless: it can be clicked, but keyboards and
// screen readers skip it
const Covers: React.FC<{ onOpen: (route: Route) => void; copy?: boolean }> = ({ onOpen, copy }) => (
  <ul aria-hidden={copy} className={copy ? 'lab-strip-copy' : 'flex'}>
    {OTHER_ENTRIES.map(({ route, title, cover }) => (
      <li key={title} className="w-40 flex-shrink-0 pr-4 md:w-52">
        <PageLink route={route} onOpen={onOpen} tabIndex={copy ? -1 : undefined} className="group block">
          <img src={cover} alt="" loading="lazy" className="aspect-[16/10] w-full rounded-sm object-cover" />
          <span className="mt-2 block text-sm leading-snug text-ink transition-colors group-hover:text-accent">{title}</span>
        </PageLink>
      </li>
    ))}
  </ul>
);

// The home page's Thought Lab section: the selected work, then a row of every other entry
// sliding past. Each one opens its own write-up, so nobody has to find the full page first.
const ThoughtLab: React.FC<{ onOpen: (route: Route) => void }> = ({ onOpen }) => (
  <Section id="lab" title="Thought Lab" action="Robots, software and experiments I've built">
    <p className="mb-4 text-[15px] font-medium text-ink">Selected work</p>
    <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
      {SELECTED_WORK.map((work) => (
        <li key={work.title}>
          <WorkCard work={work} onOpen={onOpen} />
        </li>
      ))}
    </ul>

    <div className="mt-12 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
      <p className="text-[15px] font-medium text-ink">More from the lab</p>
      <PageLink route={LAB} onOpen={onOpen} className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-accent">
        See all {LAB_COUNT} entries
        <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
      </PageLink>
    </div>
    <div className="lab-strip mt-4">
      <div className="lab-strip-row" style={{ animationDuration: `${OTHER_ENTRIES.length * SECONDS_PER_COVER}s` }}>
        <Covers onOpen={onOpen} />
        <Covers onOpen={onOpen} copy />
      </div>
    </div>
  </Section>
);

export default ThoughtLab;
