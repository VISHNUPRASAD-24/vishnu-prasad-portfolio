import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { JourneySection } from './components/JourneySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { ProjectCaseStudyPage } from './components/ProjectCaseStudyPage';
import { ToastNotice } from './components/ToastNotice';
import { PROJECTS, ProjectItem } from './data/portfolioData';

function normalizePath(pathname: string): string {
  const trimmed = pathname.replace(/\/+$/, '');
  return trimmed === '' ? '/' : trimmed;
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const pendingSectionRef = useRef<string | null>(null);

  const activeCaseStudyProject =
    PROJECTS.find((project) => project.route === currentPath) || null;

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 3600);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToastMessage(null);
  }, []);

  const navigateTo = useCallback((targetPath: string) => {
    const normalized = normalizePath(targetPath);
    if (normalizePath(window.location.pathname) !== normalized) {
      window.history.pushState({}, '', normalized);
    }
    setCurrentPath(normalized);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const navigateToSection = useCallback(
    (sectionId: string) => {
      if (currentPath !== '/') {
        pendingSectionRef.current = sectionId;
        const targetUrl = sectionId === 'home' ? '/' : `/#${sectionId}`;
        window.history.pushState({}, '', targetUrl);
        setCurrentPath('/');
        return;
      }
      scrollToSection(sectionId);
    },
    [currentPath, scrollToSection]
  );

  // Sync browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      const nextPath = normalizePath(window.location.pathname);
      setCurrentPath(nextPath);
      if (nextPath === '/' && window.location.hash) {
        pendingSectionRef.current = window.location.hash.slice(1);
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Scroll to pending homepage section after route transition completes
  useEffect(() => {
    if (currentPath === '/' && pendingSectionRef.current) {
      const sectionId = pendingSectionRef.current;
      pendingSectionRef.current = null;
      const timer = window.setTimeout(() => {
        scrollToSection(sectionId);
      }, 260);
      return () => window.clearTimeout(timer);
    }
  }, [currentPath, scrollToSection]);

  // Update page title dynamically per route
  useEffect(() => {
    if (activeCaseStudyProject) {
      document.title = `${activeCaseStudyProject.caseStudy.pageTitle} — Vishnu Prasad S.`;
    } else {
      document.title = 'Vishnu Prasad S. — AI & Technology Product Builder';
    }
  }, [activeCaseStudyProject]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F6F3] text-[#111110] flex flex-col">
      <Navbar
        currentPath={currentPath}
        onNavigateSection={navigateToSection}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          {activeCaseStudyProject ? (
            <ProjectCaseStudyPage
              key={activeCaseStudyProject.id}
              project={activeCaseStudyProject}
              onNavigate={navigateTo}
              onBackToProjects={() => navigateToSection('projects')}
              onPlaceholderAction={showToast}
            />
          ) : (
            <motion.div
              key="home-portfolio"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            >
              <HeroSection
                onEmailPlaceholderClick={() => {
                  navigateToSection('contact');
                  showToast('Email address placeholder — add your email when ready.');
                }}
              />
              <AboutSection />
              <ProjectsSection
                onSelectProject={setSelectedProject}
                onOpenCaseStudy={navigateTo}
                onPlaceholderAction={showToast}
              />
              <SkillsSection />
              <JourneySection />
              <ContactSection onNotify={showToast} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer
        onEmailPlaceholderClick={() => {
          navigateToSection('contact');
          showToast('Email address placeholder — add your email when ready.');
        }}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenCaseStudy={navigateTo}
        onPlaceholderAction={showToast}
      />

      <ToastNotice message={toastMessage} onDismiss={dismissToast} />
    </div>
  );
}
