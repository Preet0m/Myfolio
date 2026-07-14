'use client';
import React, { useState, useEffect, useRef } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const SKILL_CATEGORIES = [
  {
    title: 'Cloud Platforms',
    icon: '☁️',
    color: 'primary',
    description: 'Multi-cloud infrastructure',
    skills: [
      { name: 'AWS', level: 85, detail: 'EC2, S3, IAM, VPC' },
      { name: 'Azure', level: 55, detail: 'Concepts & Fundamentals' },
      { name: 'GCP', level: 50, detail: 'Concepts & Fundamentals' },
    ],
  },
  {
    title: 'DevOps & Automation',
    icon: '⚙️',
    color: 'accent',
    description: 'Pipeline engineering',
    skills: [
      { name: 'GitLab CI/CD', level: 90, detail: 'Pipeline Engineering' },
      { name: 'Docker', level: 85, detail: 'Containerization' },
      { name: 'Kubernetes', level: 55, detail: 'Fundamentals' },
    ],
  },
  {
    title: 'Systems & Delivery',
    icon: '🖥️',
    color: 'secondary',
    description: 'Infrastructure & ops',
    skills: [
      { name: 'Linux', level: 80, detail: 'Administration & CLI' },
      { name: 'Nginx', level: 75, detail: 'Reverse Proxy Config' },
      { name: 'SSH', level: 80, detail: 'Secure Access Mgmt' },
    ],
  },
  {
    title: 'Languages & Tools',
    icon: '💻',
    color: 'primary',
    description: 'Development stack',
    skills: [
      { name: 'Java', level: 70, detail: 'OOP & Backend' },
      { name: 'Python', level: 65, detail: 'Scripting & Automation' },
      { name: 'Git / GitHub', level: 85, detail: 'Version Control' },
      { name: 'SQL', level: 65, detail: 'Database Queries' },
    ],
  },
];

const BADGE_SKILLS = [
  'AWS EC2', 'AWS S3', 'AWS IAM', 'AWS VPC', 'Docker', 'GitLab CI/CD',
  'Kubernetes', 'Linux', 'Nginx', 'SSH', 'Java', 'Python', 'Git', 'SQL',
  'HTML/CSS', 'Node.js', 'Infrastructure Automation', 'SDLC',
];

const colorMap: Record<string, string> = {
  primary: 'border-primary/15 hover:border-primary/50',
  accent: 'border-accent/15 hover:border-accent/50',
  secondary: 'border-secondary/15 hover:border-secondary/50',
};

const progressColorMap: Record<string, string> = {
  primary: 'from-primary via-primary to-secondary',
  accent: 'from-accent via-accent to-primary',
  secondary: 'from-secondary via-secondary to-primary',
};

const textColorMap: Record<string, string> = {
  primary: 'text-primary',
  accent: 'text-accent',
  secondary: 'text-secondary',
};

const glowMap: Record<string, string> = {
  primary: 'hover:shadow-[0_0_40px_rgba(0,212,255,0.12)]',
  accent: 'hover:shadow-[0_0_40px_rgba(0,255,136,0.12)]',
  secondary: 'hover:shadow-[0_0_40px_rgba(139,92,246,0.12)]',
};

const bgHoverMap: Record<string, string> = {
  primary: 'hover:bg-primary/3',
  accent: 'hover:bg-accent/3',
  secondary: 'hover:bg-secondary/3',
};

function SkillBar({ level, color, visible, delay }: { level: number; color: string; visible: boolean; delay: number }) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (visible) {
      const timer = setTimeout(() => setWidth(level), delay);
      return () => clearTimeout(timer);
    }
  }, [visible, level, delay]);

  return (
    <div className="h-2 bg-border/60 rounded-full overflow-hidden relative">
      <div
        className={`h-full rounded-full bg-gradient-to-r ${progressColorMap[color]} skill-bar-fill`}
        style={{
          width: `${width}%`,
          transition: 'width 1.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          boxShadow: color === 'primary' ? '0 0 12px rgba(0,212,255,0.5)' :
                     color === 'accent' ? '0 0 12px rgba(0,255,136,0.5)' :
                     '0 0 12px rgba(139,92,246,0.5)',
        }}
      />
    </div>
  );
}

