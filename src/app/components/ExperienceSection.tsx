'use client';
import React, { useRef, useEffect, useState } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function ExperienceSection() {
  const { ref, visible } = useScrollReveal();
  const [lineDrawn, setLineDrawn] = useState(false);

  useEffect(() => {
    if (visible && !lineDrawn) {
      setTimeout(() => setLineDrawn(true), 400);
    }
  }, [visible, lineDrawn]);

  const achievements = [
    {
      icon: '🚀',
      text: 'Completed a hands-on Cloud & DevOps training track covering AWS, Docker, GitLab CI/CD, and Linux inside a live engineering environment.',
    },
    {
      icon: '🤝',
      text: 'Partnered with the engineering team on deployment and automation tasks, applying training concepts directly to real infrastructure work.',
    },
    {
      icon: '⚡',
      text: 'Delivered production-grade CI/CD pipeline for HOOBANK — full build-to-deploy in 1 min 14 sec with zero manual steps.',
    },
  ];

  return (
    <section id="experience" className="relative py-24 md:py-32 overflow-hidden">
      {/* Section number watermark */}
      <span className="section-number select-none pointer-events-none">04</span>
      <div className="absolute top-1/3 left-0 w-[400px] h-[400px] blob-secondary opacity-12 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] blob-primary opacity-10 pointer-events-none" />
      <div className="absolute inset-0 hex-bg opacity-20 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={ref} className={`reveal-hidden ${visible ? 'reveal-visible' : ''} mb-16`}>
          <div className="flex items-center gap-3 mb-4">
            <span className="font-mono text-xs text-primary tracking-widest uppercase">04 / Experience</span>
            <div className="flex-1 h-px bg-gradient-to-r from-primary/50 to-transparent" />
          </div>
          <h2 className="text-section-title font-extrabold text-foreground">
            Work Experience
          </h2>
          <div className="mt-2 w-16 h-1 rounded-full bg-gradient-to-r from-primary to-accent" />
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Animated vertical line */}
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px overflow-hidden">
            <div
              className="w-full transition-all"
              style={{
                height: lineDrawn ? '100%' : '0%',
                transitionDuration: '2s',
                background: 'linear-gradient(to bottom, var(--primary), var(--secondary), var(--accent), transparent)',
                boxShadow: '0 0 8px rgba(0,212,255,0.4)',
              }}
            />
          </div>

          {/* Experience entry */}
          <div className={`relative pl-16 md:pl-20 reveal-hidden ${visible ? 'reveal-visible stagger-2' : ''}`}>
            {/* Timeline dot */}
            <div className="absolute left-4 md:left-6 top-6 timeline-dot">
              <div className="w-5 h-5 rounded-full glass-card-bright border-2 border-primary animate-pulse-glow flex items-center justify-center z-10 relative">
                <div className="w-2 h-2 rounded-full bg-primary" style={{ boxShadow: '0 0 8px rgba(0,212,255,1)' }} />
              </div>
            </div>

            {/* Card */}
            <div className="glass-card rounded-2xl p-6 md:p-8 border border-primary/10 hover:border-primary/35 transition-all duration-500 group card-depth hover:-translate-y-1 hover:shadow-[0_0_60px_rgba(0,212,255,0.08)]">
              {/* Header row */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-xl font-extrabold text-foreground group-hover:text-primary transition-colors duration-300">
                      Cloud DevOps Intern
                    </h3>
                    <span className="px-2 py-0.5 rounded-md text-xs font-mono font-bold text-accent border border-accent/30 bg-accent/5">
                      Internship
                    </span>
                  </div>
                  <p className="text-primary font-bold mt-1 text-base">Softmusk Info Pvt. Ltd.</p>
                  <p className="text-muted-foreground text-sm mt-0.5 font-mono">📍 Belagavi, Karnataka, India</p>
                </div>
                <div className="flex-shrink-0">
                  <span className="px-3 py-1.5 rounded-lg font-mono text-xs font-bold glass-card border border-primary/25 text-primary">
                    Jan 27 – May 9, 2026
                  </span>
                </div>
              </div>

              {/* Achievement list */}
              <div className="space-y-4 mb-6">
                {achievements?.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-4 p-3 rounded-xl hover:bg-primary/3 transition-colors duration-300 group/item"
                  >
                    <span className="text-lg flex-shrink-0 group-hover/item:scale-125 transition-transform duration-300">{item?.icon}</span>
                    <p className="text-sm text-muted-foreground leading-relaxed group-hover/item:text-foreground transition-colors duration-300">{item?.text}</p>
                  </div>
                ))}
              </div>

              {/* Key achievement highlight */}
              <div className="mb-6 p-4 rounded-xl bg-gradient-to-r from-primary/8 via-transparent to-accent/5 border border-primary/15">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-primary text-sm font-bold font-mono">⚡</span>
                  </div>
                  <div>
                    <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider">Key Achievement</p>
                    <p className="text-sm font-bold text-foreground mt-0.5">
                      <span className="text-primary neon-text-cyan">1:14 min</span> build-to-deploy ·{' '}
                      <span className="text-accent neon-text-green">0 manual steps</span> · Production LIVE
                    </p>
                  </div>
                </div>
              </div>

              {/* Skills used */}
              <div className="pt-5 border-t border-border/40">
                <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-3">Technologies Used</p>
                <div className="flex flex-wrap gap-2">
                  {['AWS', 'Docker', 'GitLab CI/CD', 'Linux', 'Nginx', 'EC2', 'SSH']?.map(skill => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold glass-card border border-border/60 text-muted-foreground hover:border-primary/30 hover:text-primary transition-all duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}