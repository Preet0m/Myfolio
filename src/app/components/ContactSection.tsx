'use client';
import React, { useState } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const CONTACT_LINKS = [
  {
    label: 'Email',
    value: 'pritamkambar4@gmail.com',
    href: 'mailto:pritamkambar4@gmail.com',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
      </svg>
    ),
    color: 'text-primary',
    border: 'hover:border-primary/40',
    glow: 'hover:shadow-[0_0_30px_rgba(0,212,255,0.1)]',
    bg: 'hover:bg-primary/3',
  },
  {
    label: 'Phone',
    value: '+91 72599 27098',
    href: 'tel:+917259927098',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
      </svg>
    ),
    color: 'text-accent',
    border: 'hover:border-accent/40',
    glow: 'hover:shadow-[0_0_30px_rgba(0,255,136,0.1)]',
    bg: 'hover:bg-accent/3',
  },

  {
    label: 'GitHub',
    value: 'Preet0m',
    href: 'https://github.com/Preet0m',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
      </svg>
    ),
    color: 'text-primary',
    border: 'hover:border-primary/40',
    glow: 'hover:shadow-[0_0_30px_rgba(0,212,255,0.1)]',
    bg: 'hover:bg-primary/3',
  },
  {
    label: 'LinkedIn',
    value: 'preetam-b-kambar',
    href: 'https://linkedin.com/in/preetam-b-kambar',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
    color: 'text-secondary',
    border: 'hover:border-secondary/40',
    glow: 'hover:shadow-[0_0_30px_rgba(139,92,246,0.1)]',
    bg: 'hover:bg-secondary/3',
  },
];

export default function ContactSection() {
  const { ref, visible } = useScrollReveal();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 5000);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden">
      {/* Section number watermark */}
      <span className="section-number select-none pointer-events-none">08</span>

      {/* Atmospheric bg */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-primary/2 to-transparent pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] blob-primary opacity-8 pointer-events-none" />
      <div className="absolute inset-0 grid-bg-pattern-fine opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={ref} className={`reveal-hidden ${visible ? 'reveal-visible' : ''} mb-16 text-center`}>
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="flex-1 max-w-28 h-px bg-gradient-to-r from-transparent to-primary/50" />
            <span className="font-mono text-xs text-primary tracking-widest uppercase">08 / Contact</span>
            <div className="flex-1 max-w-28 h-px bg-gradient-to-l from-transparent to-primary/50" />
          </div>
          <h2 className="text-section-title font-extrabold text-foreground">
            Let&apos;s Build Together
          </h2>
          <div className="mt-2 w-16 h-1 rounded-full bg-gradient-to-r from-primary to-accent mx-auto" />
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Open to Cloud & DevOps roles, internships, and collaboration opportunities.
            Response within <span className="text-primary font-semibold">24 hours</span>.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Left: Contact links */}
          <div className={`reveal-hidden ${visible ? 'reveal-visible stagger-2' : ''} space-y-3`}>
            <h3 className="text-lg font-extrabold text-foreground mb-6 flex items-center gap-2">
              <span className="w-1 h-5 rounded-full bg-gradient-to-b from-primary to-secondary" />
              Reach Me Directly
            </h3>
            {CONTACT_LINKS.map(link => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className={`flex items-center gap-4 p-4 rounded-xl glass-card border border-border/50 ${link.border} ${link.glow} ${link.bg} transition-all duration-300 group hover:-translate-x-1`}
              >
                <div className={`${link.color} group-hover:scale-110 transition-transform duration-300 flex-shrink-0`}>
                  {link.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-muted-foreground font-mono uppercase tracking-wider">{link.label}</p>
                  <p className={`text-sm font-bold text-foreground group-hover:${link.color} transition-colors duration-300 truncate`}>
                    {link.value}
                  </p>
                </div>
                <svg className={`w-4 h-4 text-muted-foreground ml-auto group-hover:${link.color} group-hover:translate-x-1 transition-all duration-300 flex-shrink-0`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            ))}
          </div>

          {/* Right: Contact form */}
          <div className={`reveal-hidden ${visible ? 'reveal-visible stagger-3' : ''}`}>
            <div className="glass-card-ultra rounded-2xl p-6 md:p-8 border border-border/60 card-depth">
              <h3 className="text-lg font-extrabold text-foreground mb-6 flex items-center gap-2">
                <span className="w-1 h-5 rounded-full bg-gradient-to-b from-accent to-primary" />
                Send a Message
              </h3>
              {sent ? (
                <div className="flex flex-col items-center justify-center py-12 gap-5">
                  <div className="w-20 h-20 rounded-full bg-accent/10 border-2 border-accent/40 flex items-center justify-center text-4xl animate-bounce-in pulse-ring">
                    ✓
                  </div>
                  <div className="text-center">
                    <p className="text-accent font-extrabold font-mono text-lg neon-text-green">Message Sent!</p>
                    <p className="text-muted-foreground text-sm mt-1">I&apos;ll get back to you within 24 hours.</p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {[
                    { key: 'name', label: 'Name', type: 'text', placeholder: 'Your name' },
                    { key: 'email', label: 'Email', type: 'email', placeholder: 'your@email.com' },
                  ].map(field => (
                    <div key={field.key}>
                      <label className="block text-xs font-mono font-bold text-muted-foreground uppercase tracking-wider mb-2">
                        {field.label} <span className="text-primary">*</span>
                      </label>
                      <input
                        type={field.type}
                        required
                        value={form[field.key as 'name' | 'email']}
                        onChange={e => setForm(prev => ({ ...prev, [field.key]: e.target.value }))}
                        onFocus={() => setFocused(field.key)}
                        onBlur={() => setFocused(null)}
                        placeholder={field.placeholder}
                        className={`w-full px-4 py-3 rounded-xl glass-card border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none transition-all duration-300 bg-transparent form-input-glow ${
                          focused === field.key ? 'border-primary/50' : 'border-border/60'
                        }`}
                      />
                    </div>
                  ))}
                  <div>
                    <label className="block text-xs font-mono font-bold text-muted-foreground uppercase tracking-wider mb-2">
                      Message <span className="text-primary">*</span>
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={form.message}
                      onChange={e => setForm(prev => ({ ...prev, message: e.target.value }))}
                      onFocus={() => setFocused('message')}
                      onBlur={() => setFocused(null)}
                      placeholder="Tell me about the role or project..."
                      className={`w-full px-4 py-3 rounded-xl glass-card border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none transition-all duration-300 resize-none bg-transparent form-input-glow ${
                        focused === 'message' ? 'border-primary/50' : 'border-border/60'
                      }`}
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl font-extrabold text-sm text-background transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(0,212,255,0.3)] group flex items-center justify-center gap-2 relative overflow-hidden"
                    style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      Send Message
                      <svg className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                      </svg>
                    </span>
                    <div className="absolute inset-0 animate-shimmer opacity-0 group-hover:opacity-100" />
                  </button>
                  <p className="text-center text-xs text-muted-foreground">
                    Or email directly at{' '}
                    <a href="mailto:pritamkambar4@gmail.com" className="text-primary hover:underline font-semibold">
                      pritamkambar4@gmail.com
                    </a>
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}