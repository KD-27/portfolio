import React from 'react';
import { OPENING_CLIPS } from '../constants';
import type { Route } from '../utils/routes';
import { LoopVideo, PauseClips } from './LoopVideo';
import PageLink from './PageLink';

// Short silent loops of real work, so the first screen shows robots and not only words
const Clips: React.FC<{ onOpen: (route: Route) => void }> = ({ onOpen }) => (
  // From lg up the row runs wider than the text, so five clips fit side by side at a size you can see
  <div className="mt-8 lg:relative lg:left-1/2 lg:w-[min(100vw-4rem,1320px)] lg:-translate-x-1/2">
    {/* Phones and tablets swipe through the clips; from lg up they are all in view */}
    <ul className="no-scrollbar -mx-5 flex snap-x scroll-px-5 gap-3 overflow-x-auto px-5 md:-mx-8 md:scroll-px-8 md:px-8 lg:mx-0 lg:grid lg:auto-cols-fr lg:grid-flow-col lg:gap-4 lg:overflow-visible lg:px-0">
      {OPENING_CLIPS.map((clip) => (
        <li key={clip.file} className="w-[78%] flex-shrink-0 snap-start sm:w-[42%] lg:w-auto">
          <PageLink route={clip.route} onOpen={onOpen} className="group block">
            <LoopVideo file={clip.file} />
            <span className="mt-2 block text-[13px] leading-snug text-muted transition-colors group-hover:text-accent">
              {clip.caption}
            </span>
          </PageLink>
        </li>
      ))}
    </ul>
    <div className="mt-3">
      <PauseClips />
    </div>
  </div>
);

export default Clips;
