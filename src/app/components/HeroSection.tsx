'use client';
import React, { useEffect, useRef, useState } from 'react';

const TYPED_STRINGS = [
  'Cloud & DevOps Engineer',
  'CI/CD Pipeline Architect',
  'Infrastructure Automation Expert',
  'AWS Certified Professional',
  'Zero-Downtime Deployment Specialist',
];

const TERMINAL_LINES = [
  { text: '$ git push origin main', delay: 500, color: 'text-muted-foreground' },
  { text: '> Triggering GitLab CI/CD pipeline...', delay: 1100, color: 'text-primary' },
  { text: '> [Stage 1] Build: docker build -t hoobank .', delay: 1900, color: 'text-muted-foreground' },
  { text: '> ✓ Build complete (0:45)', delay: 2700, color: 'text-accent' },
  { text: '> [Stage 2] Deploy: ssh ec2 "docker run -d hoobank"', delay: 3300, color: 'text-muted-foreground' },
  { text: '> ✓ Deploy complete (1:14)', delay: 4100, color: 'text-accent' },
  { text: '> Pipeline Status: LIVE 🚀  Manual Steps: 0', delay: 4900, color: 'text-primary' },
];

const FLOATING_BADGES = [
  { label: 'AWS', color: 'text-primary border-primary/30', delay: '0s', x: '5%', y: '20%' },
  { label: 'Docker', color: 'text-accent border-accent/30', delay: '1.5s', x: '88%', y: '15%' },
  { label: 'GitLab CI', color: 'text-secondary border-secondary/30', delay: '3s', x: '92%', y: '70%' },
  { label: 'Kubernetes', color: 'text-primary border-primary/30', delay: '2s', x: '3%', y: '75%' },
  { label: 'Linux', color: 'text-accent border-accent/30', delay: '4s', x: '50%', y: '88%' },
];

