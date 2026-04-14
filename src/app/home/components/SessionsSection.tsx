'use client';
import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

interface SessionsSectionProps {
  onBooking: () => void;
}

const sessions = [
  {
    title: 'Week-Long Camp',
    tagline: 'Five full days in the barn.',
    description:
      'Monday through Friday, 9am to 3pm. Each week focuses on one medium — printmaking, ceramics, textile, or plein air — with a Friday show at the clothesline.',
    price: '$385',
    unit: '/ week',
    spotsLeft: 'Sessions filling fast',
    icon: 'SunIcon',
    accent: '#4A6741',
    bg: 'rgba(74,103,65,0.07)',
  },
  {
    title: 'Drop-In Saturday',
    tagline: 'No commitment. All the mess.',
    description:
      'Any Saturday, 10am to 1pm. Walk in, pick a project from the day\'s table, and leave with something you made. Ages 5–14, no experience needed.',
    price: '$65',
    unit: '/ session',
    spotsLeft: '8 spots this Saturday',
    icon: 'SparklesIcon',
    accent: '#C67B5C',
    bg: 'rgba(198,123,92,0.07)',
  },
  {
    title: 'Holiday Workshop',
    tagline: 'A full day for something special.',
    description:
      'Themed around the season — a Fourth of July cyanotype, a Labor Day textile weave. Full-day 9am–4pm with a shared lunch under the oaks.',
    price: '$95',
    unit: '/ day',
    spotsLeft: '7 spots for Aug 29',
    icon: 'StarIcon',
    accent: '#2C1E3D',
    bg: 'rgba(44,30,61,0.05)',
  },
];

export default function SessionsSection({ onBooking }: SessionsSectionProps) {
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
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="sessions" ref={ref} className="py-24 md:py-32" style={{ background: 'var(--color-cream)' }}>
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="text-center mb-14">
          <span
            className="reveal-hidden inline-block text-xs font-semibold tracking-widest uppercase mb-3 px-3 py-1 rounded-full"
            style={{ background: 'rgba(74,103,65,0.1)', color: '#4A6741' }}
          >
            Sessions & Pricing
          </span>
          <h2 className="reveal-hidden stagger-1 font-display text-4xl md:text-5xl text-blackberry leading-tight mt-2">
            Pick your kind of Tuesday.
          </h2>
          <p className="reveal-hidden stagger-2 text-blackberry/55 text-lg mt-4 max-w-lg mx-auto">
            Week-long immersions, Saturday drop-ins, and holiday workshops — all in the barn.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {sessions.map((s, i) => (
            <div
              key={s.title}
              className={`reveal-hidden stagger-${i + 2} rounded-3xl p-7 flex flex-col`}
              style={{
                background: s.bg,
                border: `1.5px solid ${s.accent}22`,
              }}
            >
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center mb-5"
                style={{ background: s.accent + '18' }}
              >
                <Icon name={s.icon as any} size={20} variant="outline" style={{ color: s.accent } as React.CSSProperties} />
              </div>

              <h3 className="font-display text-2xl text-blackberry mb-1">{s.title}</h3>
              <p className="text-sm font-medium mb-3" style={{ color: s.accent }}>
                {s.tagline}
              </p>
              <p className="text-blackberry/60 text-sm leading-relaxed flex-1">{s.description}</p>

              <div className="mt-6 flex items-end justify-between">
                <div>
                  <span className="font-display text-3xl text-blackberry">{s.price}</span>
                  <span className="text-blackberry/40 text-sm ml-1">{s.unit}</span>
                </div>
                <span
                  className="text-xs font-medium px-2.5 py-1 rounded-full"
                  style={{ background: s.accent + '18', color: s.accent }}
                >
                  {s.spotsLeft}
                </span>
              </div>

              <button
                onClick={onBooking}
                className="mt-5 w-full py-3 rounded-full text-sm font-semibold transition-all duration-200"
                style={{
                  background: s.accent,
                  color: '#fff',
                  boxShadow: `0 4px 14px ${s.accent}30`,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.opacity = '0.88';
                  (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-1px)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.opacity = '1';
                  (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(0)';
                }}
              >
                Save Their Spot
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}