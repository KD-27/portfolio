import React from 'react';
import { OPENING_CLIPS } from '../constants';
import type { Route } from '../utils/routes';
import { LoopVideo, PauseClips } from './LoopVideo';
import PageLink from './PageLink';

// Five in one row would be too small to see, so from five on the first clip takes a double-size spot
const HAS_LEAD = OPENING_CLIPS.length > 4;

// Short silent loops of real work, so the first screen shows robots and not only words
const Clips: React.FC<{ onOpen: (route: Route) => void }> = ({ onOpen }) => (
  <div className="mt-10 md:mt-12">
    {/* Phones and tablets swipe through the clips; from lg up they are all in view */}
    <ul className="no-scrollbar -mx-5 flex snap-x scroll-px-5 gap-3 overflow-x-auto px-5 md:-mx-8 md:scroll-px-8 md:px-8 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-x-5 lg:gap-y-4 lg:overflow-visible lg:px-0">
      {OPENING_CLIPS.map((clip, i) => {
        const lead = HAS_LEAD && i === 0;
        return (
          <li key={clip.file} className={`w-[78%] flex-shrink-0 snap-start sm:w-[42%] lg:w-auto ${lead ? 'lg:col-span-2 lg:row-span-2' : ''}`}>
            <PageLink route={clip.route} onOpen={onOpen} className="group flex h-full flex-col">
              <LoopVideo file={clip.file} className={lead ? 'lg:aspect-auto lg:h-0 lg:grow' : ''} />
              <span className="mt-2 block text-[13px] leading-snug text-muted transition-colors group-hover:text-accent">
                {clip.caption}
              </span>
            </PageLink>
          </li>
        );
      })}
    </ul>
    <div className="mt-3">
      <PauseClips />
    </div>
  </div>
);

export default Clips;
