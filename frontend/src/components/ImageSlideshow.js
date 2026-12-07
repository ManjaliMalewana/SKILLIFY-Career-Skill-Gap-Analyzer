import React, { useState, useEffect } from 'react';

const makeFallbackSvg = (title, accent) => (
  `data:image/svg+xml;utf8,${encodeURIComponent(`
    <svg xmlns='http://www.w3.org/2000/svg' width='1400' height='900' viewBox='0 0 1400 900'>
      <defs>
        <linearGradient id='bg' x1='0%' y1='0%' x2='100%' y2='100%'>
          <stop offset='0%' stop-color='#0f172a'/>
          <stop offset='100%' stop-color='${accent}'/>
        </linearGradient>
      </defs>
      <rect width='1400' height='900' fill='url(#bg)'/>
      <circle cx='220' cy='180' r='180' fill='rgba(255,255,255,0.07)'/>
      <circle cx='1180' cy='760' r='220' fill='rgba(255,255,255,0.07)'/>
      <text x='90' y='520' fill='white' font-family='Segoe UI, Arial, sans-serif' font-size='68' font-weight='700'>${title}</text>
      <text x='90' y='600' fill='rgba(255,255,255,0.8)' font-family='Segoe UI, Arial, sans-serif' font-size='30'>Career Skill Gap Analyzer</text>
    </svg>
  `)}`
);

const slides = [
  {
    url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80',
    fallbackUrl: makeFallbackSvg('Collaborative Learning', '#4f46e5'),
    title: 'Collaborative Learning',
    desc: 'Empowering IT students to work together'
  },
  {
    url: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80',
    fallbackUrl: makeFallbackSvg('Career Advancement', '#7c3aed'),
    title: 'Career Advancement',
    desc: 'Navigate your path to success'
  },
  {
    url: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80',
    fallbackUrl: makeFallbackSvg('Code Your Future', '#0ea5e9'),
    title: 'Code Your Future',
    desc: 'Identify and bridge your skill gaps'
  }
];

export default function ImageSlideshow({ style }) {
  const [current, setCurrent] = useState(0);
  const [failedSlides, setFailedSlides] = useState({});

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden', ...style }}>
      {slides.map((slide, index) => (
        <div
          key={index}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            opacity: current === index ? 1 : 0,
            transition: 'opacity 1s ease-in-out',
          }}
        >
          <img
            src={failedSlides[index] ? slide.fallbackUrl : slide.url}
            alt={slide.title}
            onError={() => {
              setFailedSlides((prev) => ({ ...prev, [index]: true }));
            }}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />

          {/* Dark Overlay */}
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 50%, rgba(0,0,0,0.4) 100%)',
          }} />
          
          <div style={{
            position: 'absolute',
            bottom: '40px',
            left: '40px',
            right: '40px',
            color: 'white',
            transform: current === index ? 'translateY(0)' : 'translateY(20px)',
            opacity: current === index ? 1 : 0,
            transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.3s',
          }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '32px', fontWeight: 800, marginBottom: '8px', textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
              {slide.title}
            </h2>
            <p style={{ fontSize: '16px', opacity: 0.9, textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
              {slide.desc}
            </p>
          </div>
        </div>
      ))}

      {/* Slide Indicators */}
      <div style={{ display: 'flex', gap: '8px', position: 'absolute', bottom: '20px', left: '40px' }}>
        {slides.map((_, i) => (
          <div
            key={i}
            onClick={() => setCurrent(i)}
            style={{
              width: current === i ? '24px' : '8px',
              height: '8px',
              borderRadius: '4px',
              background: current === i ? 'var(--primary-light)' : 'rgba(255,255,255,0.4)',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
            }}
          />
        ))}
      </div>
    </div>
  );
}
