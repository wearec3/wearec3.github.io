import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram } from 'lucide-react';

export default function C3Footer() {
  return (
    <footer className="bg-black text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="mb-5">
              <img
                src="https://media.base44.com/images/public/69e8be0dae7815176efd4da9/86dd63fed_CCCFinalFinalLogo-053.png"
                alt="C3 Agency"
                className="h-10 w-auto brightness-0 invert"
              />
            </div>
            <p className="text-sm text-white/60 leading-relaxed max-w-xs">
              Community. Culture. Collaboration.<br />
              Creating with confidence since 2019.
            </p>
            <a
              href="https://www.instagram.com/weare.c3/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 mt-5 text-white/60 hover:text-teal transition-colors"
            >
              <Instagram size={22} />
              <span className="text-sm uppercase tracking-wider">@weare.c3</span>
            </a>
          </div>

          {/* Divisions */}
          <div>
            <h4 className="font-display text-lg tracking-widest text-teal mb-4">OUR DIVISIONS</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/room-tone" className="text-sm text-white/70 hover:text-teal transition-colors uppercase tracking-wider">
                  Room Tone
                </Link>
              </li>
              <li>
                <Link to="/production-services" className="text-sm text-white/70 hover:text-teal transition-colors uppercase tracking-wider">
                  Production Services
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg tracking-widest text-teal mb-4">GET IN TOUCH</h4>
            <p className="text-sm text-white/70 mb-2">info@wearec3.com</p>
            <Link
              to="/contact"
              className="inline-block mt-4 px-6 py-2 bg-teal text-white text-sm font-body font-600 uppercase tracking-widest rounded hover:bg-teal-light transition-colors"
            >
              Work With Us
            </Link>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40 uppercase tracking-wider">
            © {new Date().getFullYear()} C3 Agency. All rights reserved.
          </p>
          <p className="text-xs text-white/40 uppercase tracking-wider">Create With Confidence</p>
        </div>
      </div>
    </footer>
  );
}
