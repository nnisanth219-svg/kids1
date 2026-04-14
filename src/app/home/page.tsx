'use client';
import React, { useState, useEffect, useRef } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroMosaic from './components/HeroMosaic';
import GallerySection from './components/GallerySection';
import MarginNote from './components/MarginNote';
import BookingModal from './components/BookingModal';
import SessionsSection from './components/SessionsSection';
import GiftSection from './components/GiftSection';
import Icon from '@/components/ui/AppIcon';

// ── Gallery data ────────────────────────────────────────────

const printmakingWorks = [
{
  src: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&q=85&auto=format&fit=crop",
  alt: 'Linocut print of a bird in fern green ink on cream paper',
  name: 'Mateo',
  age: 9,
  caption: 'linocut, first try',
  rotation: -2
},
{
  src: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=800&q=85&auto=format&fit=crop",
  alt: 'Monoprint with layered abstract shapes in terracotta and sage',
  name: 'Clara',
  age: 7,
  caption: 'monoprint series',
  rotation: 1.5
},
{
  src: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&q=85&auto=format&fit=crop",
  alt: 'Block print of flowers pressed into handmade paper',
  name: 'Theo',
  age: 11,
  caption: 'flower block print',
  rotation: -1
}];


const ceramicsWorks = [
{
  src: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800&q=85&auto=format&fit=crop",
  alt: 'Lopsided ceramic owl with painted spots, still on the drying shelf',
  name: 'Amara',
  age: 8,
  caption: 'owl, pinch pot method',
  rotation: 2
},
{
  src: "https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?w=800&q=85&auto=format&fit=crop",
  alt: 'Small clay bowl with thumb-pressed texture and terracotta glaze',
  name: 'Eli',
  age: 6,
  caption: 'first bowl ever',
  rotation: -2.5
},
{
  src: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800&q=85&auto=format&fit=crop",
  alt: 'Row of small clay figures drying on a wooden board',
  name: 'Priya',
  age: 10,
  caption: 'animal series, day 3',
  rotation: 1
}];


const textileWorks = [
{
  src: "https://images.unsplash.com/photo-1617804148450-ae41d0f6b94d?w=800&q=85&auto=format&fit=crop",
  alt: 'Colorful woven textile with irregular stripes hanging from a loom',
  name: 'Noa',
  age: 12,
  caption: 'floor loom, natural dyes',
  rotation: -1.5
},
{
  src: "https://images.unsplash.com/photo-1528578577235-b963df6db908?w=800&q=85&auto=format&fit=crop",
  alt: 'Tie-dye fabric in indigo and yellow spread on a table',
  name: 'Ines',
  age: 7,
  caption: 'shibori dye, indigo',
  rotation: 2.5
},
{
  src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=85&auto=format&fit=crop",
  alt: 'Hand-stitched embroidery hoop with botanical motifs',
  name: 'Jasper',
  age: 9,
  caption: 'embroidery, botanical',
  rotation: -2
},
{
  src: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=85&auto=format&fit=crop",
  alt: 'Macramé wall hanging with natural rope and dried flowers',
  name: 'Lila',
  age: 11,
  caption: 'macramé, day 4',
  rotation: 1.5
}];


const pleinAirWorks = [
{
  src: "https://images.unsplash.com/photo-1578321272176-b7bbc0679853?w=800&q=85&auto=format&fit=crop",
  alt: 'Watercolor painting of oak trees with loose gestural brushwork',
  name: 'Finn',
  age: 10,
  caption: 'oak grove, watercolor',
  rotation: -1
},
{
  src: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&q=85&auto=format&fit=crop",
  alt: 'Acrylic landscape with bright sky and green field, painted outdoors',
  name: 'Zoe',
  age: 8,
  caption: 'the back meadow',
  rotation: 2
},
{
  src: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=800&q=85&auto=format&fit=crop",
  alt: 'Charcoal sketch of barn exterior with dramatic shadows',
  name: 'Rowan',
  age: 13,
  caption: 'charcoal, 20 min sketch',
  rotation: -2.5
},
{
  src: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&q=85&auto=format&fit=crop",
  alt: 'Child painting on an easel in a sunlit outdoor field',
  name: 'Sasha',
  age: 9,
  caption: 'pastel on paper',
  rotation: 1
},
{
  src: "https://images.unsplash.com/photo-1545989253-02cc26577f88?w=800&q=85&auto=format&fit=crop",
  alt: 'Abstract oil pastel artwork with bright colors by young artist',
  name: 'Miles',
  age: 6,
  caption: 'oil pastel, free study',
  rotation: -1.5
},
{
  src: "https://images.unsplash.com/photo-1617804148450-ae41d0f6b94d?w=800&q=85&auto=format&fit=crop",
  alt: 'Young artist showing completed canvas painting proudly',
  name: 'Ivy',
  age: 11,
  caption: 'Friday show, week 4',
  rotation: 2.5
}];


