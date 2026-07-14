'use client';
import React, { useState, useEffect } from 'react';

export default function Footer() {
  const [year, setYear] = useState('');

  useEffect(() => {
    setYear(new Date()?.getFullYear()?.toString());
  }, []);

  return (
    <footer className="relative overflow-hidden">
      {/* Gradient top line */}
      <div className="footer-gradient-line" />
      {/* Background */}
      <div className="absolute inset-0 grid-bg-pattern opacity-20 pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] blob-primary opacity-8 pointer-events-none" />
      <div className="relative z-10 py-10 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Main footer row */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            {/* Logo + name */}
            <div className="flex items-center gap-3 group">
              <div className="w-9 h-9 rounded-xl glass-card-bright flex items-center justify-center border border-primary/20 group-hover:neon-glow-cyan transition-all duration-300">
                <span className="font-mono text-xs font-extrabold text-primary">PK</span>
              </div>
              <div>
                <span className="text-sm font-bold text-foreground block">Preetam Basavaraj Kambar</span>
                <span className="text-xs font-mono text-muted-foreground">Cloud & DevOps Engineer</span>
              </div>
            </div>

            {/* Links */}
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              {[
                { href: 'https://github.com/Preet0m', label: 'GitHub' },
                { href: 'https://linkedin.com/in/preetam-b-kambar', label: 'LinkedIn' },
                { href: 'mailto:pritamkambar4@gmail.com', label: 'Email' },
              ]?.map(link => (
                <a
                  key={link?.label}
                  href={link?.href}
                  target={link?.href?.startsWith('http') ? '_blank' : undefined}
                  rel={link?.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="hover:text-primary transition-colors duration-300 animated-underline font-medium"
                >
                  {link?.label}
                </a>
              ))}
            </div>

            {/* Copyright */}
            <p className="text-xs text-muted-foreground font-mono">
              © {year} Preetam Kambar
            </p>
          </div>

          {/* Bottom tagline */}
          <div className="mt-6 pt-4 border-t border-border/30 text-center">
            <p className="text-xs font-mono text-muted-foreground">
              Built with{' '}
              <span className="text-primary">Next.js</span> ·{' '}
              <span className="text-accent">TypeScript</span> ·{' '}
              <span className="text-secondary">Tailwind CSS</span>
              {' '}· Deployed with{' '}
              <span className="text-primary">passion</span> 🚀
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}