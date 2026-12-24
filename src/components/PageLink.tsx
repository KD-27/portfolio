import React from 'react';
import { pathFor, type Route } from '../utils/routes';

interface PageLinkProps {
  route: Route;
  onOpen: (route: Route) => void;
  className?: string;
  tabIndex?: number;
  children: React.ReactNode;
}

// A real link to another page of this site: a plain click switches page without reloading,
// while ctrl/middle click still opens a new tab
const PageLink: React.FC<PageLinkProps> = ({ route, onOpen, className = '', tabIndex, children }) => (
  <a
    href={pathFor(route)}
    className={className}
    tabIndex={tabIndex}
    onClick={(e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      onOpen(route);
    }}
  >
    {children}
  </a>
);

export default PageLink;