// ── Main Page ────────────────────────────────────────────────

export default function HomePage() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [showMobileCta, setShowMobileCta] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const ctaTriggerRef = useRef<HTMLDivElement>(null);

  // Show mobile CTA after scrolling past hero
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setShowMobileCta(!entry.isIntersecting);
        });
      },
      { threshold: 0.1 }
    );
    if (heroRef.current) observer.observe(heroRef.current);
    return () => observer.disconnect();
  }, []);

  // Global scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const els = entry.target.querySelectorAll(
              '.reveal-hidden:not(.is-visible), .reveal-hidden-left:not(.is-visible), .reveal-hidden-right:not(.is-visible), .reveal-scale:not(.is-visible)'
            );
            els.forEach((el) => el.classList.add('is-visible'));
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    document.querySelectorAll('section').forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen" style={{ background: 'var(--color-linen)' }}>
      <Header onBooking={() => setBookingOpen(true)} />

      {/* ── HERO ───────────────────────────────────────── */}
      <div ref={heroRef}>
        <section className="relative min-h-screen flex flex-col overflow-hidden pt-16">
          {/* Photo mosaic fills viewport */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="w-full h-full" style={{ opacity: 0.92 }}>
              <HeroMosaic />
            </div>
            {/* Gradient overlay for text readability */}
            <div
              className="absolute inset-0"
              style={{
                background:
                'linear-gradient(to bottom, rgba(44,30,61,0.15) 0%, rgba(44,30,61,0.55) 50%, rgba(44,30,61,0.75) 100%)'
              }} />
            
          </div>

          {/* Hero content */}
          <div className="relative z-10 flex flex-col items-center justify-end flex-1 pb-16 md:pb-24 px-5 text-center">
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 text-xs font-semibold tracking-wider uppercase"
              style={{
                background: 'rgba(245,236,215,0.2)',
                border: '1px solid rgba(245,236,215,0.4)',
                color: 'rgba(245,236,215,0.9)',
                backdropFilter: 'blur(8px)',
                animation: 'fadeInHero 1s cubic-bezier(0.16,1,0.3,1) 0.3s both'
              }}>
              
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: '#C67B5C' }} />
              
              Summer 2026 · Barn Studio · Ages 5–14
            </div>

            {/* Main headline */}
            <h1
              className="font-display text-4xl md:text-6xl lg:text-7xl leading-tight max-w-3xl"
              style={{
                color: '#F5ECD7',
                fontWeight: 400,
                textShadow: '0 2px 20px rgba(44,30,61,0.4)',
                animation: 'fadeInHero 1.4s cubic-bezier(0.16,1,0.3,1) 0.6s both'
              }}>
              
              They'll come home covered in paint{' '}
              <span style={{ fontStyle: 'italic', color: '#D9967C' }}>
                and full of stories.
              </span>
            </h1>

            {/* Sub */}
            <p
              className="mt-5 text-lg max-w-xl leading-relaxed"
              style={{
                color: 'rgba(245,236,215,0.78)',
                animation: 'fadeInHero 1s cubic-bezier(0.16,1,0.3,1) 1.1s both'
              }}>
              
              A sun-drenched barn studio where kids press ink to paper, shape clay
              with flour-dusted hands, and hang still-wet canvases on the clothesline.
            </p>

            {/* CTAs */}
            <div
              className="flex flex-col sm:flex-row gap-3 mt-8"
              style={{
                animation: 'fadeInHero 1s cubic-bezier(0.16,1,0.3,1) 1.4s both'
              }}>
              
              <button
                onClick={() => setBookingOpen(true)}
                className="btn-primary px-8 py-4 text-base">
                
                Save Their Spot
              </button>
              <a
                href="#gallery"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-base font-medium transition-all duration-200"
                style={{
                  background: 'rgba(245,236,215,0.15)',
                  border: '1.5px solid rgba(245,236,215,0.4)',
                  color: '#F5ECD7',
                  backdropFilter: 'blur(8px)'
                }}>
                
                See the work
                <Icon name="ArrowDownIcon" size={16} variant="outline" />
              </a>
            </div>

            {/* Trust bar */}
            <div
              className="mt-10 flex items-center gap-6 flex-wrap justify-center"
              style={{
                animation: 'fadeInHero 1s cubic-bezier(0.16,1,0.3,1) 1.8s both'
              }}>
              
              {[
              { icon: 'UserGroupIcon', text: '500+ campers since 2019' },
              { icon: 'StarIcon', text: '4.9 stars from 200+ families' },
              { icon: 'MapPinIcon', text: 'Millbrook, NY' }].
              map((item) =>
              <div
                key={item.text}
                className="flex items-center gap-2 text-xs"
                style={{ color: 'rgba(245,236,215,0.65)' }}>
                
                  <Icon name={item.icon as any} size={13} variant="solid" />
                  {item.text}
                </div>
              )}
            </div>
          </div>

          {/* Scroll cue */}
          <div
            className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
            style={{
              color: 'rgba(245,236,215,0.5)',
              animation: 'fadeInHero 1s ease 2.2s both'
            }}>
            
            <span className="text-xs tracking-widest uppercase">scroll</span>
            <Icon name="ChevronDownIcon" size={16} variant="outline" className="animate-bounce" />
          </div>
        </section>
      </div>

      {/* ── GALLERY anchor ────────────────────────────── */}
      <div id="gallery" />

      {/* ── PRINTMAKING GALLERY ───────────────────────── */}
      <GallerySection
        medium="Printmaking"
        tagline="Ink meets paper. Every print a small surprise."
        description="Kids carve linoleum, roll ink, and pull prints on a 1940s letterpress. No two prints come out the same. That's the whole point."
        color="#4A6741"
        works={printmakingWorks}
        layout="hero-left" />
      

      {/* ── MARGIN NOTE 1 ─────────────────────────────── */}
      <MarginNote
        quote="He came home with ink under his nails and immediately asked when he could go back."
        author="David Park"
        context="dad of Mateo, age 9"
        align="left" />
      

      {/* ── FIRST BOOKING CTA ─────────────────────────── */}
      <div className="py-8 flex justify-center" ref={ctaTriggerRef}>
        <button
          onClick={() => setBookingOpen(true)}
          className="btn-primary px-10 py-4 text-base reveal-scale">
          
          Save Their Spot →
        </button>
      </div>

      {/* ── CERAMICS GALLERY ──────────────────────────── */}
      <GallerySection
        medium="Ceramics"
        tagline="Flour-dusted hands. Something real to bring home."
        description="Pinch pots, coil bowls, hand-built creatures. Everything gets fired and glazed. By Friday, they're holding something they made from a lump of clay."
        color="#C67B5C"
        works={ceramicsWorks}
        layout="hero-right" />
      

      {/* ── MARGIN NOTE 2 ─────────────────────────────── */}
      <MarginNote
        quote="She made a tiny bowl and now it holds her earrings. I'm not allowed to move it."
        author="Priya Nair"
        context="mom of Amara, age 8"
        align="right" />
      

      {/* ── SESSIONS SECTION ──────────────────────────── */}
      <SessionsSection onBooking={() => setBookingOpen(true)} />

      {/* ── TEXTILE GALLERY ───────────────────────────── */}
      <GallerySection
        medium="Textile"
        tagline="Color, thread, and the patience to weave something beautiful."
        description="Natural dyes from the garden, floor looms, shibori, embroidery. Textile week is the slowest and the most meditative — kids surprise themselves."
        color="#2C1E3D"
        works={textileWorks}
        layout="cascade" />
      

      {/* ── MARGIN NOTE 3 ─────────────────────────────── */}
      <MarginNote
        quote="My son who can't sit still for 10 minutes spent three hours at a loom. I cried a little."
        author="Marcus Webb"
        context="dad of Jasper, age 9"
        align="center" />
      

      {/* ── GIFT SECTION ──────────────────────────────── */}
      <GiftSection onBooking={() => setBookingOpen(true)} />

      {/* ── PLEIN AIR GALLERY (cascade/grid — community alive) ── */}
      <GallerySection
        medium="Plein Air"
        tagline="Outside. Easels in the meadow. The whole world as a canvas."
        description="Every morning they paint from life — the barn, the oaks, the creek. By week four, the clothesline is full. This is when it clicks that this community is already making things without you."
        color="#4A6741"
        works={pleinAirWorks}
        layout="grid" />
      

      {/* ── FINAL CTA SECTION ─────────────────────────── */}
      <section
        className="py-24 md:py-32 overflow-hidden"
        style={{
          background: 'linear-gradient(160deg, #2C1E3D 0%, #4A3860 60%, #2C1E3D 100%)'
        }}>
        
        <div className="max-w-4xl mx-auto px-5 text-center">
          <p
            className="reveal-hidden text-xs font-semibold tracking-widest uppercase mb-4"
            style={{ color: 'rgba(198,123,92,0.8)' }}>
            
            Summer 2026 · Limited Spots
          </p>
          <h2
            className="reveal-hidden stagger-1 font-display text-4xl md:text-6xl leading-tight mb-6"
            style={{ color: '#F5ECD7' }}>
            
            The barn's already warm.
            <br />
            <span className="italic" style={{ color: '#D9967C' }}>
              Pull up a chair.
            </span>
          </h2>
          <p
            className="reveal-hidden stagger-2 text-lg leading-relaxed mb-10 max-w-xl mx-auto"
            style={{ color: 'rgba(245,236,215,0.6)' }}>
            
            Week-long camps, Saturday drop-ins, and holiday workshops. Sessions sell out fast — especially the ceramics and printmaking weeks.
          </p>

          <div className="reveal-hidden stagger-3 flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setBookingOpen(true)}
              className="btn-primary px-10 py-4 text-base"
              style={{ boxShadow: '0 6px 24px rgba(74,103,65,0.5)' }}>
              
              Save Their Spot
            </button>
            <button
              onClick={() => setBookingOpen(true)}
              className="px-10 py-4 rounded-full text-base font-medium transition-all duration-200"
              style={{
                background: 'rgba(245,236,215,0.1)',
                border: '1.5px solid rgba(245,236,215,0.25)',
                color: '#F5ECD7'
              }}>
              
              Gift a Session
            </button>
          </div>

          {/* Scarcity indicators */}
          <div
            className="reveal-hidden stagger-4 mt-10 flex flex-wrap justify-center gap-4">
            
            {[
            { session: 'Ceramics Week — Jun 22', spots: 2 },
            { session: 'Printmaking Week — Jun 15', spots: 4 },
            { session: 'Textile Week — Jul 14', spots: 11 }].
            map((item) =>
            <div
              key={item.session}
              className="flex items-center gap-2 px-4 py-2 rounded-full text-xs"
              style={{
                background: 'rgba(245,236,215,0.08)',
                border: '1px solid rgba(245,236,215,0.15)',
                color: 'rgba(245,236,215,0.6)'
              }}>
              
                <span
                className="w-1.5 h-1.5 rounded-full"
                style={{
                  background: item.spots <= 3 ? '#C67B5C' : '#8FA882'
                }} />
              
                {item.session} ·{' '}
                <span style={{ color: item.spots <= 3 ? '#D9967C' : 'rgba(245,236,215,0.8)' }}>
                  {item.spots} spots left
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />

      {/* ── MOBILE FIXED CTA ──────────────────────────── */}
      <div
        className="mobile-cta-bar"
        style={{ opacity: showMobileCta ? 1 : 0, pointerEvents: showMobileCta ? 'all' : 'none', transition: 'opacity 0.3s ease' }}>
        
        <button
          onClick={() => setBookingOpen(true)}
          className="btn-primary flex-1 py-3.5 text-sm">
          
          Save Their Spot
        </button>
      </div>

      {/* ── BOOKING MODAL ─────────────────────────────── */}
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>);

}