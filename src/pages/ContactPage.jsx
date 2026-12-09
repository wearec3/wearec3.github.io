import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import C3Nav from '../components/C3Nav';
import C3Footer from '../components/C3Footer';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const divisions = ['Production Services', 'Room Tone', 'General Inquiry'];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '', email: '', company: '',
    categories: [], budget_range: '', timeline: '', message: '',
  });
  const [lastName, setLastName] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const toggleDiv = (d) =>
    setForm(prev => ({
      ...prev,
      categories: prev.categories.includes(d)
        ? prev.categories.filter(c => c !== d)
        : [...prev.categories, d],
    }));

  // No backend on static hosting: open the visitor's email app with the
  // inquiry pre-filled, addressed to info@wearec3.com.
  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    const fullName = [form.name, lastName].filter(Boolean).join(' ');
    const body = [
      `Name: ${fullName}`,
      `Email: ${form.email}`,
      `Company: ${form.company || 'N/A'}`,
      `Interested in: ${form.categories.join(', ') || 'N/A'}`,
      '',
      form.message || '',
    ].join('\n');
    const subject = `Inquiry via wearec3.com from ${fullName}`;
    window.location.href =
      `mailto:info@wearec3.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <div className="bg-background text-foreground min-h-screen font-body">
      <C3Nav />

      <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">
        {/* Left - dark panel */}
        <div className="bg-foreground text-white flex flex-col justify-center px-8 md:px-16 py-24 md:py-0">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-teal font-display tracking-[0.3em] text-sm mb-4">CONTACT</p>
            <h1 className="font-display text-6xl md:text-8xl tracking-wide leading-[0.9] mb-8">
              LET'S BRING<br />YOUR VISION<br />
              <span className="text-teal">TO LIFE.</span>
            </h1>
            <div className="space-y-6 border-t border-white/10 pt-8">
              <div>
                <p className="text-white/40 text-xs uppercase tracking-widest mb-1">Email</p>
                <a href="mailto:info@wearec3.com" className="text-white hover:text-teal transition-colors">
                  info@wearec3.com
                </a>
              </div>
              <div>
              <p className="text-white/40 text-xs uppercase tracking-widest mb-1">Based In</p>
              <p className="text-white">Washington, D.C. — Available Worldwide</p>
              </div>
              <div>
                <p className="text-white/40 text-xs uppercase tracking-widest mb-2">Our Divisions</p>
                <div className="flex gap-3 flex-wrap">
                  {['Production Services', 'Room Tone'].map(d => (
                    <span key={d} className="text-xs font-body font-600 uppercase tracking-wider border border-teal/30 text-teal px-3 py-1 rounded-sm">
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right - form */}
        <div className="flex flex-col justify-center px-8 md:px-16 py-24">
          {submitted ? (
            <div className="text-center">
              <div className="w-16 h-16 rounded-full border-2 border-teal flex items-center justify-center mx-auto mb-6">
                <Check size={28} className="text-teal" />
              </div>
              <h2 className="font-display text-4xl tracking-wide mb-3">Almost There!</h2>
              <p className="text-muted-foreground">Your email app should open with your message ready. Hit send there and we'll be in touch within 48 hours.</p>
              <p className="text-muted-foreground mt-4 text-sm">Nothing opened? Email us at <a href="mailto:info@wearec3.com" className="text-teal">info@wearec3.com</a>.</p>
            </div>
          ) : (
            <motion.form
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              onSubmit={handleSubmit}
              className="space-y-7"
            >
              <div>
                <p className="text-xs font-body font-600 uppercase tracking-widest text-muted-foreground mb-3">
                  I'm Interested In
                </p>
                <div className="flex flex-wrap gap-2">
                  {divisions.map(d => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => toggleDiv(d)}
                      className={`px-4 py-2 text-sm font-body font-600 uppercase tracking-wider border transition-all duration-200 rounded-sm ${
                        form.categories.includes(d)
                          ? 'bg-teal border-teal text-white'
                          : 'border-border text-muted-foreground hover:border-foreground hover:text-foreground'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label className="text-xs font-body font-600 uppercase tracking-widest text-muted-foreground block mb-2">
                    First Name *
                  </label>
                  <Input
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    required
                    className="rounded-sm border-border bg-background focus-visible:ring-teal"
                    placeholder="First name"
                  />
                </div>
                <div>
                  <label className="text-xs font-body font-600 uppercase tracking-widest text-muted-foreground block mb-2">
                    Last Name
                  </label>
                  <Input
                    value={lastName}
                    onChange={e => setLastName(e.target.value)}
                    className="rounded-sm border-border bg-background focus-visible:ring-teal"
                    placeholder="Last name"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-body font-600 uppercase tracking-widest text-muted-foreground block mb-2">
                  Email *
                </label>
                <Input
                  type="email"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  required
                  className="rounded-sm border-border bg-background focus-visible:ring-teal"
                  placeholder="email@example.com"
                />
              </div>

              <div>
                <label className="text-xs font-body font-600 uppercase tracking-widest text-muted-foreground block mb-2">
                  Company / Brand
                </label>
                <Input
                  value={form.company}
                  onChange={e => setForm({ ...form, company: e.target.value })}
                  className="rounded-sm border-border bg-background focus-visible:ring-teal"
                  placeholder="Your organization"
                />
              </div>

              <div>
                <label className="text-xs font-body font-600 uppercase tracking-widest text-muted-foreground block mb-2">
                  Message
                </label>
                <Textarea
                  value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  rows={4}
                  className="rounded-sm border-border bg-background focus-visible:ring-teal resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-foreground text-white font-body font-700 uppercase tracking-widest text-sm hover:bg-teal transition-colors duration-300 rounded-sm"
              >
                {loading ? 'Sending...' : 'Send Message'} <ArrowRight size={16} />
              </button>
            </motion.form>
          )}
        </div>
      </div>

      <C3Footer />
    </div>
  );
}
