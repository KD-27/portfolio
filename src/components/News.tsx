import React from 'react';
import { NEWS } from '../constants';
import type { NewsItem } from '../types';
import { CONTAINER } from '../utils/layout';
import type { Route } from '../utils/routes';
import PageLink from './PageLink';

type OnOpen = (route: Route) => void;

const [LEAD, ...BRIEFS] = NEWS;

const Story: React.FC<{ item: NewsItem; onOpen: OnOpen; className: string; children: React.ReactNode }> = ({ item, onOpen, className, children }) => {
  if (item.route) return <PageLink route={item.route} onOpen={onOpen} className={`group ${className}`}>{children}</PageLink>;
  if (item.href) return <a href={item.href} target="_blank" rel="noreferrer" className={`group ${className}`}>{children}</a>;
  return <div className={className}>{children}</div>;
};

const Dateline: React.FC<{ item: NewsItem }> = ({ item }) => (
  <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-muted">{item.date}</span>
);

// Set like the front page of a newspaper: a masthead between rules, one lead story with a
// photo, and a column of briefs
const News: React.FC<{ onOpen: OnOpen }> = ({ onOpen }) => (
  <section id="news" className="border-t border-rule bg-bar">
    <div className={`${CONTAINER} py-8 md:py-10`}>
      <div className="flex items-center gap-4 border-b-[3px] border-double border-ink pb-3 sm:gap-6">
        <span aria-hidden="true" className="h-px flex-1 bg-ink" />
        <h2 className="font-serif text-4xl font-semibold leading-none tracking-tight text-ink sm:text-5xl">The Lab News</h2>
        <span aria-hidden="true" className="h-px flex-1 bg-ink" />
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-[2fr_1fr] lg:gap-0">
        <Story item={LEAD} onOpen={onOpen} className="grid content-start gap-5 sm:grid-cols-[1.25fr_1fr] sm:gap-7 lg:pr-8">
          {LEAD.photo && (
            <figure>
              <img
                src={LEAD.photo.src}
                alt=""
                className="aspect-[3/2] w-full object-cover grayscale contrast-[1.15] transition duration-500 group-hover:grayscale-0"
              />
              <figcaption className="mt-1.5 font-serif text-sm italic text-muted">{LEAD.photo.caption}</figcaption>
            </figure>
          )}
          <div>
            <Dateline item={LEAD} />
            <h3 className="mt-1.5 font-serif text-[32px] font-semibold leading-[1.05] tracking-tight text-ink transition-colors group-hover:text-accent">
              {LEAD.headline}
            </h3>
            <p className="mt-3 font-serif text-[17px] leading-snug text-ink">{LEAD.text}</p>
          </div>
        </Story>

        <ul className="divide-y divide-ink/20 border-t border-ink/20 pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          {BRIEFS.map((item) => (
            <li key={item.headline} className="py-3.5 first:pt-0 last:pb-0">
              <Story item={item} onOpen={onOpen} className="block">
                <Dateline item={item} />
                <h3 className="mt-0.5 font-serif text-lg font-semibold leading-tight text-ink transition-colors group-hover:text-accent">{item.headline}</h3>
                <p className="mt-1 font-serif text-[15px] leading-snug text-muted">{item.text}</p>
              </Story>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default News;
