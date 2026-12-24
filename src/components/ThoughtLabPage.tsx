import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SELECTED_WORK, THOUGHT_LAB_DATA } from '../constants';
import type { Project, ThoughtLabArticle } from '../types';
import { LAB_COUNT, OTHER_ARTICLES, OTHER_PROJECTS, projectCover } from '../utils/lab';
import { CONTAINER } from '../utils/layout';
import type { Route } from '../utils/routes';
import BackLink from './BackLink';
import Contact from './Contact';
import PageLink from './PageLink';
import WorkCard from './WorkCard';

interface ThoughtLabPageProps {
  onOpen: (route: Route) => void;
  onBack: () => void;
}

const ArticleCard: React.FC<{ article: ThoughtLabArticle; onClick: () => void }> = ({ article, onClick }) => {
  const isComingSoon = article.status === 'coming-soon';

  const body = (
    <>
      <div className="relative overflow-hidden rounded-sm bg-wash">
        <img
          src={article.coverImage}
          alt=""
          loading="lazy"
          className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
        {isComingSoon && (
          <span className="absolute left-3 top-3 rounded-full bg-paper px-2.5 py-1 text-xs font-medium text-ink">
            Coming soon
          </span>
        )}
      </div>
      <p className="mt-4 text-sm text-faint">
        {[article.publishedDate, article.readTime].filter(Boolean).join(' · ')}
      </p>
      <h3 className="mt-1.5 font-serif text-2xl leading-snug tracking-tight text-ink group-hover:text-accent transition-colors">
        {article.title}
      </h3>
      <p className="mt-2 text-[15px] leading-relaxed text-muted">{article.subtitle}</p>
    </>
  );

  const read = (
    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-ink">
      Read
      <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
    </span>
  );

  // A card with a live site carries two actions, so the link can't sit inside the card's button
  if (article.liveLink) {
    return (
      <div className="text-left">
        <button onClick={onClick} className="group block w-full text-left" aria-label={`Read ${article.title}`}>
          {body}
        </button>
        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
          <button onClick={onClick} className="group" aria-label={`Read ${article.title}`}>{read}</button>
          <a
            href={article.liveLink.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
          >
            {article.liveLink.label}
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    );
  }

  return (
    <button onClick={onClick} className="group text-left" aria-label={`Read ${article.title}`}>
      {body}
      <span className="mt-3 flex">{read}</span>
    </button>
  );
};

const ProjectCard: React.FC<{ project: Project; onOpen: (route: Route) => void }> = ({ project, onOpen }) => (
  <PageLink route={{ page: 'project', id: project.slug }} onOpen={onOpen} className="group block">
    <div className="overflow-hidden rounded-sm bg-wash">
      <img
        src={projectCover(project)}
        alt=""
        loading="lazy"
        className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
      />
    </div>
    <h3 className="mt-4 font-serif text-2xl leading-snug tracking-tight text-ink transition-colors group-hover:text-accent">
      {project.title}
    </h3>
    <p className="mt-2 text-[15px] leading-relaxed text-muted">{project.description}</p>
    <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-ink">
      Read
      <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
    </span>
  </PageLink>
);

const ThoughtLabPage: React.FC<ThoughtLabPageProps> = ({ onOpen, onBack }) => {
  const articleGroup = (id: string, title: string, blurb: string, match: (a: ThoughtLabArticle) => boolean) => {
    const articles = OTHER_ARTICLES.filter(match);
    return {
      id,
      title,
      blurb,
      cards: articles.map((article) => (
        <ArticleCard key={article.id} article={article} onClick={() => onOpen({ page: 'thought-lab-article', id: article.id })} />
      )),
    };
  };

  const groups = [
    {
      id: 'selected',
      title: 'Selected work',
      blurb: 'Where to start',
      cards: SELECTED_WORK.map((work) => <WorkCard key={work.title} work={work} onOpen={onOpen} />),
    },
    {
      id: 'university',
      title: 'University projects',
      blurb: 'Coursework, competitions and early research',
      cards: OTHER_PROJECTS.map((project) => <ProjectCard key={project.id} project={project} onOpen={onOpen} />),
    },
    articleGroup('software', 'Open source', "Software I've designed and released", (a) => a.category === 'software'),
    articleGroup('essays', 'Perspectives', 'Essays and technical deep dives', (a) => !a.category || a.category === 'perspective'),
    articleGroup('hardware', 'Built by hand', "Hardware I've designed, soldered and debugged on the bench", (a) => a.category === 'hardware'),
    articleGroup('ai', 'Built with AI', "Robots, games, apps and tools I've built with AI as a collaborator", (a) => a.category === 'project'),
  ].filter((g) => g.cards.length > 0);

  return (
    <>
      <main>
        <section className={`${CONTAINER} pt-10 pb-12 md:pt-14 md:pb-16`}>
          <BackLink onClick={onBack}>Home</BackLink>
          <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
            {LAB_COUNT} entries
          </p>
          <h1 className="font-serif text-5xl leading-[1.05] tracking-tight text-ink md:text-7xl">
            Thought Lab
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted md:text-lg">
            {THOUGHT_LAB_DATA.introduction}
          </p>
          {groups.length > 1 && (
            <nav className="mt-8 flex flex-wrap gap-2" aria-label="Thought Lab sections">
              {groups.map((g) => (
                <a
                  key={g.id}
                  href={`#lab-${g.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(`lab-${g.id}`)?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="rounded-full border border-rule bg-card px-3.5 py-1.5 text-sm text-muted hover:border-ink hover:text-ink transition-colors"
                >
                  {g.title} <span className="text-faint">{g.cards.length}</span>
                </a>
              ))}
            </nav>
          )}
        </section>

        {groups.map((group) => (
          <section key={group.id} id={`lab-${group.id}`} className="border-t border-rule">
            <div className={`${CONTAINER} py-14 md:py-20`}>
              <div className="mb-10 flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-serif text-3xl tracking-tight text-ink">{group.title}</h2>
                <p className="text-sm text-muted">{group.blurb}</p>
              </div>
              <div className={`grid items-start gap-x-8 gap-y-14 sm:grid-cols-2 ${group.id === 'selected' ? '' : 'lg:grid-cols-3'}`}>
                {group.cards}
              </div>
            </div>
          </section>
        ))}

        <p className={`${CONTAINER} pb-14 text-sm text-faint`}>
          These are my personal perspectives and don't represent any organisation.
        </p>
      </main>
      <Contact />
    </>
  );
};

export default ThoughtLabPage;
