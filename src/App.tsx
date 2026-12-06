import { lazy, Suspense, useEffect, useMemo } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigationType,
} from 'react-router-dom';
import Navbar from './components/Navbar';
import { content, pageList, pages } from './data/content';
import { useReducedMotionSafe } from './lib/motion';
import ShapeGrid from "./components/ShapeGrid";

// Route-level code splitting: each page ships in its own chunk and is fetched
// on first navigation. Suspense below renders nothing while it loads.
const Professional = lazy(() => import('./pages/Professional'));
const Personal = lazy(() => import('./pages/Personal'));
const Contact = lazy(() => import('./pages/Contact'));


function Layout() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const { pageTransition } = useReducedMotionSafe();
  const gridColors = useMemo(() => {
    const styles = getComputedStyle(document.documentElement);
    const channels = (name: string) => styles.getPropertyValue(name).trim();
    return {
      line: `rgb(${channels('--border')} / ${channels('--border-alpha')})`,
      accent: `rgb(${channels('--accent')})`,
    };
  }, []);

  useEffect(() => {
    const current = pageList.find((page) => page.path === location.pathname);
    const page = current ?? pages.professional;
    document.title = page.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', page.description);
    if (navigationType !== 'POP') window.scrollTo(0, 0);
  }, [location.pathname, navigationType]);

  return (
    <div className="min-h-dvh">
      <a
        href="#main"
        className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:left-4 focus-visible:top-4 focus-visible:z-50 focus-visible:rounded-control focus-visible:border focus-visible:bg-surface focus-visible:px-4 focus-visible:py-2 focus-visible:text-text"
      >
        {content.ui.skipToContent}
      </a>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
        <ShapeGrid
          shape="square"
          direction="none"
          speed={0.25}
          intro={false}
          cellSize={80}
          lineColor={gridColors.line}
          hoverColor={gridColors.accent}
          hoverFillColor={gridColors.accent}
          fillOpacity={0.1}
          radius={2}
          trail={0.25}
          glow={0}
          fade={1}
          clickCascade={false}
        />
      </div>
      <Navbar />

      <main id="main" tabIndex={-1} className="relative z-10 focus:outline-none">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={location.pathname}
            variants={pageTransition}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <Suspense fallback={null}>
              <Routes location={location}>
                <Route path={pages.professional.path} element={<Professional />} />
                <Route path={pages.personal.path} element={<Personal />} />
                <Route path={pages.contact.path} element={<Contact />} />
                <Route path="*" element={<Navigate to={pages.professional.path} replace />} />
              </Routes>
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="relative z-10 container-page">
        <div className="border-t py-8">
          <p className="font-mono text-label text-muted">
            &copy; {new Date().getFullYear()} {content.name}. {content.ui.footerNote}
          </p>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}
