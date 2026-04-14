'use client';
import React from 'react';
import AppImage from '@/components/ui/AppImage';

interface PhotoCard {
  src: string;
  alt: string;
  rotation: number;
  scale: number;
  delay: string;
  hasTape?: boolean;
  hasPin?: boolean;
  className?: string;
}

const photos: PhotoCard[] = [{
  src: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&q=85&auto=format&fit=crop",
  alt: 'Child holding up a ceramic owl, beaming with pride',
  rotation: -3,
  scale: 1,
  delay: '0s',
  hasPin: true,
  className: 'col-span-1 row-span-2'
},{
  src: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=800&q=85&auto=format&fit=crop",
  alt: 'Paint-smeared hands on a wooden table',
  rotation: 2,
  scale: 1,
  delay: '0.1s',
  hasTape: true,
  className: 'col-span-1'
},{
  src: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&q=85&auto=format&fit=crop",
  alt: 'Art instructor demonstrating painting technique',
  rotation: -1,
  scale: 1,
  delay: '0.2s',
  hasPin: true,
  className: 'col-span-2 row-span-1'
},{
  src: "https://images.unsplash.com/photo-1578321272176-b7bbc0679853?w=800&q=85&auto=format&fit=crop",
  alt: 'Children pressing ink to paper at a printmaking table',
  rotation: 1.5,
  scale: 1,
  delay: '0.15s',
  hasTape: true,
  className: 'col-span-1 row-span-1'
},{
  src: "https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?w=800&q=85&auto=format&fit=crop",
  alt: 'Hands shaping clay on a wooden board',
  rotation: -2,
  scale: 1,
  delay: '0.25s',
  hasPin: true,
  className: 'col-span-1'
},{
  src: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&q=85&auto=format&fit=crop",
  alt: 'Wet canvases hanging on a clothesline',
  rotation: 3,
  scale: 1,
  delay: '0.3s',
  hasTape: true,
  className: 'col-span-2'
},{
  src: "https://images.unsplash.com/photo-1549887534-1541e9326642?w=800&q=85&auto=format&fit=crop",
  alt: 'Children gathered around an art project',
  rotation: -1.5,
  scale: 1,
  delay: '0.2s',
  hasPin: true,
  className: 'col-span-1'
},{
  src: "https://images.unsplash.com/photo-1617804148450-ae41d0f6b94d?w=800&q=85&auto=format&fit=crop",
  alt: 'Child weaving colorful textile at a loom',
  rotation: 2.5,
  scale: 1,
  delay: '0.35s',
  hasTape: true,
  className: 'col-span-1'
}];


export default function HeroMosaic() {
  return (
    <div
      className="relative w-full"
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gridTemplateRows: 'auto',
        gap: '10px',
        padding: '10px'
      }}>
      
      {photos.map((photo, i) =>
      <div
        key={i}
        className={`photo-lift overflow-hidden ${photo.hasPin ? 'photo-pin' : ''} ${photo.hasTape ? 'tape-edge' : ''} ${photo.className || ''}`}
        style={{
          transform: `rotate(${photo.rotation}deg)`,
          animationDelay: photo.delay,
          borderRadius: '3px',
          background: '#fff',
          padding: photo.hasTape ? '6px 6px 14px 6px' : '6px 6px 6px 6px'
        }}>
        
          <div className="w-full h-full overflow-hidden" style={{ minHeight: i === 0 ? '200px' : '120px' }}>
            <AppImage
            src={photo.src}
            alt={photo.alt}
            className="w-full h-full object-cover"
            style={{ minHeight: 'inherit' } as React.CSSProperties} />
          
          </div>
        </div>
      )}

      {/* Corkboard texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
          'radial-gradient(ellipse at 20% 80%, rgba(74,103,65,0.06) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(198,123,92,0.06) 0%, transparent 60%)',
          borderRadius: '4px'
        }} />
      
    </div>);

}