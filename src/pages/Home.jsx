import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import C3Nav from '../components/C3Nav';
import C3Footer from '../components/C3Footer';

const HERO_BG = 'https://media.base44.com/images/public/69e8be0dae7815176efd4da9/a301c3dad_generated_image.png';

const works = [
  {
    title: 'Positive Voices',
    client: 'D.C. Dept. of Health',
    type: 'Podcast',
    img: 'https://cdn.prod.website-files.com/6823ec66347018311f01ab08/6827f77fd4058a98f746ce21_PVVV.jpg',
    link: 'https://www.youtube.com/watch?v=zyqpXE6sZ6k',
    wide: true,
  },
  {
    title: 'Kenny Sharp',
    client: 'Live @ Jack Rose',
    type: 'Music Film',
    img: 'https://cdn.prod.website-files.com/6823ec66347018311f01ab08/6827f808e5ffb0ed7a8adc37_Screenshot%202025-05-16%20at%2010.44.01%E2%80%AFPM.png',
    link: 'https://www.youtube.com/watch?v=XZsQmCgUf_k',
    wide: false,
  },
  {
    title: 'Unbecoming a Therapist',
    client: 'Independent Creator',
    type: 'Podcast',
    img: 'https://cdn.prod.website-files.com/6823ec66347018311f01ab08/6827f600b531f7afa0fa73ef_Unbecoming-12.png',
    link: '#',
    wide: false,
  },
  {
    title: 'Third Places',
    client: 'C3 Original',
    type: 'Music Series',
    img: 'https://cdn.prod.website-files.com/6823ec66347018311f01ab08/6827f6fab8a0ff5b5b951c49_Screenshot%202025-05-16%20at%2010.39.43%E2%80%AFPM.png',
    link: '#',
    wide: true,
  },
];

const services = ['Interview Production', 'Houses of Worship', 'Education', 'Corporate & Commercial', 'Live Event Coverage', 'Post-Production'];

