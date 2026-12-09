import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Play } from 'lucide-react';

export default function ProjectCard({ project, index, onClick }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      onClick={() => onClick(project)}
      className="group cursor-pointer relative overflow-hidden bg-zinc-900"
    >
      <div className="aspect-[16/9] overflow-hidden">
        <img
          src={project.youtubeId ? `https://img.youtube.com/vi/${project.youtubeId}/hqdefault.jpg` : project.img}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-75 group-hover:opacity-100"
        />
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

      {/* Play badge */}
      {project.youtubeId && (
        <div className="absolute top-4 left-4 w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Play size={12} className="text-white ml-0.5" fill="white" />
        </div>
      )}



      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-5">
        <p className="text-[#0097B2] text-[10px] font-bold uppercase tracking-[0.2em] mb-1">{project.category} · {project.year}</p>
        <h3 className="font-display text-xl md:text-2xl text-white tracking-wide leading-tight">{project.title}</h3>
        <p className="text-white/50 text-xs mt-1 mb-0 truncate">{project.subtitle}</p>
      </div>

      {/* Arrow */}
      <div className="absolute bottom-5 right-5 w-8 h-8 rounded-full border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300">
        <ArrowUpRight size={14} className="text-white" />
      </div>
    </motion.div>
  );
}
