import React, { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { THOUGHT_LAB_DATA } from '../constants';
import type { Route } from '../utils/routes';
import PageLink from './PageLink';
import Section from './Section';

// The row moves at a fixed pace per cover, so adding entries never speeds it up
const SECONDS_PER_COVER = 7;
// On hover it keeps moving at this fraction of its speed
const HOVER_SPEED = 0.3;
// Fewer covers than this would leave a gap in the strip, so a short list repeats
const MIN_COVERS = 6;

const LAB: Route = { page: 'thought-lab', id: null };
const PUBLISHED = THOUGHT_LAB_DATA.articles.filter((a) => a.status === 'published');
const COVERS = Array.from(
  { length: PUBLISHED.length ? Math.max(MIN_COVERS, PUBLISHED.length) : 0 },
  (_, i) => PUBLISHED[i % PUBLISHED.length].coverImage,
);

// The home page's Thought Lab section: one row of every entry's cover sliding past.
// The whole strip opens the Thought Lab page.
const Writing: React.FC<{ onOpen: (route: Route) => void }> = ({ onOpen }) => {
  const rowRef = useRef<HTMLDivElement>(null);

  if (!PUBLISHED.length) return null;

  // Changing playbackRate (not the duration) eases the speed without the row jumping
  const setSpeed = (rate: number) => rowRef.current?.getAnimations().forEach((a) => a.updatePlaybackRate(rate));

  return (
    <Section id="writing" title="Thought Lab" action="Side projects">
      <p className="text-[15px] leading-relaxed text-muted">
        Ideas, builds and experiments, written up as I go.
      </p>
      <div onMouseEnter={() => setSpeed(HOVER_SPEED)} onMouseLeave={() => setSpeed(1)}>
        <PageLink route={LAB} onOpen={onOpen} className="group block">
          <div className="mt-5 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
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
          <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors group-hover:text-accent">
            Explore all {PUBLISHED.length} entries
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
          </span>
        </PageLink>
      </div>
    </Section>
  );
};

export default Writing;
