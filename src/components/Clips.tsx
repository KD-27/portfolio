import React, { useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { SELECTED_WORK } from '../constants';
import type { Route } from '../utils/routes';
import PageLink from './PageLink';

const CLIPS = SELECTED_WORK.flatMap(({ route, status, clip }) => (clip ? [{ route, status, ...clip }] : []));
const HOME = `${import.meta.env.BASE_URL}home/`;

// Visitors who ask their system for less motion get the stills until they press play
const startPlaying = () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Three short silent loops of real work, so the first screen shows robots and not only words
const Clips: React.FC<{ onOpen: (route: Route) => void }> = ({ onOpen }) => {
  const listRef = useRef<HTMLUListElement>(null);
  const [autoPlay] = useState(startPlaying);
  const [playing, setPlaying] = useState(autoPlay);

  const toggle = () => {
    listRef.current?.querySelectorAll('video').forEach((v) => {
      if (playing) v.pause();
      else v.play().catch(() => {});
    });
    setPlaying(!playing);
  };

  return (
    <div className="mt-10 md:mt-12">
      {/* Phones swipe through the clips; from md up all three sit side by side */}
      <ul
        ref={listRef}
        className="no-scrollbar -mx-5 flex snap-x scroll-px-5 gap-3 overflow-x-auto px-5 md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0"
      >
        {CLIPS.map((clip) => (
          <li key={clip.file} className="w-[78%] flex-shrink-0 snap-start sm:w-[46%] md:w-auto">
            <PageLink route={clip.route} onOpen={onOpen} className="group block">
              <video
                src={`${HOME}${clip.file}.mp4`}
                poster={`${HOME}${clip.file}.webp`}
                autoPlay={autoPlay}
                muted
                loop
                playsInline
                preload="metadata"
                aria-hidden="true"
                tabIndex={-1}
                className="aspect-[16/10] w-full rounded-sm bg-wash object-cover"
              />
              <span className="mt-2 block text-[13px] leading-snug text-muted transition-colors group-hover:text-accent">
                {clip.caption}
              </span>
            </PageLink>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={toggle}
        className="mt-3 inline-flex items-center gap-1.5 text-xs text-faint transition-colors hover:text-ink"
      >
        {playing ? <Pause size={12} /> : <Play size={12} />}
        {playing ? 'Pause clips' : 'Play clips'}
      </button>
    </div>
  );
};

export default Clips;