export default function SkillsSection() {
  const { ref, visible } = useScrollReveal();
  const [hoveredBadge, setHoveredBadge] = useState<string | null>(null);

  return (
    <section id="skills" className="relative py-24 md:py-32 overflow-hidden">
      {/* Section number watermark */}
      <span className="section-number select-none pointer-events-none">02</span>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] blob-primary opacity-8 pointer-events-none" />
      <div className="absolute inset-0 grid-bg-pattern-fine opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={ref} className={`reveal-hidden ${visible ? 'reveal-visible' : ''} mb-16`}>
          <div className="flex items-center gap-3 mb-4">
            <span className="font-mono text-xs text-primary tracking-widest uppercase">02 / Skills</span>
            <div className="flex-1 h-px bg-gradient-to-r from-primary/50 to-transparent" />
          </div>
          <h2 className="text-section-title font-extrabold text-foreground">
            Tech Stack
          </h2>
          <div className="mt-2 w-16 h-1 rounded-full bg-gradient-to-r from-accent to-primary" />
          <p className="mt-4 text-muted-foreground max-w-xl">
            Hands-on experience across the modern DevOps toolchain — from cloud infrastructure to container orchestration.
          </p>
        </div>

        {/* BENTO GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
          {SKILL_CATEGORIES.map((cat, catIdx) => (
            <div
              key={cat.title}
              className={`glass-card rounded-2xl p-6 border ${colorMap[cat.color]} ${glowMap[cat.color]} ${bgHoverMap[cat.color]} transition-all duration-500 group hover:-translate-y-1 card-depth ${
                catIdx === 0 ? 'md:col-span-2' : catIdx === 1 ? 'md:row-span-2' : ''
              } reveal-hidden ${visible ? `reveal-visible stagger-${catIdx + 1}` : ''}`}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl glass-card-bright flex items-center justify-center text-xl group-hover:scale-110 transition-transform duration-300`}>
                    {cat.icon}
                  </div>
                  <div>
                    <h3 className={`font-bold text-sm ${textColorMap[cat.color]}`}>{cat.title}</h3>
                    <p className="text-xs text-muted-foreground font-mono">{cat.description}</p>
                  </div>
                </div>
                <div className={`w-2 h-2 rounded-full ${cat.color === 'primary' ? 'bg-primary' : cat.color === 'accent' ? 'bg-accent' : 'bg-secondary'} animate-pulse`} />
              </div>
              <div className="space-y-5">
                {cat.skills.map((skill, si) => (
                  <div key={skill.name} className="group/skill">
                    <div className="flex justify-between items-center mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-foreground">{skill.name}</span>
                        <span className="text-xs text-muted-foreground font-mono hidden sm:block">{skill.detail}</span>
                      </div>
                      <span className={`text-xs font-mono font-extrabold ${textColorMap[cat.color]}`}>{skill.level}%</span>
                    </div>
                    <SkillBar
                      level={skill.level}
                      color={cat.color}
                      visible={visible}
                      delay={catIdx * 150 + si * 100 + 300}
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Skill badges */}
        <div className={`reveal-hidden ${visible ? 'reveal-visible stagger-5' : ''}`}>
          <div className="flex items-center gap-3 mb-5">
            <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest">All Technologies</p>
            <div className="flex-1 h-px bg-gradient-to-r from-border to-transparent" />
          </div>
          <div className="flex flex-wrap gap-2.5">
            {BADGE_SKILLS.map((skill, i) => (
              <button
                key={skill}
                onMouseEnter={() => setHoveredBadge(skill)}
                onMouseLeave={() => setHoveredBadge(null)}
                className={`skill-badge-glow px-3.5 py-2 rounded-xl glass-card border border-border/60 text-xs font-mono font-semibold transition-all duration-300 ${
                  hoveredBadge === skill
                    ? 'text-primary border-primary/50 bg-primary/5' :'text-muted-foreground'
                }`}
                style={{
                  transitionDelay: `${i * 20}ms`,
                  animationDelay: `${i * 0.05}s`,
                }}
              >
                {skill}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}