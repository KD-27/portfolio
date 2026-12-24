import React, { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { OWN_NAME, RESEARCH_PAPERS } from '../constants';
import type { ResearchPaper } from '../types';
import Section from './Section';

const isUnderReview = (date: string) => date.toLowerCase() === 'under review';
const isAccepted = (date: string) => date.toLowerCase() === 'accepted';

const SUMMARY_ROWS = [
  ['problem', 'Problem'],
  ['built', 'Built'],
  ['result', 'Result'],
  ['limitation', 'Limitation'],
] as const;

const Authors: React.FC<{ authors: string[] }> = ({ authors }) => (
  <p className="mt-1.5 text-sm text-muted">
    {authors.map((name, i) => (
      <React.Fragment key={name}>
        {i > 0 && (name === 'et al.' ? ' ' : ', ')}
        {name === OWN_NAME ? <strong className="font-semibold text-ink">{name}</strong> : name}
      </React.Fragment>
    ))}
  </p>
);

// One reference per paper, as in a CV; the summary and abstract open on request
const PaperRow: React.FC<{ paper: ResearchPaper }> = ({ paper }) => {
  const [open, setOpen] = useState(false);
  const pending = isUnderReview(paper.date);
  const hasLink = paper.link && paper.link !== '#';
  const detailsId = `paper-${paper.id}`;

  return (
    <li className="py-6 first:pt-0 last:pb-0">
      <div className="flex items-start gap-4 sm:gap-6">
        <img
          src={paper.image}
          alt=""
          loading="lazy"
          className="mt-1 aspect-[3/4] w-14 flex-shrink-0 rounded-sm border border-rule bg-white object-cover object-top sm:aspect-[4/3] sm:w-32"
        />
        <div className="min-w-0">
          <h3 className="font-serif text-lg leading-snug text-ink">
            {hasLink ? (
              <a href={paper.link} target="_blank" rel="noreferrer" className="transition-colors hover:text-accent">
                {paper.title}
              </a>
            ) : (
              paper.title
            )}
          </h3>
          <Authors authors={paper.authors} />
          <p className="mt-1 text-sm text-muted">
            <span className="italic">{paper.publisher}</span>,{' '}
            <span className={`font-medium ${pending ? 'text-warn' : 'text-ok'}`}>
              {pending ? 'under review' : isAccepted(paper.date) ? 'accepted' : paper.date}
            </span>
          </p>
          <p className="mt-1.5 text-sm text-ink">{paper.contribution}</p>
          <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-medium">
            {hasLink && (
              <a
                href={paper.link}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-0.5 text-accent underline-offset-4 hover:underline"
              >
                Paper <ArrowUpRight size={14} />
              </a>
            )}
            <button
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls={detailsId}
              className="inline-flex items-center gap-1 text-muted transition-colors hover:text-ink"
            >
              Summary and abstract
              <ChevronDown size={14} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Hidden rather than left out, so the text is still in the page for search engines */}
      <div id={detailsId} hidden={!open} className="mt-5 border-l-2 border-accent/40 pl-4 sm:ml-[9.5rem]">
        <dl className="grid grid-cols-[5.5rem_1fr] gap-x-3 gap-y-1.5 text-sm">
          {SUMMARY_ROWS.map(([key, label]) =>
            paper.summary[key] ? (
              <React.Fragment key={key}>
                <dt className="font-mono text-[11px] uppercase leading-5 tracking-wider text-faint">{label}</dt>
                <dd className="leading-5 text-ink">{paper.summary[key]}</dd>
              </React.Fragment>
            ) : null
          )}
        </dl>
        <p className="mt-4 text-[15px] leading-relaxed text-muted">{paper.abstract}</p>
      </div>
    </li>
  );
};

const underReview = RESEARCH_PAPERS.filter((p) => isUnderReview(p.date)).length;
const accepted = RESEARCH_PAPERS.filter((p) => isAccepted(p.date)).length;
const COUNTS = ([
  [RESEARCH_PAPERS.length - underReview - accepted, 'published'],
  [accepted, 'accepted'],
  [underReview, 'under review'],
] as const)
  .filter(([n]) => n > 0)
  .map(([n, label]) => `${n} ${label}`)
  .join(', ');

const Research: React.FC = () => (
  <Section id="research" title="Publications" action={COUNTS}>
    <ol className="divide-y divide-rule">
      {RESEARCH_PAPERS.map((paper) => (
        <PaperRow key={paper.id} paper={paper} />
      ))}
    </ol>
  </Section>
);

export default Research;
