import React from 'react';
import { NEWS } from '../constants';
import type { NewsItem } from '../types';
import { CONTAINER } from '../utils/layout';
import type { Route } from '../utils/routes';
import PageLink from './PageLink';

type OnOpen = (route: Route) => void;

const [LEAD, ...BRIEFS] = NEWS;

const Story: React.FC<{ item: NewsItem; onOpen: OnOpen; children: React.ReactNode }> = ({ item, onOpen, children }) => {
  if (item.route) return <PageLink route={item.route} onOpen={onOpen} className="group block">{children}</PageLink>;
  if (item.href) return <a href={item.href} target="_blank" rel="noreferrer" className="group block">{children}</a>;
  return <div>{children}</div>;
};

// Set like a small newspaper: a nameplate over one heavy rule, a lead story with a photo, and a
// column of shorter ones. The words are plain first person, the way you'd tell a colleague.
const News: React.FC<{ onOpen: OnOpen }> = ({ onOpen }) => (
  <section id="news" className="border-t border-rule">
    <div className={`${CONTAINER} py-10 md:py-12`}>
      <div className="flex items-baseline justify-between gap-6 border-b-4 border-ink pb-2">
        <h2 className="whitespace-nowrap font-serif text-[32px] font-semibold leading-none tracking-tight text-ink sm:text-4xl">The Lab News</h2>
        <p className="whitespace-nowrap font-serif text-[15px] text-muted">{LEAD.date}</p>
      </div>

      <div className="mt-5 grid gap-8 lg:grid-cols-[1.9fr_1fr] lg:gap-0">
        <div className="lg:pr-7">
          <Story item={LEAD} onOpen={onOpen}>
            {LEAD.photo && (
              <figure>
                <img src={LEAD.photo.src} alt="" className="w-full" />
                <figcaption className="mt-1 font-serif text-[13px] text-muted">{LEAD.photo.caption}</figcaption>
              </figure>
            )}
            <div className="mt-3 grid gap-x-7 gap-y-2 sm:grid-cols-2">
              <h3 className="font-serif text-[30px] font-semibold leading-[1.05] tracking-tight text-ink transition-colors group-hover:text-accent">
                {LEAD.headline}
              </h3>
              <p className="font-serif text-base leading-snug text-ink">{LEAD.text}</p>
            </div>
          </Story>
        </div>

        <ul className="border-t border-ink pt-4 lg:border-l lg:border-t-0 lg:border-ink/25 lg:pl-7 lg:pt-0">
          {BRIEFS.map((item) => (
            <li key={item.headline} className="border-b border-ink/25 py-4 first:pt-0 last:border-b-0 last:pb-0">
              <Story item={item} onOpen={onOpen}>
                <h3 className="font-serif text-xl font-semibold leading-tight text-ink transition-colors group-hover:text-accent">{item.headline}</h3>
                <p className="mt-1 font-serif text-base leading-snug text-muted">
                  {item.text} <span className="whitespace-nowrap italic">{item.date}</span>
                </p>
              </Story>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default News;
