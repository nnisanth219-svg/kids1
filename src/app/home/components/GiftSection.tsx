'use client';
import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

interface GiftSectionProps {
  onBooking: () => void;
}

export default function GiftSection({ onBooking }: GiftSectionProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const els = entry.target.querySelectorAll('.reveal-hidden, .reveal-scale, .reveal-hidden-left, .reveal-hidden-right');
            els.forEach((el) => el.classList.add('is-visible'));
          }
        });
      },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="gift" ref={ref} className="py-20 md:py-28 overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <div
          className="reveal-scale rounded-4xl overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #2C1E3D 0%, #4A3860 50%, #2C1E3D 100%)',
            padding: '3px',
          }}
        >
          <div
            className="rounded-4xl px-8 py-12 md:px-14 md:py-16 grid md:grid-cols-2 gap-10 items-center"
            style={{
              background: 'linear-gradient(135deg, #FAF6EE 0%, #F5ECD7 100%)',
            }}
          >
            {/* Left */}
            <div>
              <div
                className="reveal-hidden-left inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-5 text-xs font-semibold tracking-wider uppercase"
                style={{ background: 'rgba(198,123,92,0.12)', color: '#C67B5C' }}
              >
                <Icon name="GiftIcon" size={14} variant="outline" className="text-terracotta" />
                For grandparents
              </div>

              <h2 className="reveal-hidden font-display text-4xl md:text-5xl text-blackberry leading-tight mb-5">
                Give a week they'll
                <span className="italic text-terracotta"> talk about </span>
                all year.
              </h2>

              <p className="reveal-hidden stagger-1 text-blackberry/60 leading-relaxed mb-6">
                Instead of another toy that disappears in a week — give them five mornings in a barn, hands in clay, a canvas on the clothesline with their name on it. We'll send you a printed gift card to wrap.
              </p>

              <div className="reveal-hidden stagger-2 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={onBooking}
                  className="btn-primary px-7 py-3.5 text-sm inline-flex items-center gap-2"
                >
                  <Icon name="GiftIcon" size={16} variant="outline" />
                  Gift a Session
                </button>
                <button className="btn-secondary px-7 py-3.5 text-sm">
                  See gift options
                </button>
              </div>
            </div>

            {/* Right: gift card mockup */}
            <div className="reveal-hidden-right flex justify-center">
              <div
                className="relative"
                style={{
                  transform: 'rotate(3deg)',
                  filter: 'drop-shadow(4px 8px 24px rgba(44,30,61,0.2))',
                }}
              >
                {/* Card */}
                <div
                  className="w-72 rounded-2xl overflow-hidden"
                  style={{
                    background: 'linear-gradient(135deg, #4A6741 0%, #6A8A60 100%)',
                    padding: '2px',
                  }}
                >
                  <div
                    className="rounded-2xl p-7"
                    style={{ background: '#F5ECD7' }}
                  >
                    <p
                      className="font-display text-3xl text-blackberry mb-1"
                      style={{ fontStyle: 'italic', fontWeight: 300 }}
                    >
                      Atelier
                    </p>
                    <p className="text-xs text-blackberry/40 uppercase tracking-widest mb-6">
                      Art Camp Gift Card
                    </p>

                    <div
                      className="rounded-xl p-4 mb-5"
                      style={{ background: 'rgba(74,103,65,0.08)' }}
                    >
                      <p className="text-xs text-fern font-medium mb-1">One Week-Long Camp</p>
                      <p className="font-display text-2xl text-blackberry">$385</p>
                    </div>

                    <p className="text-xs text-blackberry/40 leading-relaxed">
                      Valid for any 2026 summer session. Redeemable online or at the barn.
                    </p>

                    <div className="mt-4 flex items-center gap-2">
                      <div className="flex-1 h-px" style={{ background: 'rgba(44,30,61,0.12)' }} />
                      <span className="text-[10px] text-blackberry/30 tracking-widest uppercase">
                        For: _______________
                      </span>
                    </div>
                  </div>
                </div>

                {/* Ribbon */}
                <div
                  className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-semibold text-white"
                  style={{ background: '#C67B5C' }}
                >
                  🎁 Gift-wrapped
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}