'use client';
import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

interface CamperWork {
  src: string;
  alt: string;
  name: string;
  age: number;
  caption: string;
  rotation?: number;
}

interface GallerySectionProps {
  medium: string;
  tagline: string;
  description: string;
  color: string;
  works: CamperWork[];
  layout: 'hero-left' | 'hero-right' | 'cascade' | 'grid';
}

export default function GallerySection({
  medium,
  tagline,
  description,
  color,
  works,
  layout,
}: GallerySectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const els = entry.target.querySelectorAll('.reveal-hidden, .reveal-hidden-left, .reveal-hidden-right, .reveal-scale');
            els.forEach((el) => el.classList.add('is-visible'));
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 md:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        {/* Medium label */}
        <div className="reveal-hidden stagger-1 mb-10 md:mb-14 flex items-center gap-4">
          <span
            className="text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full"
            style={{ background: color + '22', color }}
          >
            {medium}
          </span>
          <div className="flex-1 h-px" style={{ background: color + '33' }} />
        </div>

        {layout === 'hero-left' && (
          <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
            {/* Featured work */}
            <div className="reveal-hidden-left stagger-2">
              <div
                className="photo-lift rounded-2xl overflow-hidden"
                style={{
                  transform: `rotate(${works[0]?.rotation ?? -1}deg)`,
                  background: '#fff',
                  padding: '8px 8px 28px 8px',
                  boxShadow: '3px 6px 20px rgba(44,30,61,0.18)',
                }}
              >
                <AppImage
                  src={works[0]?.src ?? ''}
                  alt={works[0]?.alt ?? ''}
                  className="w-full object-cover"
                  style={{ height: '380px' } as React.CSSProperties}
                />
                <p className="camper-caption text-center mt-2">
                  {works[0]?.name}, age {works[0]?.age} · {works[0]?.caption}
                </p>
              </div>
            </div>

            {/* Text + smaller works */}
            <div className="space-y-6">
              <h2 className="reveal-hidden stagger-2 font-display text-4xl md:text-5xl text-blackberry leading-tight">
                {tagline}
              </h2>
              <p className="reveal-hidden stagger-3 text-blackberry/60 text-lg leading-relaxed max-w-md">
                {description}
              </p>

              <div className="reveal-hidden stagger-4 grid grid-cols-2 gap-4 mt-6">
                {works.slice(1, 3).map((work, i) => (
                  <div
                    key={i}
                    className="photo-lift overflow-hidden"
                    style={{
                      transform: `rotate(${work.rotation ?? (i % 2 === 0 ? 1.5 : -1.5)}deg)`,
                      background: '#fff',
                      padding: '5px 5px 18px 5px',
                      boxShadow: '2px 4px 12px rgba(44,30,61,0.14)',
                      borderRadius: '4px',
                    }}
                  >
                    <AppImage
                      src={work.src}
                      alt={work.alt}
                      className="w-full object-cover"
                      style={{ height: '140px' } as React.CSSProperties}
                    />
                    <p className="camper-caption text-center" style={{ fontSize: '0.7rem' }}>
                      {work.name}, {work.age}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {layout === 'hero-right' && (
          <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
            {/* Text + smaller works */}
            <div className="space-y-6 order-2 md:order-1">
              <h2 className="reveal-hidden stagger-2 font-display text-4xl md:text-5xl text-blackberry leading-tight">
                {tagline}
              </h2>
              <p className="reveal-hidden stagger-3 text-blackberry/60 text-lg leading-relaxed max-w-md">
                {description}
              </p>
              <div className="reveal-hidden stagger-4 grid grid-cols-2 gap-4 mt-6">
                {works.slice(1, 3).map((work, i) => (
                  <div
                    key={i}
                    className="photo-lift overflow-hidden"
                    style={{
                      transform: `rotate(${work.rotation ?? (i % 2 === 0 ? -2 : 2)}deg)`,
                      background: '#fff',
                      padding: '5px 5px 18px 5px',
                      boxShadow: '2px 4px 12px rgba(44,30,61,0.14)',
                      borderRadius: '4px',
                    }}
                  >
                    <AppImage
                      src={work.src}
                      alt={work.alt}
                      className="w-full object-cover"
                      style={{ height: '140px' } as React.CSSProperties}
                    />
                    <p className="camper-caption text-center" style={{ fontSize: '0.7rem' }}>
                      {work.name}, {work.age}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Featured work */}
            <div className="reveal-hidden-right stagger-2 order-1 md:order-2">
              <div
                className="photo-lift rounded-2xl overflow-hidden"
                style={{
                  transform: `rotate(${works[0]?.rotation ?? 1.5}deg)`,
                  background: '#fff',
                  padding: '8px 8px 28px 8px',
                  boxShadow: '3px 6px 20px rgba(44,30,61,0.18)',
                }}
              >
                <AppImage
                  src={works[0]?.src ?? ''}
                  alt={works[0]?.alt ?? ''}
                  className="w-full object-cover"
                  style={{ height: '380px' } as React.CSSProperties}
                />
                <p className="camper-caption text-center mt-2">
                  {works[0]?.name}, age {works[0]?.age} · {works[0]?.caption}
                </p>
              </div>
            </div>
          </div>
        )}

        {layout === 'cascade' && (
          <div>
            <div className="md:grid md:grid-cols-5 gap-8 items-end mb-8">
              <div className="md:col-span-2 space-y-4 mb-8 md:mb-0">
                <h2 className="reveal-hidden stagger-2 font-display text-4xl md:text-5xl text-blackberry leading-tight">
                  {tagline}
                </h2>
                <p className="reveal-hidden stagger-3 text-blackberry/60 leading-relaxed">
                  {description}
                </p>
              </div>
              <div className="md:col-span-3">
                <div className="grid grid-cols-3 gap-3">
                  {works.slice(0, 3).map((work, i) => (
                    <div
                      key={i}
                      className={`reveal-hidden stagger-${i + 3} photo-lift overflow-hidden`}
                      style={{
                        transform: `rotate(${work.rotation ?? (i % 3 - 1) * 2}deg) translateY(${i % 2 === 1 ? '12px' : '0'})`,
                        background: '#fff',
                        padding: '5px 5px 18px 5px',
                        boxShadow: '2px 4px 14px rgba(44,30,61,0.15)',
                        borderRadius: '4px',
                      }}
                    >
                      <AppImage
                        src={work.src}
                        alt={work.alt}
                        className="w-full object-cover"
                        style={{ height: '160px' } as React.CSSProperties}
                      />
                      <p className="camper-caption text-center" style={{ fontSize: '0.68rem' }}>
                        {work.name}, {work.age}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {works.length > 3 && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
                {works.slice(3).map((work, i) => (
                  <div
                    key={i}
                    className={`reveal-hidden stagger-${(i % 4) + 2} photo-lift overflow-hidden`}
                    style={{
                      transform: `rotate(${work.rotation ?? (i % 2 === 0 ? 1 : -1)}deg)`,
                      background: '#fff',
                      padding: '4px 4px 16px 4px',
                      boxShadow: '1px 3px 10px rgba(44,30,61,0.12)',
                      borderRadius: '3px',
                    }}
                  >
                    <AppImage
                      src={work.src}
                      alt={work.alt}
                      className="w-full object-cover"
                      style={{ height: '120px' } as React.CSSProperties}
                    />
                    <p className="camper-caption text-center" style={{ fontSize: '0.65rem' }}>
                      {work.name}, {work.age}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {layout === 'grid' && (
          <div>
            <div className="text-center mb-10">
              <h2 className="reveal-hidden stagger-2 font-display text-4xl md:text-5xl text-blackberry leading-tight mb-4">
                {tagline}
              </h2>
              <p className="reveal-hidden stagger-3 text-blackberry/60 leading-relaxed max-w-lg mx-auto">
                {description}
              </p>
            </div>
            <div
              className="grid gap-3"
              style={{
                gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
              }}
            >
              {works.map((work, i) => (
                <div
                  key={i}
                  className={`reveal-hidden stagger-${(i % 6) + 1} photo-lift overflow-hidden`}
                  style={{
                    transform: `rotate(${work.rotation ?? (i % 3 - 1) * 1.5}deg)`,
                    background: '#fff',
                    padding: '4px 4px 16px 4px',
                    boxShadow: '2px 4px 12px rgba(44,30,61,0.14)',
                    borderRadius: '3px',
                  }}
                >
                  <AppImage
                    src={work.src}
                    alt={work.alt}
                    className="w-full object-cover"
                    style={{ height: '160px' } as React.CSSProperties}
                  />
                  <p className="camper-caption text-center" style={{ fontSize: '0.68rem' }}>
                    {work.name}, age {work.age}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}