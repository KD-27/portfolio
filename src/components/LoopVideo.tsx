import React, { useEffect, useRef } from 'react';
import { Pause, Play } from 'lucide-react';
import { toggleClips, useClipsPlaying } from '../utils/clips';

const HOME = `${import.meta.env.BASE_URL}home/`;

// A short silent loop from public/home. It only loads and plays while it is on screen.
export const LoopVideo: React.FC<{ file: string; className?: string }> = ({ file, className = '' }) => {
  const ref = useRef<HTMLVideoElement>(null);
  const playing = useClipsPlaying();

  useEffect(() => {
    const video = ref.current;
    if (!video || !playing) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [playing]);

  return (
    <video
      ref={ref}
      src={`${HOME}${file}.mp4`}
      poster={`${HOME}${file}.webp`}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
      className={`aspect-[16/10] w-full rounded-sm bg-wash object-cover outline outline-1 -outline-offset-1 outline-ink/10 ${className}`}
    />
  );
};

export const PauseClips: React.FC = () => {
  const playing = useClipsPlaying();
  return (
    <button type="button" onClick={toggleClips} className="inline-flex items-center gap-1.5 text-xs text-faint transition-colors hover:text-ink">
      {playing ? <Pause size={12} /> : <Play size={12} />}
      {playing ? 'Pause clips' : 'Play clips'}
    </button>
  );
};
