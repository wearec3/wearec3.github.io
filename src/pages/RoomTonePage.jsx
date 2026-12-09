import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Play, MapPin } from 'lucide-react';
import C3Nav from '../components/C3Nav';
import C3Footer from '../components/C3Footer';
import { roomToneShows, roomToneEpisodes } from '../data/roomTone';

const HERO_IMG = 'https://media.base44.com/images/public/69e8be0dae7815176efd4da9/59c1814f79c917153f01e4998849051c_generated_image.png';

/* Three-lobed mark from the Room Tone identity */
function RoomToneMark({ className = '' }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="currentColor" aria-hidden="true">
      <circle cx="34" cy="38" r="24" />
      <circle cx="66" cy="38" r="24" />
      <circle cx="50" cy="66" r="24" />
    </svg>
  );
}

/* Organic fluid shape used in the corners */
function Blob({ className = '', flip = false }) {
  return (
    <div
      className={`pointer-events-none absolute bg-[#E57200] ${className}`}
      style={{
        borderRadius: flip
          ? '58% 42% 33% 67% / 41% 51% 49% 59%'
          : '42% 58% 67% 33% / 59% 49% 51% 41%',
      }}
      aria-hidden="true"
    />
  );
}

export default function RoomTonePage() {
  return (
    <div className="bg-black text-white min-h-screen font-body overflow-x-hidden">
      <C3Nav />

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={HERO_IMG} alt="Room Tone live session" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-black/20" />
        </div>

        <Blob className="-top-24 -left-32 w-72 h-72 md:w-96 md:h-96 opacity-90" />
        <Blob className="-bottom-28 -right-24 w-64 h-64 md:w-80 md:h-80 opacity-90" flip />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10 py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 border border-[#E57200]/40 bg-[#E57200]/10 text-[#E57200] px-4 py-2 rounded-full mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E57200] animate-pulse" />
              <span className="text-[11px] uppercase tracking-[0.3em]">Live Music Series</span>
            </div>

            <div className="flex items-center gap-4 md:gap-6 mb-5">
              <RoomToneMark className="w-10 h-10 md:w-14 md:h-14 text-white shrink-0" />
              <h1 className="font-display text-[16vw] md:text-[11vw] leading-[0.85] tracking-tight text-white uppercase">
                ROOM TONE
              </h1>
            </div>

            <p className="text-white/70 text-lg md:text-2xl font-light tracking-wide mb-10 max-w-xl">
              a live music concert series
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#E57200] text-white text-sm font-bold uppercase tracking-[0.15em] hover:bg-[#c96300] transition-colors"
              >
                Get Tickets <ArrowRight size={16} />
              </Link>
              <a
                href="#performances"
                className="inline-flex items-center gap-2 px-8 py-4 border border-white/30 text-white text-sm font-bold uppercase tracking-[0.15em] hover:border-white transition-colors"
              >
                Watch the Series <Play size={14} />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section className="relative bg-[#0a0705] px-6 md:px-10 py-20 md:py-32 border-t border-white/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-3">
            <p className="text-[#E57200] text-xs font-bold uppercase tracking-[0.3em]">The Series</p>
          </div>
          <div className="md:col-span-9">
            <p className="text-2xl md:text-4xl font-light leading-snug text-white/85">
              Room Tone is a live music concert series built to capture artists
              <span className="text-[#E57200] font-normal"> exactly as they sound in the room</span> —
              raw, close, and unguarded. Filmed and recorded by C3.
            </p>
          </div>
        </div>
      </section>

      {/* ── UPCOMING ── */}
      <section className="relative bg-black px-6 md:px-10 py-20 md:py-28 overflow-hidden">
        <Blob className="-top-32 -right-32 w-64 h-64 opacity-20" />
        <div className="max-w-7xl mx-auto relative">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-[#E57200] text-xs font-bold uppercase tracking-[0.3em] mb-2">Upcoming</p>
              <h2 className="font-display text-5xl md:text-7xl tracking-wide text-white">THE LINEUP</h2>
            </div>
          </div>

          <div className="border-t border-white/15">
            {roomToneShows.map((show, i) => (
              <motion.div
                key={`${show.artist}-${i}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="group flex flex-col md:flex-row md:items-center justify-between gap-4 py-8 border-b border-white/15 hover:bg-white/[0.03] transition-colors px-2 md:px-4"
              >
                <div className="flex items-center gap-6">
                  <span className="font-display text-2xl md:text-3xl text-[#E57200] tracking-widest shrink-0 w-32 md:w-44">
                    {show.date}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl md:text-3xl text-white tracking-wide">{show.artist}</h3>
                    <p className="flex items-center gap-1.5 text-white/50 text-sm mt-1">
                      <MapPin size={13} /> {show.venue}
                    </p>
                  </div>
                </div>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-white/60 group-hover:text-[#E57200] transition-colors"
                >
                  {show.status === 'announcing' ? 'Get Notified' : 'Tickets'} <ArrowRight size={14} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PAST PERFORMANCES ── */}
      <section id="performances" className="relative bg-[#0a0705] px-6 md:px-10 py-20 md:py-28">
        <div className="max-w-7xl mx-auto">
          <p className="text-[#E57200] text-xs font-bold uppercase tracking-[0.3em] mb-2">Watch</p>
          <h2 className="font-display text-5xl md:text-7xl tracking-wide text-white mb-12">PAST PERFORMANCES</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {roomToneEpisodes.map((ep, i) => (
              <motion.a
                key={ep.title}
                href={ep.link}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative overflow-hidden bg-zinc-900 block"
              >
                <div className="aspect-[16/9] overflow-hidden">
                  <img
                    src={ep.img}
                    alt={ep.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-[#E57200] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Play size={22} className="text-white ml-1" fill="currentColor" />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-display text-3xl text-white tracking-wide">{ep.title}</h3>
                  <p className="text-white/60 text-sm mt-1">{ep.subtitle}</p>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative bg-[#E57200] px-6 md:px-10 py-24 md:py-32 overflow-hidden">
        <Blob className="-bottom-32 -left-24 w-72 h-72 opacity-20" />
        <div className="relative max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-end justify-between gap-10">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <RoomToneMark className="w-8 h-8 text-white" />
              <span className="text-white/80 text-xs font-bold uppercase tracking-[0.3em]">Room Tone</span>
            </div>
            <h2 className="font-display text-[12vw] md:text-[7vw] leading-[0.85] tracking-wide text-white uppercase">
              WANT TO<br />PLAY THE ROOM?
            </h2>
          </div>
          <div className="shrink-0">
            <p className="text-white/90 text-base mb-6 max-w-xs leading-relaxed">
              Artists, bands, and venues — tell us about your sound and we'll find the right room.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 px-8 py-4 bg-black text-white text-sm font-bold uppercase tracking-[0.2em] hover:bg-zinc-900 transition-colors"
            >
              Submit Your Music <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <C3Footer />
    </div>
  );
}
