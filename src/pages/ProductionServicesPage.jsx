import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Video, Church, GraduationCap, Users } from 'lucide-react';
import C3Nav from '../components/C3Nav';
import C3Footer from '../components/C3Footer';

const services = [
  {
    icon: Users,
    title: 'Interview Production',
    desc: 'Professional interview setups for documentaries, corporate video, press junkets, and editorial content. We handle lighting, audio, and camera to make every subject look and sound their best.',
    details: ['Single & multi-camera setups', 'Professional lighting design', 'Broadcast-quality audio', 'On-location or in-studio'],
  },
  {
    icon: Church,
    title: 'Houses of Worship',
    desc: 'Full-service video production for churches, mosques, synagogues, and faith communities. From Sunday service streaming to special event coverage — we treat every service with care and reverence.',
    details: ['Live streaming setup & support', 'Multi-camera service recording', 'Sermon & event highlight edits', 'Social media content cuts'],
  },
  {
    icon: GraduationCap,
    title: 'Education',
    desc: 'Engaging video content for schools, universities, and e-learning platforms. Whether it\'s campus tours, lecture capture, student plays, concerts, or promotional content — we help educational institutions tell their story.',
    details: ['Lecture & course capture', 'Campus & recruitment videos', 'E-learning content production', 'Student showcase films', 'Student plays & theater productions', 'School concerts & recitals'],
  },
  {
    icon: Video,
    title: 'Corporate & Commercial',
    desc: 'Branded video content for businesses of all sizes — from internal communications to external marketing campaigns. Professional, on-brand, and always on time.',
    details: ['Brand & promo videos', 'Testimonials & case studies', 'Event coverage', 'Social content packages'],
  },
];

export default function ProductionServicesPage() {
  return (
    <div className="bg-black text-white min-h-screen font-body">
      <C3Nav />

      {/* ── HERO ── */}
      <section className="relative min-h-[60vh] flex items-end overflow-hidden bg-black">
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-950 via-black to-zinc-900" />
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 40px, rgba(255,255,255,0.05) 40px, rgba(255,255,255,0.05) 41px), repeating-linear-gradient(90deg, transparent, transparent 40px, rgba(255,255,255,0.05) 40px, rgba(255,255,255,0.05) 41px)' }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 pb-16 md:pb-24 w-full pt-32">
          <div className="inline-flex items-center gap-2 bg-teal/20 border border-teal/30 text-teal px-4 py-2 rounded-sm mb-6">
            <Video size={14} />
            <span className="font-display tracking-[0.3em] text-sm">PRODUCTION SERVICES</span>
          </div>
          <h1 className="font-display text-[11vw] md:text-[7vw] text-white leading-[0.85] tracking-widest mb-6">
            WE SHOW UP<br /><span className="text-teal">FOR YOUR STORY.</span>
          </h1>
          <p className="text-white/70 text-lg leading-relaxed max-w-xl mb-8">
            C3 brings professional video production to interviews, faith
            communities, schools, and businesses.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-3 bg-teal text-white font-body font-700 uppercase tracking-widest text-sm hover:bg-teal-light transition-colors"
          >
            Get A Quote <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="py-20 md:py-28 px-6 md:px-10 bg-foreground text-white">
        <div className="max-w-7xl mx-auto">
          <p className="text-teal font-display tracking-[0.3em] text-sm mb-3">WHAT WE OFFER</p>
          <h2 className="font-display text-5xl md:text-6xl tracking-wide mb-14">OUR SERVICES</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/5">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-zinc-950 p-8 md:p-10"
              >
                <div className="w-12 h-12 rounded-full bg-teal/20 border border-teal/30 flex items-center justify-center mb-6">
                  <s.icon size={20} className="text-teal" />
                </div>
                <h3 className="font-display text-2xl tracking-widest text-white mb-3">{s.title}</h3>
                <p className="text-white/85 text-sm leading-relaxed mb-6">{s.desc}</p>
                <ul className="space-y-2">
                  {s.details.map(d => (
                    <li key={d} className="flex items-center gap-2 text-xs text-white/70 uppercase tracking-wider">
                      <span className="w-1 h-1 rounded-full bg-teal shrink-0" />
                      {d}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 md:py-28 px-6 md:px-10 bg-teal text-white text-center">
        <h2 className="font-display text-5xl md:text-7xl tracking-wide mb-6">READY TO<br />GET STARTED?</h2>
        <p className="text-white/95 text-lg mb-8 max-w-lg mx-auto leading-relaxed">
          Tell us about your project and we'll put together the right team and package for you.
        </p>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 px-10 py-4 bg-black text-white font-body font-700 uppercase tracking-widest text-sm hover:bg-zinc-900 transition-colors"
        >
          Contact Us <ArrowRight size={16} />
        </Link>
      </section>

      <C3Footer />
    </div>
  );
}
