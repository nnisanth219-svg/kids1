'use client';
import React, { useState, useEffect } from 'react';
import AppLogo from '@/components/ui/AppLogo';

interface HeaderProps {
  onBooking: () => void;
}

export default function Header({ onBooking }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-cream/90 backdrop-blur-md border-b border-linen-dark shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between">
        <AppLogo
          text="Atelier"
          iconName="SparklesIcon"
          size={28}
          className="text-blackberry font-display font-semibold text-xl tracking-tight"
        />

        <div className="hidden md:flex items-center gap-7 text-sm font-medium text-blackberry/60">
          {['Sessions', 'Gallery', 'About', 'Gift'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="hover:text-blackberry transition-colors duration-200"
            >
              {item}
            </a>
          ))}
        </div>

        <button
          onClick={onBooking}
          className="btn-primary text-sm px-5 py-2.5 hidden md:block"
        >
          Save Their Spot
        </button>
      </nav>
    </header>
  );
}