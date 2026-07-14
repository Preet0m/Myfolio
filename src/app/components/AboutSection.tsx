'use client';
import React, { useEffect, useRef, useState } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const COUNTERS = [
  { end: 90, suffix: 's', label: 'Build-to-Deploy', sublabel: 'pipeline cycle time', color: 'text-primary', border: 'border-primary/20', glow: 'hover:shadow-[0_0_30px_rgba(0,212,255,0.15)]', bg: 'hover:bg-primary/5' },
  { end: 0, suffix: '', label: 'Manual Steps', sublabel: 'fully automated', color: 'text-accent', border: 'border-accent/20', glow: 'hover:shadow-[0_0_30px_rgba(0,255,136,0.15)]', bg: 'hover:bg-accent/5' },
  { end: 3, suffix: '', label: 'Cloud Platforms', sublabel: 'AWS · Azure · GCP', color: 'text-secondary', border: 'border-secondary/20', glow: 'hover:shadow-[0_0_30px_rgba(139,92,246,0.15)]', bg: 'hover:bg-secondary/5' },
  { end: 3, suffix: '', label: 'Certifications', sublabel: 'earned in 2026', color: 'text-primary', border: 'border-primary/20', glow: 'hover:shadow-[0_0_30px_rgba(0,212,255,0.15)]', bg: 'hover:bg-primary/5' },
  { end: 2, suffix: '', label: 'Projects Shipped', sublabel: 'production-grade', color: 'text-accent', border: 'border-accent/20', glow: 'hover:shadow-[0_0_30px_rgba(0,255,136,0.15)]', bg: 'hover:bg-accent/5' },
];

function AnimatedCounter({ end, suffix, color }: { end: number; suffix: string; color: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const startTime = performance.now();
          const animate = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 4);
            setCount(Math.round(eased * end));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end]);

  return (
    <span ref={ref} className={`font-mono font-extrabold text-4xl md:text-5xl ${color}`}
      style={{ textShadow: color.includes('primary') ? '0 0 20px rgba(0,212,255,0.4)' : color.includes('accent') ? '0 0 20px rgba(0,255,136,0.4)' : '0 0 20px rgba(139,92,246,0.4)' }}>
      {count}{suffix}
    </span>
  );
}

