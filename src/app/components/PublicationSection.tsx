'use client';
import React from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function PublicationSection() {
  const { ref, visible } = useScrollReveal();

  return (
    <section id="publication" className="relative py-20 md:py-24 overflow-hidden">
      {/* Section number watermark */}
      <span className="section-number select-none pointer-events-none">07</span>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] blob-primary opacity-10 pointer-events-none" />
      <div className="absolute inset-0 hex-bg opacity-20 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={ref} className={`reveal-hidden ${visible ? 'reveal-visible' : ''} mb-12`}>
          <div className="flex items-center gap-3 mb-4">
            <span className="font-mono text-xs text-primary tracking-widest uppercase">07 / Publication</span>
            <div className="flex-1 h-px bg-gradient-to-r from-primary/50 to-transparent" />
          </div>
          <h2 className="text-section-title font-extrabold text-foreground">Published Research</h2>
          <div className="mt-2 w-16 h-1 rounded-full bg-gradient-to-r from-secondary to-accent" />
        </div>

        {/* Publication card */}
        <div className={`reveal-hidden ${visible ? 'reveal-visible stagger-2' : ''}`}>
          <div className="glass-card rounded-2xl overflow-hidden border border-secondary/20 hover:border-secondary/45 transition-all duration-500 group max-w-3xl card-depth hover:-translate-y-2 hover:shadow-[0_0_60px_rgba(139,92,246,0.12)]">
            {/* Journal header strip */}
            <div className="bg-gradient-to-r from-secondary/15 via-primary/8 to-transparent px-6 py-5 border-b border-border/50 relative overflow-hidden">
              <div className="absolute inset-0 animate-shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="flex items-center gap-3 relative z-10">
                <div className="w-10 h-10 rounded-xl glass-card-bright flex items-center justify-center text-xl border border-secondary/20 group-hover:scale-110 transition-transform duration-300">
                  📄
                </div>
                <div>
                  <p className="text-xs font-mono font-extrabold text-secondary uppercase tracking-widest">Peer-Reviewed Journal</p>
                  <p className="text-xs text-muted-foreground">Engineering Technology Publication</p>
                </div>
                <div className="ml-auto flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                  <span className="px-3 py-1.5 rounded-lg font-mono text-xs font-extrabold text-secondary border border-secondary/35 glass-card">
                    Dec 2025
                  </span>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 md:p-8">
              <h3 className="text-xl md:text-2xl font-extrabold text-foreground group-hover:text-secondary transition-colors duration-300 mb-3">
                &ldquo;AI Legal Assistant&rdquo;
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                Research paper on an AI-powered legal assistance system, exploring natural language processing applications
                in legal document analysis and query resolution. Demonstrates practical application of AI in professional domains.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 rounded-xl bg-muted/20 border border-border/50">
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground font-mono uppercase tracking-wider">Journal</p>
                  <p className="text-sm font-extrabold text-secondary">IRJMETS</p>
                  <p className="text-xs text-muted-foreground leading-snug">International Research Journal of Modernization in Engineering Technology and Science</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground font-mono uppercase tracking-wider">Volume & Issue</p>
                  <p className="text-xl font-mono font-extrabold text-secondary neon-text-cyan" style={{ textShadow: '0 0 15px rgba(139,92,246,0.5)' }}>
                    Vol. 07
                  </p>
                  <p className="text-sm font-mono text-muted-foreground">Issue 12</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground font-mono uppercase tracking-wider">Published</p>
                  <p className="text-sm font-mono font-extrabold text-foreground">December 2025</p>
                  <div className="flex items-center gap-1.5 mt-2">
                    <div className="w-2 h-2 rounded-full bg-accent animate-pulse" style={{ boxShadow: '0 0 8px rgba(0,255,136,0.8)' }} />
                    <span className="text-xs text-accent font-bold font-mono">Recognized Journal</span>
                  </div>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-5">
                {['NLP', 'AI', 'Legal Tech', 'Machine Learning', 'Research']?.map(tag => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold glass-card border border-secondary/20 text-secondary/80 hover:border-secondary/40 hover:text-secondary transition-all duration-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}