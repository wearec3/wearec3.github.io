import React, { useState, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import C3Nav from '../components/C3Nav';
import C3Footer from '../components/C3Footer';
import ProjectCard from '../components/portfolio/ProjectCard';
import CaseStudyModal from '../components/portfolio/CaseStudyModal';
import { projects, categories } from '../data/projects';

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter(p => p.category === activeCategory);
  }, [activeCategory]);

  const counts = useMemo(() => {
    const map = { All: projects.length };
    categories.slice(1).forEach(cat => {
      map[cat] = projects.filter(p => p.category === cat).length;
    });
    return map;
  }, []);

  return (
    <div className="bg-black text-white min-h-screen font-body">
      <C3Nav />

      {/* ── PAGE HEADER ── */}
      <section className="pt-36 pb-14 px-6 md:px-10 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-[#0097B2] text-xs font-bold uppercase tracking-[0.35em] mb-4"
          >
            Selected Work
          </motion.p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="font-display text-[15vw] md:text-[8vw] leading-[0.85] tracking-wide text-white uppercase"
            >
              OUR WORK
            </motion.h1>

          </div>
        </div>
      </section>



      {/* ── GRID ── */}
      <section className="px-6 md:px-10 py-12 md:py-16">
        <div className="max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
            >
              {filtered.map((project, i) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={i}
                  onClick={setActiveProject}
                />
              ))}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <div className="text-center py-24 text-white/30 text-sm uppercase tracking-widest">
              No projects found
            </div>
          )}
        </div>
      </section>

      <C3Footer />

      {/* ── CASE STUDY MODAL ── */}
      <AnimatePresence>
        {activeProject && (
          <CaseStudyModal project={activeProject} onClose={() => setActiveProject(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}
