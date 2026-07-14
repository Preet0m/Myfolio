'use client';
import React, { useRef, useEffect } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const PROJECTS = [
  {
    id: 'hoobank',
    title: 'HOOBANK Deployment',
    date: 'May 2026',
    headline: 'Production CI/CD Pipeline — Build-to-Deploy in Under 90 Seconds',
    description: 'Engineered a production-grade CI/CD pipeline from the ground up for a Vite-based web application, cutting the full build-to-deploy cycle to 1 min 14 sec with zero queue delay.',
    bullets: [
      'Full build-to-deploy cycle: 1 min 14 sec — zero queue delay',
      'Containerized with Docker, provisioned on AWS EC2, Nginx reverse proxy for live traffic',
      'Replaced all manual release steps with automated GitLab CI/CD workflow',
      'SSH key-based authentication + Linux CLI hardening — no password-based entry',
    ],
    tech: ['AWS', 'Docker', 'GitLab CI/CD', 'Nginx', 'EC2', 'Linux'],
    metric: { value: '1:14', label: 'Deploy Time' },
    color: 'primary',
    gradient: 'from-primary/15 via-transparent to-secondary/8',
    borderGlow: 'hover:border-primary/50',
    shadowGlow: 'hover:shadow-[0_0_60px_rgba(0,212,255,0.12),0_20px_60px_rgba(0,0,0,0.5)]',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1b7bd2969-1779628662236.png",
    imageAlt: 'Dark server room with glowing blue LED lights and rack-mounted servers in a data center',
    accentColor: 'rgba(0,212,255,',
  },
  {
    id: 'cicd',
    title: 'CI/CD Automation',
    date: 'April 2026',
    headline: 'Automated React App Deployment Pipeline',
    description: "Consolidated a React application's build, test, and deploy stages into a single automated GitLab pipeline with zero manual checkpoints — establishing a repeatable personal approach to release engineering.",
    bullets: [
      'Single automated GitLab pipeline: build → test → deploy, zero manual checkpoints',
      'Established repeatable automation-first pipeline design carried forward to HOOBANK',
    ],
    tech: ['React', 'GitLab CI/CD', 'Node.js', 'Git'],
    metric: { value: '0', label: 'Manual Steps' },
    color: 'accent',
    gradient: 'from-accent/15 via-transparent to-primary/8',
    borderGlow: 'hover:border-accent/50',
    shadowGlow: 'hover:shadow-[0_0_60px_rgba(0,255,136,0.12),0_20px_60px_rgba(0,0,0,0.5)]',
    image: "https://images.unsplash.com/photo-1518933165971-611dbc9c412d",
    imageAlt: 'Dark computer screen displaying colorful code syntax highlighting in a code editor',
    accentColor: 'rgba(0,255,136,',
  },
];

function TiltCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const onMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const rotateX = (y - cy) / cy * -8;
      const rotateY = (x - cx) / cx * 8;
      card.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(12px)`;
    };

    const onLeave = () => {
      card.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
      card.style.transition = 'transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    };

    const onEnter = () => {
      card.style.transition = 'transform 0.08s ease';
    };

    card.addEventListener('mousemove', onMove);
    card.addEventListener('mouseleave', onLeave);
    card.addEventListener('mouseenter', onEnter);
    return () => {
      card.removeEventListener('mousemove', onMove);
      card.removeEventListener('mouseleave', onLeave);
      card.removeEventListener('mouseenter', onEnter);
    };
  }, []);

  return (
    <div ref={cardRef} className={`${className} transition-transform duration-100`} style={{ transformStyle: 'preserve-3d' }}>
      {children}
    </div>
  );
}

export default function ProjectsSection() {
  const { ref, visible } = useScrollReveal();

  return (
    <section id="projects" className="relative py-24 md:py-32 overflow-hidden">
      {/* Section number watermark */}
      <span className="section-number select-none pointer-events-none">03</span>

      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] blob-accent opacity-12 pointer-events-none" />
      <div className="absolute top-0 left-0 w-[400px] h-[400px] blob-secondary opacity-10 pointer-events-none" />
      <div className="absolute inset-0 grid-bg-pattern opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={ref} className={`reveal-hidden ${visible ? 'reveal-visible' : ''} mb-16`}>
          <div className="flex items-center gap-3 mb-4">
            <span className="font-mono text-xs text-primary tracking-widest uppercase">03 / Projects</span>
            <div className="flex-1 h-px bg-gradient-to-r from-primary/50 to-transparent" />
          </div>
          <h2 className="text-section-title font-extrabold text-foreground">
            Shipped to Production
          </h2>
          <div className="mt-2 w-16 h-1 rounded-full bg-gradient-to-r from-secondary to-accent" />
          <p className="mt-4 text-muted-foreground max-w-xl">
            Real pipelines, real infrastructure, real deployments — not just tutorials.
          </p>
        </div>

        {/* Project cards grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {PROJECTS.map((project, i) => (
            <TiltCard
              key={project.id}
              className={`reveal-hidden ${visible ? `reveal-visible stagger-${i + 2}` : ''}`}
            >
              <div
                className={`glass-card rounded-2xl overflow-hidden border border-border/50 ${project.borderGlow} ${project.shadowGlow} transition-all duration-500 group h-full card-depth holo-card`}
              >
                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    className="w-full h-full object-cover opacity-40 group-hover:opacity-65 group-hover:scale-110 transition-all duration-800"
                    style={{ transition: 'opacity 0.7s ease, transform 0.8s ease' }}
                  />
                  <div className={`absolute inset-0 bg-gradient-to-b ${project.gradient}`} />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-card/95" />

                  {/* Overlay content */}
                  <div className="absolute inset-0 p-5 flex flex-col justify-between">
                    <div className="flex items-start justify-between">
                      <span className={`font-mono text-xs font-bold px-3 py-1.5 rounded-lg glass-card border ${
                        project.color === 'primary' ? 'border-primary/40 text-primary' : 'border-accent/40 text-accent'
                      }`}>
                        {project.date}
                      </span>
                      <div className="text-right glass-card rounded-xl px-3 py-2 border border-border/50">
                        <div className={`font-mono text-2xl font-extrabold ${project.color === 'primary' ? 'text-primary neon-text-cyan' : 'text-accent neon-text-green'}`}>
                          {project.metric.value}
                        </div>
                        <div className="text-xs text-foreground/80 font-mono">{project.metric.label}</div>
                      </div>
                    </div>
                    {/* Bottom label */}
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${project.color === 'primary' ? 'bg-primary' : 'bg-accent'} animate-pulse`} />
                      <span className={`text-xs font-mono font-bold ${project.color === 'primary' ? 'text-primary' : 'text-accent'}`}>
                        PRODUCTION LIVE
                      </span>
                    </div>
                  </div>

                  {/* Shimmer on hover */}
                  <div className="absolute inset-0 animate-shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className={`text-xl font-extrabold text-foreground mb-1 group-hover:${project.color === 'primary' ? 'text-primary' : 'text-accent'} transition-colors duration-300`}>
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed font-medium">
                    {project.headline}
                  </p>

                  <ul className="space-y-2.5 mb-6">
                    {project.bullets.map((bullet, bi) => (
                      <li key={bi} className="flex items-start gap-2.5 text-sm text-muted-foreground group/bullet">
                        <span className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${project.color === 'primary' ? 'bg-primary' : 'bg-accent'} group-hover/bullet:scale-150 transition-transform duration-300`} />
                        <span className="group-hover/bullet:text-foreground transition-colors duration-300">{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold glass-card border border-border/60 text-muted-foreground group-hover:border-${project.color}/25 group-hover:text-${project.color === 'primary' ? 'primary' : 'accent'} transition-all duration-300`}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