export default function AboutSection() {
  const { ref, visible } = useScrollReveal();

  return (
    <section id="about" className="relative py-24 md:py-32 overflow-hidden">
      {/* Section number watermark */}
      <span className="section-number select-none pointer-events-none">01</span>

      {/* Background */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] blob-primary opacity-15 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] blob-secondary opacity-12 pointer-events-none" />
      <div className="absolute inset-0 hex-bg opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div
          ref={ref}
          className={`reveal-hidden ${visible ? 'reveal-visible' : ''} mb-16`}
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="font-mono text-xs text-primary tracking-widest uppercase">01 / About</span>
            <div className="flex-1 h-px bg-gradient-to-r from-primary/50 to-transparent" />
          </div>
          <h2 className="text-section-title font-extrabold text-foreground">
            Who am I?
          </h2>
          <div className="mt-2 w-16 h-1 rounded-full bg-gradient-to-r from-primary to-secondary" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left: Text */}
          <div className={`reveal-hidden ${visible ? 'reveal-visible stagger-2' : ''} space-y-6`}>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              Cloud & DevOps engineer entering the field with{' '}
              <span className="text-foreground font-semibold">hands-on delivery experience</span>:{' '}
              designed and shipped a live AWS pipeline completing full build-to-release cycles in{' '}
              <span className="text-primary font-bold font-mono neon-text-cyan">under 90 seconds</span>{' '}
              with{' '}
              <span className="text-accent font-bold neon-text-green">zero manual steps</span>.
            </p>
            <p className="text-base text-muted-foreground leading-relaxed">
              Trained across <span className="text-primary font-semibold">AWS</span>, <span className="text-primary font-semibold">Docker</span>, <span className="text-primary font-semibold">GitLab CI/CD</span>, and <span className="text-primary font-semibold">Linux</span> through a formal certification path anchored by AWS Cloud Practitioner. Comfortable operating within SDLC-driven, client-facing delivery models, with an automation-first approach ready to apply to cloud migration and infrastructure automation work.
            </p>

            {/* Enhanced Code snippet */}
            <div className="glass-card-ultra rounded-2xl overflow-hidden border border-border/60 hover:border-primary/20 transition-all duration-500 card-depth group">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-border/50 bg-muted/30">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                <div className="w-2.5 h-2.5 rounded-full bg-accent/70" />
                <span className="ml-2 font-mono text-xs text-muted-foreground">pipeline.yml</span>
                <div className="ml-auto flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                  <span className="font-mono text-xs text-accent">live</span>
                </div>
              </div>
              <pre className="p-5 font-mono text-xs text-muted-foreground overflow-x-auto leading-relaxed bg-gradient-to-b from-transparent to-muted/10">
                <span className="text-secondary font-bold">pipeline:</span>{'\n'}
                {'  '}<span className="text-muted-foreground"># Stage 1: Build</span>{'\n'}
                {'  '}<span className="text-primary font-semibold">build:</span>{'\n'}
                {'    '}<span className="text-muted-foreground">script:</span> <span className="text-accent">docker build -t hoobank .</span>{'\n'}
                {'    '}<span className="text-muted-foreground">time:</span> <span className="text-foreground font-bold">&quot;0:45&quot;</span>{'\n'}
                {'  '}<span className="text-muted-foreground"># Stage 2: Deploy</span>{'\n'}
                {'  '}<span className="text-primary font-semibold">deploy:</span>{'\n'}
                {'    '}<span className="text-muted-foreground">script:</span> <span className="text-accent">ssh ec2 &quot;docker run -d -p 80:80 hoobank&quot;</span>{'\n'}
                {'    '}<span className="text-muted-foreground">time:</span> <span className="text-foreground font-bold">&quot;1:14&quot;</span>{'\n'}
                {'  '}<span className="text-primary font-semibold">manual_steps:</span> <span className="text-accent font-bold">0</span>{' '}<span className="text-secondary"># ← automation-first</span>
              </pre>
            </div>

            {/* Links */}
            <div className="flex gap-5">
              {[
                {
                  href: 'https://github.com/Preet0m',
                  label: 'GitHub',
                  icon: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" /></svg>,
                },
                {
                  href: 'https://linkedin.com/in/preetam-b-kambar',
                  label: 'LinkedIn',
                  icon: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>,
                },
              ].map(link => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-all duration-300 font-medium group animated-underline"
                >
                  <span className="group-hover:scale-110 transition-transform duration-300">{link.icon}</span>
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Right: Counters */}
          <div className={`reveal-hidden ${visible ? 'reveal-visible stagger-3' : ''}`}>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {COUNTERS.map((counter, i) => (
                <div
                  key={counter.label}
                  className={`glass-card rounded-2xl p-5 border ${counter.border} ${counter.glow} ${counter.bg} transition-all duration-400 cursor-default group hover:-translate-y-2 card-depth ${
                    i === 0 ? 'col-span-2 sm:col-span-1' : ''
                  }`}
                >
                  <AnimatedCounter end={counter.end} suffix={counter.suffix} color={counter.color} />
                  <div className="mt-3">
                    <p className="text-sm font-bold text-foreground">{counter.label}</p>
                    <p className="text-xs text-muted-foreground mt-0.5 font-mono">{counter.sublabel}</p>
                  </div>
                  <div className={`mt-4 h-0.5 w-8 rounded-full bg-border group-hover:w-full transition-all duration-700 ${
                    counter.color.includes('primary') ? 'group-hover:bg-primary' :
                    counter.color.includes('accent') ? 'group-hover:bg-accent' :
                    'group-hover:bg-secondary'
                  }`} style={{ background: 'linear-gradient(90deg, currentColor, transparent)' }} />
                </div>
              ))}
            </div>

            {/* Availability card */}
            <div className="mt-4 glass-card rounded-2xl p-5 border border-accent/15 hover:border-accent/30 transition-all duration-400 group hover:-translate-y-1">
              <div className="flex items-center gap-3 mb-3">
                <div className="relative flex h-3 w-3">
                  <span className="animate-ping-slow absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-accent" style={{ boxShadow: '0 0 10px rgba(0,255,136,0.8)' }} />
                </div>
                <span className="text-accent font-bold text-sm">Open to Work</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Actively seeking <span className="text-foreground font-semibold">Cloud & DevOps</span> roles. Available immediately for full-time positions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}