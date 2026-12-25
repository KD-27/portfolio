import React from 'react';
import { HERO_DATA, PHOTO, RECORD, SOCIAL_LINKS } from '../constants';
import { CONTAINER } from '../utils/layout';
import type { Route } from '../utils/routes';
import Clips from './Clips';
import EmailLink from './EmailLink';

const LINK = 'font-medium text-ink underline decoration-rule decoration-1 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent';

const PROFILES = [
  { label: 'GitHub', href: SOCIAL_LINKS.github },
  { label: 'LinkedIn', href: SOCIAL_LINKS.linkedin },
];

// The first screen answers "who is this?": name, what I do, my record, where I'm heading, and the robots moving
const Intro: React.FC<{ onOpen: (route: Route) => void }> = ({ onOpen }) => (
  <section id="about" className={`${CONTAINER} pt-8 pb-10 md:pt-9 md:pb-12`}>
    <div className="md:grid md:grid-cols-[1fr_210px] md:gap-10 lg:grid-cols-[1fr_290px] lg:gap-12">
      <div>
        <div className="flex items-center gap-4 md:block">
          <img
            src={PHOTO}
            alt=""
            className="h-[76px] w-[76px] flex-shrink-0 rounded-full object-cover ring-1 ring-rule md:hidden"
          />
          <div className="min-w-0">
            <h1 className="font-serif text-[2.1rem] leading-[1.05] tracking-tight text-ink sm:text-[2.75rem] md:text-[3.5rem]">
              {HERO_DATA.name}
            </h1>
            <p className="mt-1.5 text-[13px] leading-snug text-muted md:mt-3 md:text-[15px]">
              {HERO_DATA.role}, {HERO_DATA.affiliation}
            </p>
          </div>
        </div>

        <p className="mt-4 font-serif text-[1.35rem] leading-snug text-ink md:text-2xl">{HERO_DATA.tagline}</p>

        {/* One swipe of the marker across the whole record (one per line where it wraps) */}
        <p className="mt-3 font-serif text-2xl leading-8 text-ink">
          <span className="marker !px-3 !py-0.5">
            {RECORD.map(({ value, label }, i) => (
              <React.Fragment key={label}>
                {i > 0 && <span className="mx-2.5 font-sans text-sm" aria-hidden="true">·</span>}{' '}
                <span className="whitespace-nowrap font-medium">
                  {value} <span className="font-sans text-sm">{label}</span>
                </span>
              </React.Fragment>
            ))}
          </span>
        </p>

        <div className="mt-3 max-w-2xl space-y-2 text-[15px] leading-relaxed text-muted md:text-base">
          <p>{HERO_DATA.about}</p>
          <p>
            {HERO_DATA.focus} <strong className="marker font-medium text-ink">{HERO_DATA.seeking}</strong>
          </p>
        </div>

        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2.5 text-sm">
          <a href={SOCIAL_LINKS.resume} download className={LINK}>CV</a>
          {PROFILES.map((link) => (
            <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className={LINK}>
              {link.label}
            </a>
          ))}
          <EmailLink className={LINK}>Email</EmailLink>
        </div>
      </div>

      {/* From lg up the photo is exactly as tall as the text beside it, so neither leaves a gap */}
      <div className="relative mt-2 hidden md:block">
        <img
          src={PHOTO}
          alt={`Portrait of ${HERO_DATA.name}`}
          className="aspect-[4/5] w-full rounded-sm object-cover lg:absolute lg:inset-0 lg:aspect-auto lg:h-full"
        />
      </div>
    </div>

    <Clips onOpen={onOpen} />
  </section>
);

export default Intro;