export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [terminalLines, setTerminalLines] = useState<number[]>([]);
  const [typedText, setTypedText] = useState('');
  const [nameVisible, setNameVisible] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Particle network — enhanced with color variation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let mouseX = canvas.width / 2;
    let mouseY = canvas.height / 2;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const onMouse = (e: MouseEvent) => { mouseX = e.clientX; mouseY = e.clientY; };
    window.addEventListener('mousemove', onMouse);

    const COLORS = [
      'rgba(0, 212, 255,',
      'rgba(139, 92, 246,',
      'rgba(0, 255, 136,',
    ];

    type Particle = {
      x: number; y: number; vx: number; vy: number;
      radius: number; opacity: number; colorIdx: number;
      pulse: number; pulseSpeed: number;
    };

    const particles: Particle[] = Array.from({ length: 120 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      radius: Math.random() * 2.5 + 0.5,
      opacity: Math.random() * 0.6 + 0.1,
      colorIdx: Math.floor(Math.random() * COLORS.length),
      pulse: Math.random() * Math.PI * 2,
      pulseSpeed: Math.random() * 0.02 + 0.01,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.pulse += p.pulseSpeed;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        // Mouse attraction
        const dx = mouseX - p.x;
        const dy = mouseY - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 180) {
          p.x += dx * 0.004;
          p.y += dy * 0.004;
        }

        const pulsedOpacity = p.opacity * (0.7 + 0.3 * Math.sin(p.pulse));
        const color = COLORS[p.colorIdx];

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${color}${pulsedOpacity})`;
        ctx.fill();

        // Glow for larger particles
        if (p.radius > 1.5) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 3, 0, Math.PI * 2);
          const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 3);
          gradient.addColorStop(0, `${color}${pulsedOpacity * 0.3})`);
          gradient.addColorStop(1, `${color}0)`);
          ctx.fillStyle = gradient;
          ctx.fill();
        }
      });

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            const alpha = 0.18 * (1 - dist / 130);
            const sameColor = particles[i].colorIdx === particles[j].colorIdx;
            const color = sameColor ? COLORS[particles[i].colorIdx] : 'rgba(0, 212, 255,';
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `${color}${alpha})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouse);
    };
  }, []);

  // Typewriter effect
  useEffect(() => {
    let stringIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timeout: ReturnType<typeof setTimeout>;

    const type = () => {
      const current = TYPED_STRINGS[stringIndex];
      if (!deleting) {
        setTypedText(current.slice(0, charIndex + 1));
        charIndex++;
        if (charIndex === current.length) {
          deleting = true;
          timeout = setTimeout(type, 2200);
          return;
        }
      } else {
        setTypedText(current.slice(0, charIndex - 1));
        charIndex--;
        if (charIndex === 0) {
          deleting = false;
          stringIndex = (stringIndex + 1) % TYPED_STRINGS.length;
        }
      }
      timeout = setTimeout(type, deleting ? 45 : 80);
    };

    timeout = setTimeout(type, 1000);
    return () => clearTimeout(timeout);
  }, []);

  // Name animation
  useEffect(() => {
    setMounted(true);
    setTimeout(() => setNameVisible(true), 400);
  }, []);

  // Terminal lines animation
  useEffect(() => {
    TERMINAL_LINES.forEach((line, i) => {
      setTimeout(() => {
        setTerminalLines(prev => [...prev, i]);
      }, line.delay);
    });
  }, []);

  const NAME = 'PREETAM BASAVARAJ KAMBAR';

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
    >
      {/* Particle canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-0"
        aria-hidden="true"
      />

      {/* Grid background */}
      <div className="absolute inset-0 z-0 grid-bg-pattern opacity-60 pointer-events-none" />

      {/* Aurora atmospheric blobs */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] blob-primary animate-blob-morph opacity-40" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] blob-secondary animate-blob-morph opacity-30" style={{ animationDelay: '4s' }} />
        <div className="absolute top-1/2 right-1/3 w-[400px] h-[400px] blob-accent animate-blob-morph opacity-25" style={{ animationDelay: '8s' }} />
        {/* Aurora ring */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] blob-aurora animate-aurora opacity-30" />
      </div>

      {/* Scan line effect */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="scan-line absolute w-full h-32 pointer-events-none" />
      </div>

      {/* Floating tech badges */}
      {mounted && (
        <div className="absolute inset-0 z-0 pointer-events-none hidden lg:block">
          {FLOATING_BADGES.map((badge) => (
            <div
              key={badge.label}
              className={`absolute px-3 py-1.5 rounded-lg glass-card border ${badge.color} font-mono text-xs font-bold floating-badge opacity-60`}
              style={{
                left: badge.x,
                top: badge.y,
                animationDelay: badge.delay,
              }}
            >
              {badge.label}
            </div>
          ))}
        </div>
      )}

      {/* Dark vignette */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-background/30 via-transparent to-background pointer-events-none" />
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-background/40 via-transparent to-background/40 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">

          {/* Left: Main content */}
          <div className="lg:col-span-7 space-y-6">
            {/* Status badge */}
            <div className="animate-fade-in-up" style={{ animationDelay: '0.2s', opacity: 0, animationFillMode: 'forwards' }}>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-accent/25 text-xs font-mono group hover:border-accent/50 transition-all duration-300">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping-slow absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent" style={{ boxShadow: '0 0 8px rgba(0,255,136,0.8)' }} />
                </span>
                <span className="text-accent font-semibold">Available for opportunities</span>
                <span className="text-muted-foreground">·</span>
                <span className="text-muted-foreground">Open to Cloud & DevOps roles</span>
              </div>
            </div>

            {/* Name with glitch effect */}
            <div className="overflow-hidden">
              <h1 className="text-hero-xl font-extrabold tracking-tight glitch-text" data-text={NAME}>
                {NAME.split('').map((char, i) => (
                  <span
                    key={i}
                    className="hero-title-char"
                    style={{
                      opacity: nameVisible ? 1 : 0,
                      transform: nameVisible ? 'translateY(0) rotateX(0deg)' : 'translateY(40px) rotateX(-40deg)',
                      transitionDelay: `${i * 25}ms`,
                      color: char === ' ' ? 'transparent' : undefined,
                      display: 'inline-block',
                      transition: 'opacity 0.5s ease, transform 0.5s ease, color 0.3s ease, text-shadow 0.3s ease',
                    }}
                  >
                    {char === ' ' ? '\u00A0' : (
                      <span className={
                        i % 7 === 0 ? 'text-primary' :
                        i % 11 === 0 ? 'text-accent' :
                        i % 13 === 0 ? 'text-secondary': 'text-foreground'
                      }>
                        {char}
                      </span>
                    )}
                  </span>
                ))}
              </h1>
            </div>

            {/* Typed role with enhanced cursor */}
            <div className="flex items-center gap-3 h-12">
              <div className="flex items-center gap-2">
                <span className="w-1 h-9 bg-gradient-to-b from-primary to-secondary rounded-full animate-pulse-glow" />
                <span className="font-mono text-xl sm:text-2xl font-bold text-primary neon-text-cyan">
                  {typedText}
                  <span className="typewriter-cursor" />
                </span>
              </div>
            </div>

            {/* Tagline */}
            <p
              className="text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed animate-fade-in-up"
              style={{ animationDelay: '0.8s', opacity: 0, animationFillMode: 'forwards' }}
            >
              Cloud & DevOps engineer with hands-on delivery experience.
              Designed and shipped a live AWS pipeline completing{' '}
              <span className="text-accent font-bold neon-text-green">full build-to-release in under 90 seconds</span>{' '}
              with{' '}
              <span className="text-primary font-bold neon-text-cyan">zero manual steps</span>.
            </p>

            {/* CTAs */}
            <div
              className="flex flex-wrap gap-4 animate-fade-in-up"
              style={{ animationDelay: '1s', opacity: 0, animationFillMode: 'forwards' }}
            >
              <button
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="group relative px-7 py-3.5 rounded-xl font-bold text-sm overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(0,212,255,0.4)]"
                style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}
              >
                <span className="relative z-10 text-background flex items-center gap-2">
                  View My Work
                  <svg className="w-4 h-4 transition-transform group-hover:translate-x-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
                <div className="absolute inset-0 animate-shimmer opacity-0 group-hover:opacity-100" />
              </button>

              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="group px-7 py-3.5 rounded-xl font-bold text-sm glass-card-bright border border-primary/30 text-primary hover:border-primary/60 hover:neon-glow-cyan transition-all duration-300 hover:scale-105 flex items-center gap-2"
              >
                <span>Contact Me</span>
                <svg className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-2 group-hover:translate-x-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                </svg>
              </button>
            </div>

            {/* Social links */}
            <div
              className="flex items-center gap-5 animate-fade-in-up"
              style={{ animationDelay: '1.2s', opacity: 0, animationFillMode: 'forwards' }}
            >
              {[
                {
                  href: 'https://github.com/Preet0m',
                  label: 'Preet0m',
                  icon: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" /></svg>,
                  color: 'hover:text-primary',
                },
                {
                  href: 'https://linkedin.com/in/preetam-b-kambar',
                  label: 'LinkedIn',
                  icon: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>,
                  color: 'hover:text-secondary',
                },
                {
                  href: 'mailto:pritamkambar4@gmail.com',
                  label: 'Email',
                  icon: <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg>,
                  color: 'hover:text-accent',
                },
              ].map((social, i) => (
                <React.Fragment key={social.label}>
                  {i > 0 && <span className="w-1 h-1 rounded-full bg-border" />}
                  <a
                    href={social.href}
                    target={social.href.startsWith('http') ? '_blank' : undefined}
                    rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className={`flex items-center gap-2 text-xs font-mono text-muted-foreground ${social.color} transition-all duration-300 group animated-underline`}
                  >
                    <span className="group-hover:scale-110 transition-transform duration-300">{social.icon}</span>
                    {social.label}
                  </a>
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Right: Terminal + Stats */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {/* Terminal card */}
            <div
              className="glass-card-ultra rounded-2xl overflow-hidden border border-border/60 hover:border-primary/20 transition-all duration-500 animate-fade-in-up card-depth"
              style={{ animationDelay: '0.6s', opacity: 0, animationFillMode: 'forwards' }}
            >
              {/* Terminal header */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-border/50 bg-muted/20">
                <div className="w-3 h-3 rounded-full bg-red-500/80 hover:bg-red-500 transition-colors cursor-pointer" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80 hover:bg-yellow-500 transition-colors cursor-pointer" />
                <div className="w-3 h-3 rounded-full bg-accent/80 hover:bg-accent transition-colors cursor-pointer" />
                <span className="ml-3 font-mono text-xs text-muted-foreground">hoobank-pipeline.yml</span>
                <div className="ml-auto flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                  <span className="font-mono text-xs text-accent">running</span>
                </div>
              </div>
              {/* Terminal body */}
              <div className="p-5 font-mono text-sm space-y-2 min-h-44 bg-gradient-to-b from-transparent to-muted/10">
                {TERMINAL_LINES.map((line, i) => (
                  <div
                    key={i}
                    className={`transition-all duration-500 ${line.color} ${
                      terminalLines.includes(i)
                        ? 'opacity-100 translate-y-0' :'opacity-0 translate-y-3'
                    }`}
                    style={{ transitionDelay: `${i * 50}ms` }}
                  >
                    {line.text}
                  </div>
                ))}
                {terminalLines.length < TERMINAL_LINES.length && (
                  <span className="animate-terminal-blink text-primary text-lg">█</span>
                )}
              </div>
            </div>

            {/* Stat cards */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { value: '< 90s', label: 'Pipeline Speed', sub: 'build-to-deploy', color: 'text-primary', border: 'border-primary/15 hover:border-primary/40', glow: 'hover:shadow-[0_0_30px_rgba(0,212,255,0.15)]' },
                { value: '0', label: 'Manual Steps', sub: 'fully automated', color: 'text-accent', border: 'border-accent/15 hover:border-accent/40', glow: 'hover:shadow-[0_0_30px_rgba(0,255,136,0.15)]' },
                { value: '3', label: 'Cloud Platforms', sub: 'AWS · Azure · GCP', color: 'text-secondary', border: 'border-secondary/15 hover:border-secondary/40', glow: 'hover:shadow-[0_0_30px_rgba(139,92,246,0.15)]' },
                { value: '3', label: 'Certifications', sub: 'earned in 2026', color: 'text-primary', border: 'border-primary/15 hover:border-primary/40', glow: 'hover:shadow-[0_0_30px_rgba(0,212,255,0.15)]' },
              ].map((stat, i) => (
                <div
                  key={stat.label}
                  className={`glass-card rounded-xl p-4 border ${stat.border} ${stat.glow} transition-all duration-400 cursor-default animate-fade-in-up group hover:-translate-y-1`}
                  style={{ animationDelay: `${0.9 + i * 0.12}s`, opacity: 0, animationFillMode: 'forwards' }}
                >
                  <div className={`text-2xl font-extrabold font-mono ${stat.color} group-hover:scale-110 transition-transform duration-300 origin-left`}>{stat.value}</div>
                  <div className="text-xs font-semibold text-foreground mt-1">{stat.label}</div>
                  <div className="text-xs text-muted-foreground mt-0.5 font-mono">{stat.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-float opacity-60">
          <span className="text-xs font-mono text-muted-foreground tracking-widest uppercase">scroll</span>
          <div className="w-5 h-8 rounded-full border border-primary/30 flex items-start justify-center pt-1.5">
            <div className="w-1 h-2 rounded-full bg-primary animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
}