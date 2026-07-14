'use client';
import React, { useState } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const CERTS = [
  {
    title: 'AWS Cloud Practitioner Essentials',
    issuer: 'AWS Training & Certification',
    date: 'May 2026',
    icon: '☁️',
    color: 'primary',
    badgeColor: 'border-primary/25 bg-primary/5',
    textColor: 'text-primary',
    glowColor: 'rgba(0,212,255,',
    description: 'Foundational cloud concepts, AWS core services, security, architecture, pricing, and support.',
    skills: ['EC2', 'S3', 'IAM', 'VPC', 'CloudWatch'],
  },
  {
    title: 'AI – DevOps Engineer Foundation Course',
    issuer: 'Reliance Foundation Skilling Academy',
    date: 'May 2026',
    icon: '🤖',
    color: 'secondary',
    badgeColor: 'border-secondary/25 bg-secondary/5',
    textColor: 'text-secondary',
    glowColor: 'rgba(139,92,246,',
    description: 'AI-powered DevOps workflows, automation strategies, and modern engineering foundations.',
    skills: ['AI/ML Ops', 'Automation', 'DevOps', 'CI/CD'],
  },
  {
    title: 'Career Essentials in Generative AI',
    issuer: 'Microsoft & LinkedIn Learning',
    date: 'June 2026',
    icon: '✨',
    color: 'accent',
    badgeColor: 'border-accent/25 bg-accent/5',
    textColor: 'text-accent',
    glowColor: 'rgba(0,255,136,',
    description: 'Generative AI fundamentals, responsible AI use, and practical applications in engineering.',
    skills: ['Generative AI', 'LLMs', 'Prompt Eng.', 'Responsible AI'],
  },
];

export default function CertificationsSection() {
  const { ref, visible } = useScrollReveal();
  const [flipped, setFlipped] = useState<number | null>(null);

  return (
    <section id="certifications" className="relative py-20 md:py-28 overflow-hidden">
      {/* Section number watermark */}
      <span className="section-number select-none pointer-events-none">06</span>
      <div className="absolute top-0 right-0 w-[400px] h-[400px] blob-secondary opacity-12 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] blob-accent opacity-10 pointer-events-none" />
      <div className="absolute inset-0 grid-bg-pattern opacity-25 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={ref} className={`reveal-hidden ${visible ? 'reveal-visible' : ''} mb-12`}>
          <div className="flex items-center gap-3 mb-4">
            <span className="font-mono text-xs text-primary tracking-widest uppercase">06 / Certifications</span>
            <div className="flex-1 h-px bg-gradient-to-r from-primary/50 to-transparent" />
          </div>
          <h2 className="text-section-title font-extrabold text-foreground">Certifications</h2>
          <div className="mt-2 w-16 h-1 rounded-full bg-gradient-to-r from-secondary to-primary" />
          <p className="mt-4 text-muted-foreground">Hover to reveal details.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {CERTS?.map((cert, i) => (
            <div
              key={cert?.title}
              className={`cert-card relative h-64 cursor-pointer reveal-hidden ${visible ? `reveal-visible stagger-${i + 2}` : ''}`}
              style={{ perspective: '1200px' }}
              onMouseEnter={() => setFlipped(i)}
              onMouseLeave={() => setFlipped(null)}
            >
              <div
                className="w-full h-full transition-all duration-600"
                style={{
                  transformStyle: 'preserve-3d',
                  transform: flipped === i ? 'rotateY(180deg)' : 'rotateY(0deg)',
                  transition: 'transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                }}
              >
                {/* Front */}
                <div
                  className={`absolute inset-0 glass-card rounded-2xl p-6 border ${cert?.badgeColor} flex flex-col justify-between overflow-hidden card-depth`}
                  style={{
                    backfaceVisibility: 'hidden',
                    boxShadow: flipped === i ? `0 0 40px ${cert?.glowColor}0.2)` : 'none',
                    transition: 'box-shadow 0.3s ease',
                  }}
                >
                  <div className="cert-shine absolute inset-0 pointer-events-none rounded-2xl" />

                  {/* Top row */}
                  <div className="flex items-start justify-between">
                    <div className={`w-14 h-14 rounded-2xl glass-card-bright flex items-center justify-center text-2xl border ${cert?.badgeColor}`}>
                      {cert?.icon}
                    </div>
                    <div className="text-right">
                      <span className={`font-mono text-xs font-extrabold ${cert?.textColor}`}>{cert?.date}</span>
                      <div className="flex items-center gap-1.5 mt-1 justify-end">
                        <div className={`w-1.5 h-1.5 rounded-full ${cert?.color === 'primary' ? 'bg-primary' : cert?.color === 'accent' ? 'bg-accent' : 'bg-secondary'} animate-pulse`} />
                        <span className="text-xs text-muted-foreground font-mono">Verified</span>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div>
                    <h3 className="font-extrabold text-foreground leading-snug text-sm mb-1.5">{cert?.title}</h3>
                    <p className={`text-xs ${cert?.textColor} font-semibold`}>{cert?.issuer}</p>
                  </div>

                  {/* Hover hint */}
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="font-mono">Hover for details</span>
                    <svg className="w-3 h-3 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </div>

                  {/* Animated bottom bar */}
                  <div className={`absolute bottom-0 left-0 right-0 h-0.5 rounded-b-2xl bg-gradient-to-r ${
                    cert?.color === 'primary' ? 'from-primary to-secondary' :
                    cert?.color === 'accent'? 'from-accent to-primary' : 'from-secondary to-primary'
                  } opacity-50`} />
                </div>

                {/* Back */}
                <div
                  className={`absolute inset-0 glass-card rounded-2xl p-6 border ${cert?.badgeColor} flex flex-col justify-between overflow-hidden card-depth`}
                  style={{
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                    background: `linear-gradient(135deg, ${cert?.glowColor}0.08) 0%, rgba(8,8,20,0.95) 100%)`,
                  }}
                >
                  {/* Icon */}
                  <div className={`text-4xl`}>{cert?.icon}</div>

                  {/* Content */}
                  <div>
                    <h3 className={`font-extrabold ${cert?.textColor} text-sm mb-2`}>{cert?.title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed mb-3">{cert?.description}</p>

                    {/* Skills */}
                    <div className="flex flex-wrap gap-1.5">
                      {cert?.skills?.map(s => (
                        <span
                          key={s}
                          className={`px-2 py-0.5 rounded-md text-xs font-mono font-semibold border ${cert?.badgeColor} ${cert?.textColor}`}
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Verified badge */}
                  <div className="flex items-center gap-2 p-2 rounded-lg bg-accent/5 border border-accent/20">
                    <div className="w-2 h-2 rounded-full bg-accent animate-pulse" style={{ boxShadow: '0 0 8px rgba(0,255,136,0.8)' }} />
                    <span className="text-xs text-accent font-mono font-bold">✓ Verified Certification</span>
                  </div>

                  {/* Animated bottom bar */}
                  <div className={`absolute bottom-0 left-0 right-0 h-0.5 rounded-b-2xl bg-gradient-to-r ${
                    cert?.color === 'primary' ? 'from-primary to-secondary' :
                    cert?.color === 'accent'? 'from-accent to-primary' : 'from-secondary to-primary'
                  }`} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}