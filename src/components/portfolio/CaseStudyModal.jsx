import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Play } from 'lucide-react';

export default function CaseStudyModal({ project, onClose }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-end md:items-center justify-center p-0 md:p-6"
        onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      >
        <motion.div
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '100%', opacity: 0 }}
          transition={{ type: 'spring', damping: 30, stiffness: 300 }}
          className="bg-zinc-950 w-full md:max-w-5xl max-h-[92vh] overflow-y-auto relative"
        >
          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
          >
            <X size={18} className="text-white" />
          </button>

          {/* Hero image / video */}
          <div className="relative aspect-[16/9] overflow-hidden bg-black">
            {project.youtubeId ? (
              <a
                href={`https://www.youtube.com/watch?v=${project.youtubeId}`}
                target="_blank"
                rel="noreferrer"
                className="block w-full h-full group/play relative"
              >
                <img
                  src={`https://img.youtube.com/vi/${project.youtubeId}/hqdefault.jpg`}
                  alt={project.title}
                  className="w-full h-full object-cover opacity-80 group-hover/play:opacity-60 transition-opacity duration-300"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-[#0097B2] flex items-center justify-center shadow-2xl group-hover/play:scale-110 transition-transform duration-300">
                    <Play size={24} className="text-white ml-1" fill="white" />
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 bg-black/60 text-white text-xs font-bold uppercase tracking-wider px-3 py-1 backdrop-blur-sm">
                  Watch on YouTube ↗
                </div>
              </a>
            ) : (
              <img src={project.img} alt={project.title} className="w-full h-full object-cover opacity-80" />
            )}
          </div>

          {/* Content */}
          <div className="p-6 md:p-10">
            {/* Header */}
            <div className="flex items-start justify-between gap-6 mb-8">
              <div>
                <p className="text-[#0097B2] text-xs font-bold uppercase tracking-[0.25em] mb-2">
                  {project.category} · {project.year}
                </p>
                <h2 className="font-display text-4xl md:text-5xl text-white tracking-wide">{project.title}</h2>
                <p className="text-white/50 mt-1 text-sm">{project.subtitle}</p>
              </div>
              {project.youtubeId && (
                <a
                  href={`https://www.youtube.com/watch?v=${project.youtubeId}`}
                  target="_blank"
                  rel="noreferrer"
                  className="shrink-0 inline-flex items-center gap-2 px-4 py-2 border border-white/20 text-white text-xs font-bold uppercase tracking-wider hover:border-[#0097B2] hover:text-[#0097B2] transition-colors"
                >
                  <ExternalLink size={12} /> Watch on YouTube
                </a>
              )}
            </div>

            {/* Meta row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 mb-8">
              {[
                { label: 'Client', value: project.client },
                { label: 'Role', value: project.role },
                { label: 'Year', value: project.year },
                { label: 'Category', value: project.category },
              ].map(({ label, value }) => (
                <div key={label} className="bg-zinc-950 px-5 py-4">
                  <p className="text-white/30 text-[10px] uppercase tracking-[0.2em] mb-1">{label}</p>
                  <p className="text-white text-sm font-medium">{value}</p>
                </div>
              ))}
            </div>

            {/* Tags */}
            {project.tags?.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-8">
                {project.tags.map(tag => (
                  <span key={tag} className="text-[10px] font-bold uppercase tracking-wider border border-[#0097B2]/30 text-[#0097B2] px-3 py-1">
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* Description */}
            <p className="text-white/70 text-base leading-relaxed mb-8 max-w-2xl">{project.description}</p>

            {/* Brief & Execution */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-white/10 pt-8">
              <div>
                <p className="text-[#0097B2] text-xs font-bold uppercase tracking-[0.2em] mb-3">The Brief</p>
                <p className="text-white/60 text-sm leading-relaxed">{project.brief}</p>
              </div>
              <div>
                <p className="text-[#0097B2] text-xs font-bold uppercase tracking-[0.2em] mb-3">The Execution</p>
                <p className="text-white/60 text-sm leading-relaxed">{project.execution}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
