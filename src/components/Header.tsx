'use client';
import React, { useState, useEffect } from 'react';

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Certs', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('hero');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
      setScrolled(scrollTop > 40);

      const sections = navLinks.map(l => l.href.replace('#', ''));
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && scrollTop >= el.offsetTop - 120) {
          setActive(id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    const id = href.replace('#', '');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Scroll progress bar */}
      <div
        className="nav-progress-bar"
        style={{ width: `${scrollProgress}%` }}
      />

      <nav
        className={`fixed top-2 left-0 right-0 z-50 mx-4 md:mx-8 lg:mx-16 rounded-2xl transition-all duration-500 ${
          scrolled
            ? 'glass-card-ultra border border-border/60 shadow-[0_8px_32px_rgba(0,0,0,0.4),0_0_0_1px_rgba(255,255,255,0.04)]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleNav('#hero')}
            className="flex items-center gap-2.5 group"
            aria-label="Go to top"
          >
            <div className="w-9 h-9 rounded-xl glass-card-bright flex items-center justify-center transition-all duration-300 group-hover:neon-glow-cyan group-hover:scale-110 border border-primary/20">
              <span className="font-mono text-sm font-extrabold text-primary">PK</span>
            </div>
            <div className="hidden sm:block">
              <span className="font-bold text-foreground text-sm tracking-wide block leading-none">Preetam Kambar</span>
              <span className="font-mono text-xs text-muted-foreground">Cloud & DevOps</span>
            </div>
          </button>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-0.5">
            {navLinks.map(link => {
              const id = link.href.replace('#', '');
              const isActive = active === id;
              return (
                <button
                  key={link.label}
                  onClick={() => handleNav(link.href)}
                  className={`relative px-3 py-2 text-xs font-semibold rounded-lg transition-all duration-300 group ${
                    isActive
                      ? 'text-primary bg-primary/5' :'text-muted-foreground hover:text-foreground hover:bg-white/3'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full bg-primary" style={{ boxShadow: '0 0 8px rgba(0,212,255,0.8)' }} />
                  )}
                </button>
              );
            })}
          </div>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-3">
            <a
              href="mailto:pritamkambar4@gmail.com"
              className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl glass-card-bright text-primary text-xs font-bold border border-primary/25 hover:border-primary/55 hover:neon-glow-cyan transition-all duration-300 hover:scale-105"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping-slow absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-accent" />
              </span>
              Hire Me
            </a>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5 rounded-xl glass-card border border-border/50 hover:border-primary/30 transition-all duration-300"
              aria-label="Toggle menu"
            >
              <span className={`w-5 h-0.5 bg-foreground rounded-full transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`w-5 h-0.5 bg-foreground rounded-full transition-all duration-300 ${menuOpen ? 'opacity-0 scale-x-0' : ''}`} />
              <span className={`w-5 h-0.5 bg-foreground rounded-full transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden glass-card-ultra border-t border-border/50 rounded-b-2xl px-4 py-4">
            <div className="flex flex-col gap-1">
              {navLinks.map(link => {
                const id = link.href.replace('#', '');
                const isActive = active === id;
                return (
                  <button
                    key={link.label}
                    onClick={() => handleNav(link.href)}
                    className={`text-left px-3 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200 ${
                      isActive
                        ? 'text-primary bg-primary/8 border-l-2 border-primary pl-4' :'text-muted-foreground hover:text-primary hover:bg-primary/5'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
              <div className="mt-2 pt-2 border-t border-border/40">
                <a
                  href="mailto:pritamkambar4@gmail.com"
                  className="flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold text-background transition-all duration-300"
                  style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}
                >
                  Hire Me
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}