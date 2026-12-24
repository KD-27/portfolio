import React, { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { SELECTED_WORK } from '../constants';
import { LAB_COUNT, OTHER_ARTICLES, OTHER_PROJECTS, projectCover } from '../utils/lab';
import type { Route } from '../utils/routes';
import PageLink from './PageLink';
import Section from './Section';
import WorkCard from './WorkCard';

// The row moves at a fixed pace per cover, so adding entries never speeds it up
const SECONDS_PER_COVER = 7;
// On hover it keeps moving at this fraction of its speed
const HOVER_SPEED = 0.3;
// Fewer covers than this would leave a gap in the strip, so a short list repeats
const MIN_COVERS = 6;

const LAB: Route = { page: 'thought-lab', id: null };
const REST = [...OTHER_ARTICLES.map((a) => a.coverImage), ...OTHER_PROJECTS.map(projectCover)].filter((src) => src !== undefined);
const COVERS = Array.from({ length: REST.length ? Math.max(MIN_COVERS, REST.length) : 0 }, (_, i) => REST[i % REST.length]);

// The home page's Thought Lab section: the selected work, then one row of every other entry's
// cover sliding past, which opens the full Thought Lab page.
const ThoughtLab: React.FC<{ onOpen: (route: Route) => void }> = ({ onOpen }) => {
  const rowRef = useRef<HTMLDivElement>(null);

  // Changing playbackRate (not the duration) eases the speed without the row jumping
  const setSpeed = (rate: number) => rowRef.current?.getAnimations().forEach((a) => a.updatePlaybackRate(rate));

  return (
    <Section id="lab" title="Thought Lab" action="Robots, software and experiments I've built">
      <p className="mb-4 text-[15px] font-medium text-ink">Selected work</p>
      <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
        {SELECTED_WORK.map((work) => (
          <li key={work.title}>
            <WorkCard work={work} onOpen={onOpen} />
          </li>
        ))}
      </ul>

      <div className="mt-12" onMouseEnter={() => setSpeed(HOVER_SPEED)} onMouseLeave={() => setSpeed(1)}>
        <PageLink route={LAB} onOpen={onOpen} className="group block">
          <span className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <span className="text-[15px] font-medium text-ink">More from the lab</span>
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors group-hover:text-accent">
              See all {LAB_COUNT} entries
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
            </span>
          </span>
          <div className="mt-4 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <div
              ref={rowRef}
              style={{ animationDuration: `${COVERS.length * SECONDS_PER_COVER}s` }}
              className="flex w-max motion-safe:animate-[marquee_100s_linear_infinite]"
            >
              {/* Two copies back to back, so sliding by half loops seamlessly */}
              {[...COVERS, ...COVERS].map((src, i) => (
                <img key={i} src={src} alt="" loading="lazy" className="mr-3 aspect-[16/10] w-36 flex-shrink-0 rounded-sm object-cover md:w-44" />
              ))}
            </div>
          </div>
        </PageLink>
      </div>
    </Section>
  );
};

export default ThoughtLab;
