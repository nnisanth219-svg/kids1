'use client';
import React, { useEffect, useRef } from 'react';

interface MarginNoteProps {
  quote: string;
  author: string;
  context: string;
  align?: 'left' | 'center' | 'right';
}

export default function MarginNote({ quote, author, context, align = 'center' }: MarginNoteProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const els = entry.target.querySelectorAll('.reveal-hidden, .reveal-scale');
            els.forEach((el) => el.classList.add('is-visible'));
          }
        });
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const alignClass =
    align === 'left' ? 'text-left' : align === 'right' ? 'text-right' : 'text-center';

  return (
    <div ref={ref} className={`py-16 md:py-20 overflow-hidden ${alignClass}`}>
      <div className="max-w-3xl mx-auto px-6">
        <div
          className="reveal-scale inline-block relative"
          style={{
            background: 'rgba(198,123,92,0.08)',
            borderLeft: align === 'left' ? '3px solid #C67B5C' : 'none',
            borderRight: align === 'right' ? '3px solid #C67B5C' : 'none',
            padding: '2rem 2.5rem',
            borderRadius: '4px',
          }}
        >
          {/* Quote mark */}
          <span
            className="absolute font-display"
            style={{
              fontSize: '6rem',
              lineHeight: 0,
              color: '#C67B5C',
              opacity: 0.2,
              top: '1.5rem',
              left: align === 'right' ? 'auto' : '1rem',
              right: align === 'right' ? '1rem' : 'auto',
            }}
          >
            "
          </span>

          <p
            className="font-display text-2xl md:text-3xl text-blackberry leading-relaxed italic relative z-10"
            style={{ fontWeight: 300 }}
          >
            {quote}
          </p>

          <div className="mt-4 flex items-center gap-2" style={{ justifyContent: align === 'center' ? 'center' : align === 'right' ? 'flex-end' : 'flex-start' }}>
            <div className="w-6 h-px bg-terracotta" />
            <p className="text-sm font-medium text-bark">
              {author}
            </p>
            <span className="text-blackberry/30 text-xs">·</span>
            <p className="text-xs text-blackberry/50 italic">{context}</p>
          </div>
        </div>
      </div>
    </div>
  );
}