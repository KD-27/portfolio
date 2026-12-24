import React from 'react';
import { OPENING_CLIPS } from '../constants';
import type { Route } from '../utils/routes';
import { LoopVideo, PauseClips } from './LoopVideo';
import PageLink from './PageLink';

// Three short silent loops of real work, so the first screen shows robots and not only words
const Clips: React.FC<{ onOpen: (route: Route) => void }> = ({ onOpen }) => (
  <div className="mt-10 md:mt-12">
    {/* Phones swipe through the clips; from md up all three sit side by side */}
    <ul className="no-scrollbar -mx-5 flex snap-x scroll-px-5 gap-3 overflow-x-auto px-5 md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0">
      {OPENING_CLIPS.map((clip) => (
        <li key={clip.file} className="w-[78%] flex-shrink-0 snap-start sm:w-[46%] md:w-auto">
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
