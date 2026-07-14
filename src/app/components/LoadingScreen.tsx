'use client';
import React, { useEffect, useState } from 'react';

export default function LoadingScreen() {
  const [hidden, setHidden] = useState(false);
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState(0);

  const phases = [
    '$ initializing portfolio...',
    '> loading assets',
    '> compiling animations',
    '> deploying experience',
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        const next = prev + Math.random() * 12 + 4;
        if (next >= 100) {
          clearInterval(interval);
          setTimeout(() => setHidden(true), 600);
          return 100;
        }
        setPhase(Math.floor((next / 100) * phases?.length));
        return next;
      });
    }, 80);
    return () => clearInterval(interval);
  }, []);

  if (hidden) return null;

  return (
    <div
      className="loading-screen"
      style={{ opacity: progress >= 100 ? 0 : 1, transition: 'opacity 0.6s ease' }}
    >
      {/* Background grid */}
      <div className="absolute inset-0 grid-bg-pattern opacity-30 pointer-events-none" />
      {/* Atmospheric blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 blob-primary opacity-20 animate-blob-morph pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 blob-secondary opacity-15 animate-blob-morph pointer-events-none" style={{ animationDelay: '3s' }} />
      <div className="flex flex-col items-center gap-8 relative z-10">
        {/* Animated logo with orbit rings */}
        <div className="relative w-28 h-28 flex items-center justify-center">
          {/* Orbit rings */}
          <div className="orbit-ring absolute w-28 h-28 animate-spin-slow" />
          <div className="orbit-ring absolute w-20 h-20 animate-spin-reverse" style={{ borderColor: 'rgba(139,92,246,0.12)' }} />

          {/* Core logo */}
          <div className="w-16 h-16 rounded-2xl glass-card-bright flex items-center justify-center animate-pulse-glow relative z-10 border border-primary/30">
            <span className="font-mono text-xl font-extrabold text-primary neon-text-cyan">PK</span>
          </div>

          {/* Ping ring */}
          <div className="absolute inset-0 rounded-full border border-primary/20 animate-ping-slow" />
        </div>

        {/* Terminal-style loading text */}
        <div className="font-mono text-sm text-center space-y-2 min-h-16">
          {phases?.slice(0, phase + 1)?.map((p, i) => (
            <p
              key={i}
              className={`transition-all duration-300 ${
                i === phase ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              {p}
              {i === phase && <span className="animate-terminal-blink ml-1">_</span>}
            </p>
          ))}
        </div>

        {/* Progress bar */}
        <div className="w-64 space-y-2">
          <div className="h-1 bg-border rounded-full overflow-hidden">
            <div
              className="h-full progress-bar-fill rounded-full transition-all duration-100"
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
          <div className="flex justify-between items-center">
            <span className="font-mono text-xs text-muted-foreground">Loading portfolio</span>
            <span className="font-mono text-xs text-primary font-bold">{Math.min(Math.round(progress), 100)}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}