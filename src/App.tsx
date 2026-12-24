import React, { useState, useEffect, useRef, Suspense, lazy } from 'react';
import Header from './components/Header';
import Intro from './components/Intro';
import News from './components/News';
import Research from './components/Research';
import Projects from './components/Projects';
import Writing from './components/Writing';
import Experience from './components/Experience';
import Honours from './components/Honours';
import Skills from './components/Skills';
import Contact from './components/Contact';
import { SECTION_ORDER, type HomeSection } from './audience';
import { currentRoute, metaFor, pathFor, type PageView, type Route } from './utils/routes';

const ThoughtLabPage = lazy(() => import('./components/ThoughtLabPage'));
const ThoughtLabArticlePage = lazy(() => import('./components/ThoughtLabArticlePage'));
const HonoursPage = lazy(() => import('./components/HonoursPage'));
const ProjectPage = lazy(() => import('./components/ProjectPage'));

const PageLoading: React.FC = () => <div className="min-h-[60vh]" />;

const App: React.FC = () => {
  const [initialRoute] = useState<Route>(currentRoute);
  const [currentPage, setCurrentPage] = useState<PageView>(initialRoute.page);
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(initialRoute.id);
  // Section to scroll to once the home page has rendered (when navigating from a Thought Lab page)
  const pendingSection = useRef<string | null>(null);

  const navigateToThoughtLab = () => {
    setCurrentPage('thought-lab');
    setSelectedArticleId(null);
    window.history.pushState(null, '', pathFor({ page: 'thought-lab', id: null }));
    window.scrollTo(0, 0);
  };

  // Links on the home page can lead to any page
  const openRoute = (route: Route) => {
    setCurrentPage(route.page);
    setSelectedArticleId(route.id);
    window.history.pushState(null, '', pathFor(route));
    window.scrollTo(0, 0);
  };

  const navigateToArticle = (articleId: string) => {
    setSelectedArticleId(articleId);
    setCurrentPage('thought-lab-article');
    window.history.pushState(null, '', pathFor({ page: 'thought-lab-article', id: articleId }));
    window.scrollTo(0, 0);
  };

  const navigateToProject = (slug: string) => {
    setSelectedArticleId(slug);
    setCurrentPage('project');
    window.history.pushState(null, '', pathFor({ page: 'project', id: slug }));
    window.scrollTo(0, 0);
  };

  const navigateToHome = () => {
    if (currentPage !== 'home') {
      setCurrentPage('home');
      setSelectedArticleId(null);
      window.history.pushState(null, '', pathFor({ page: 'home', id: null }));
    }
    window.scrollTo(0, 0);
  };

  const navigateToSection = (sectionId: string) => {
    if (currentPage === 'home') {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    pendingSection.current = sectionId;
    navigateToHome();
  };

  useEffect(() => {
    if (currentPage !== 'home' || !pendingSection.current) return;
    document.getElementById(pendingSection.current)?.scrollIntoView();
    pendingSection.current = null;
  }, [currentPage]);

  // Restore state from the URL on browser Back/Forward (rather than always bouncing home)
  useEffect(() => {
    const handlePopState = () => {
      const { page, id } = currentRoute();
      setCurrentPage(page);
      setSelectedArticleId(id);
      window.scrollTo(0, 0);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Keep the tab title in step with the page (the build writes the same title into each page's HTML)
  useEffect(() => {
    const meta = metaFor({ page: currentPage, id: selectedArticleId });
    document.title = meta?.title ?? metaFor({ page: 'home', id: null })!.title;
  }, [currentPage, selectedArticleId]);

  // Order comes from SECTION_ORDER: research-first on the PhD site, projects-first on the job site
  const homeSections: Record<HomeSection, React.ReactNode> = {
    research: <Research />,
    projects: <Projects onOpen={openRoute} />,
    writing: <Writing onOpen={openRoute} />,
    experience: <Experience />,
    honours: <Honours onOpen={openRoute} />,
    skills: <Skills />,
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'thought-lab':
        return <ThoughtLabPage onSelectArticle={navigateToArticle} onBack={() => navigateToSection('writing')} />;
      case 'project':
        return selectedArticleId ? (
          <ProjectPage slug={selectedArticleId} onBack={() => navigateToSection('projects')} onSelectProject={navigateToProject} />
        ) : null;
      case 'honours':
        return <HonoursPage onBack={() => navigateToSection('honours')} />;
      case 'thought-lab-article':
        return selectedArticleId ? (
          <ThoughtLabArticlePage
            articleId={selectedArticleId}
            onBack={navigateToHome}
            onBackToLab={navigateToThoughtLab}
            onSelectArticle={navigateToArticle}
          />
        ) : null;
      default:
        return (
          <>
            <main>
              <Intro onOpen={openRoute} />
              <News onOpen={openRoute} />
              {SECTION_ORDER.map((id) => <React.Fragment key={id}>{homeSections[id]}</React.Fragment>)}
            </main>
            <Contact />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-paper text-ink">
      <Header
        onHome={navigateToHome}
        onSection={navigateToSection}
        onWriting={() => navigateToSection('writing')}
        writingActive={currentPage === 'thought-lab' || currentPage === 'thought-lab-article'}
      />
      <Suspense fallback={<PageLoading />}>{renderPage()}</Suspense>
    </div>
  );
};

export default App;
