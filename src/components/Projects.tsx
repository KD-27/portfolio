import React from 'react';
import { PROJECTS, SELECTED_WORK } from '../constants';
import type { Route } from '../utils/routes';
import PageLink from './PageLink';
import Section from './Section';

// University projects that aren't featured still get a line each
const MORE = PROJECTS.filter((p) => !SELECTED_WORK.some((w) => w.route.page === 'project' && w.route.id === p.slug));

const Projects: React.FC<{ onOpen: (route: Route) => void }> = ({ onOpen }) => (
  <Section id="projects" title="Selected work">
    <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
      {SELECTED_WORK.map((work) => (
        <li key={work.title}>
          <PageLink route={work.route} onOpen={onOpen} className="group block">
            <div className="overflow-hidden rounded-sm border border-rule bg-wash">
              <img
                src={work.image}
                alt=""
                loading="lazy"
                className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-faint">
              <span className={work.status === 'Simulated' ? 'text-warn' : 'text-ok'}>{work.status}</span> · {work.year}
            </p>
            <h3 className="mt-1 font-serif text-xl leading-snug text-ink transition-colors group-hover:text-accent">{work.title}</h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{work.description}</p>
            <p className="mt-1.5 text-sm text-ink">{work.part}</p>
          </PageLink>
        </li>
      ))}
    </ul>

    {MORE.length > 0 && (
      <>
        <h3 className="mt-12 text-sm font-medium text-ink">More projects</h3>
        <ul className="mt-3 divide-y divide-rule border-y border-rule">
          {MORE.map((project) => (
            <li key={project.id}>
              <PageLink
                route={{ page: 'project', id: project.slug }}
                onOpen={onOpen}
                className="group block py-3 text-sm leading-relaxed text-muted"
              >
                <span className="font-medium text-ink transition-colors group-hover:text-accent">{project.title}.</span>{' '}
                {project.description}
              </PageLink>
            </li>
          ))}
        </ul>
      </>
    )}
  </Section>
);

export default Projects;