function WorkCard({ item, index }) {
  return (
    <motion.a
      href={item.link}
      target={item.link.startsWith('http') ? '_blank' : '_self'}
      rel="noreferrer"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      className={`group relative overflow-hidden bg-zinc-900 block ${item.wide ? 'col-span-2' : 'col-span-1'}`}
    >
      <div className="aspect-[16/9] overflow-hidden">
        <img
          src={item.img}
          alt={item.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-6 flex items-end justify-between">
        <div>
          <p className="text-[#0097B2] text-xs font-bold uppercase tracking-[0.2em] mb-1">{item.type}</p>
          <h3 className="font-display text-2xl md:text-3xl text-white tracking-wide">{item.title}</h3>
          <p className="text-white/50 text-sm mt-1">{item.client}</p>
        </div>
        <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 shrink-0">
          <ArrowUpRight size={16} className="text-white" />
        </div>
      </div>
    </motion.a>
  );
}

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div className="bg-black text-white min-h-screen font-body">
      <C3Nav />

      {/* ── HERO ── */}
      <section ref={heroRef} className="relative h-screen overflow-hidden flex items-end">
        <motion.div style={{ y }} className="absolute inset-0">
          <img src={HERO_BG} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/55" />
        </motion.div>

        <motion.div
          style={{ opacity }}
          className="relative z-10 w-full px-6 md:px-10 pb-12 md:pb-16"
        >
          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[#0097B2] text-xs font-bold uppercase tracking-[0.35em] mb-6"
          >
            Creative Production Agency — Washington, D.C.
          </motion.p>

          {/* Massive headline */}
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
              className="font-display text-[18vw] md:text-[13vw] leading-[0.85] tracking-tight text-white uppercase"
            >
              WE MAKE
            </motion.h1>
          </div>
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, delay: 0.08, ease: [0.76, 0, 0.24, 1] }}
              className="font-display text-[18vw] md:text-[13vw] leading-[0.85] tracking-tight text-[#0097B2] uppercase"
            >
              CONTENT
            </motion.h1>
          </div>
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, delay: 0.16, ease: [0.76, 0, 0.24, 1] }}
              className="font-display text-[18vw] md:text-[13vw] leading-[0.85] tracking-tight text-white uppercase"
            >
              THAT MOVES
            </motion.h1>
          </div>
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, delay: 0.24, ease: [0.76, 0, 0.24, 1] }}
              className="font-display text-[18vw] md:text-[13vw] leading-[0.85] tracking-tight text-white uppercase"
            >
              PEOPLE.
            </motion.h1>
          </div>
        </motion.div>
      </section>

      {/* ── STATEMENT ── */}
      <section className="bg-black px-6 md:px-10 py-20 md:py-32 border-t border-white/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-2">
            <span className="text-[#0097B2] text-xs font-bold uppercase tracking-[0.3em]">About</span>
          </div>
          <div className="md:col-span-7">
            <p className="text-2xl md:text-3xl font-light leading-relaxed text-white/80">
              We're a small team of top producers, filmmakers and engineers. Two divisions, one mission —
              <span className="text-white font-normal"> helping creators and brands make content that actually lands.</span>
            </p>
          </div>
          <div className="md:col-span-3 flex md:justify-end md:pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-white border-b border-white/30 pb-1 hover:border-[#0097B2] hover:text-[#0097B2] transition-colors"
            >
              Work With Us <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── SERVICES TICKER ── */}
      <section className="bg-[#0097B2] py-4 overflow-hidden">
        <div className="flex gap-12 animate-marquee whitespace-nowrap">
          {[...services, ...services, ...services].map((s, i) => (
            <span key={i} className="font-display text-xl tracking-widest text-white uppercase shrink-0">
              {s} <span className="text-[#0097B2] mx-4">—</span>
            </span>
          ))}
        </div>
      </section>

      {/* ── WORK GRID ── */}
      <section className="bg-black px-6 md:px-10 py-20 md:py-28">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-10 md:mb-14">
            <div>
              <p className="text-[#0097B2] text-xs font-bold uppercase tracking-[0.3em] mb-2">Selected Work</p>
              <h2 className="font-display text-5xl md:text-7xl tracking-wide text-white">OUR WORK</h2>
            </div>
            <Link
              to="/portfolio"
              className="hidden md:inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-white/50 hover:text-white transition-colors"
            >
              View All <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {works.map((item, i) => (
              <WorkCard key={item.title} item={item} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── TWO DIVISIONS ── */}
      <section className="bg-black py-20 md:py-28 px-6 md:px-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <p className="text-[#0097B2] text-xs font-bold uppercase tracking-[0.3em] mb-14">Our Divisions</p>
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/10">

            {/* Room Tone */}
            <div className="pb-12 md:pb-0 md:pr-16">
              <span className="font-display text-xs tracking-[0.4em] text-white/30 uppercase">01</span>
              <h3 className="font-display text-5xl md:text-6xl text-white tracking-wide mt-4 mb-6">ROOM<br />TONE</h3>
              <p className="text-white/50 leading-relaxed mb-8 max-w-sm">
                A live music concert series. Intimate, cinematic sessions with artists performing exactly as they sound in the room.
              </p>
              <Link
                to="/room-tone"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#E57200] text-white text-sm font-bold uppercase tracking-[0.15em] hover:bg-[#c96300] transition-colors"
              >
                Explore <ArrowRight size={14} />
              </Link>
            </div>

            {/* Production Services */}
            <div className="pt-12 md:pt-0 md:pl-16 border-t md:border-t-0">
              <span className="font-display text-xs tracking-[0.4em] text-white/30 uppercase">02</span>
              <h3 className="font-display text-5xl md:text-6xl text-white tracking-wide mt-4 mb-6">PRODUCTION<br />SERVICES</h3>
              <p className="text-white/50 leading-relaxed mb-8 max-w-sm">
                Professional video production for brands, organizations, and events. Interviews, corporate content, faith-based events, and more.
              </p>
              <Link
                to="/production-services"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#0097B2] text-white text-sm font-bold uppercase tracking-[0.15em] hover:bg-[#00aecb] transition-colors"
              >
                Explore <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── FULL-BLEED CTA ── */}
      <section className="bg-[#0097B2] px-6 md:px-10 py-24 md:py-36">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-end justify-between gap-10">
          <h2 className="font-display text-[12vw] md:text-[8vw] leading-[0.85] tracking-wide text-white uppercase">
            READY TO<br />CREATE?
          </h2>
          <div className="shrink-0">
            <p className="text-white/70 text-base mb-6 max-w-xs leading-relaxed">
              Tell us what you're building. We'll help you make it real.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 px-8 py-4 bg-black text-white text-sm font-bold uppercase tracking-[0.2em] hover:bg-zinc-900 transition-colors"
            >
              Get In Touch <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <C3Footer />

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
      `}</style>
    </div>
  );
}
