'use client';
import React from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const EDUCATION = [
  {
    degree: 'Bachelor of Engineering in Computer Science',
    institution: 'SG Balekundri Institute of Technology',
    location: 'Belagavi, India',
    duration: '2022 – 2026',
    score: 'CGPA: 7.67',
    icon: '🎓',
    color: 'primary',
    description: 'Specialized in computer science fundamentals, software engineering, and cloud computing concepts.',
    highlights: ['Cloud Computing', 'Software Engineering', 'Data Structures', 'Networks'],
  },
  {
    degree: 'Pre-University Course (PUC II)',
    institution: 'LJ Holi PU College',
    location: 'Gokak, India',
    duration: '2022',
    score: '83.00%',
    icon: '📚',
    color: 'accent',
    description: 'Strong foundation in mathematics, physics, and computer science fundamentals.',
    highlights: ['Mathematics', 'Physics', 'Computer Science', 'Chemistry'],
  },
];

export default function EducationSection() {
  const { ref, visible } = useScrollReveal();

  return (
    <section id="education" className="relative py-20 md:py-28 overflow-hidden">
      {/* Section number watermark */}
      <span className="section-number select-none pointer-events-none">05</span>
      <div className="absolute top-0 right-0 w-[350px] h-[350px] blob-primary opacity-10 pointer-events-none" />
      <div className="absolute inset-0 grid-bg-pattern-fine opacity-30 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={ref} className={`reveal-hidden ${visible ? 'reveal-visible' : ''} mb-12`}>
          <div className="flex items-center gap-3 mb-4">
            <span className="font-mono text-xs text-primary tracking-widest uppercase">05 / Education</span>
            <div className="flex-1 h-px bg-gradient-to-r from-primary/50 to-transparent" />
          </div>
          <h2 className="text-section-title font-extrabold text-foreground">Education</h2>
          <div className="mt-2 w-16 h-1 rounded-full bg-gradient-to-r from-accent to-secondary" />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {EDUCATION?.map((edu, i) => (
            <div
              key={edu?.degree}
              className={`glass-card rounded-2xl p-6 border border-border/50 hover:border-${edu?.color === 'primary' ? 'primary' : 'accent'}/35 transition-all duration-500 group hover:-translate-y-2 card-depth hover:shadow-[0_0_50px_rgba(0,212,255,0.08)] reveal-hidden ${visible ? `reveal-visible stagger-${i + 2}` : ''}`}
            >
              {/* Top row */}
              <div className="flex items-start gap-4 mb-5">
                <div className={`w-14 h-14 rounded-2xl glass-card-bright flex items-center justify-center text-2xl flex-shrink-0 group-hover:scale-110 transition-transform duration-300 border ${edu?.color === 'primary' ? 'border-primary/20' : 'border-accent/20'}`}>
                  {edu?.icon}
                </div>
                <div className="flex-1">
                  <h3 className={`font-extrabold text-foreground group-hover:${edu?.color === 'primary' ? 'text-primary' : 'text-accent'} transition-colors duration-300 leading-snug`}>
                    {edu?.degree}
                  </h3>
                  <p className={`${edu?.color === 'primary' ? 'text-primary' : 'text-accent'} text-sm font-bold mt-1`}>{edu?.institution}</p>
                  <p className="text-muted-foreground text-xs mt-0.5 font-mono">📍 {edu?.location}</p>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">{edu?.description}</p>

              {/* Highlights */}
              <div className="flex flex-wrap gap-2 mb-5">
                {edu?.highlights?.map(h => (
                  <span
                    key={h}
                    className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold glass-card border ${
                      edu?.color === 'primary' ? 'border-primary/15 text-primary/80 hover:border-primary/40' : 'border-accent/15 text-accent/80 hover:border-accent/40'
                    } transition-all duration-300`}
                  >
                    {h}
                  </span>
                ))}
              </div>

              {/* Bottom row */}
              <div className="flex items-center gap-3 pt-4 border-t border-border/40">
                <span className="px-3 py-1.5 rounded-lg font-mono text-xs font-semibold glass-card border border-border/60 text-muted-foreground">
                  📅 {edu?.duration}
                </span>
                <span className={`px-3 py-1.5 rounded-lg font-mono text-xs font-extrabold border glass-card ${
                  edu?.color === 'primary' ? 'text-primary border-primary/30 bg-primary/5' : 'text-accent border-accent/30 bg-accent/5'
                }`}
                  style={{ textShadow: edu?.color === 'primary' ? '0 0 10px rgba(0,212,255,0.5)' : '0 0 10px rgba(0,255,136,0.5)' }}>
                  🏆 {edu?.score}
                </span>
              </div>

              {/* Animated bottom bar */}
              <div className={`mt-4 h-0.5 w-0 group-hover:w-full rounded-full transition-all duration-700 ${
                edu?.color === 'primary' ? 'bg-gradient-to-r from-primary to-secondary' : 'bg-gradient-to-r from-accent to-primary'
              }`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}