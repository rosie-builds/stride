'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from './Icons';
import { asset } from '../lib/base';

const slides = [
  {
    label: 'NEW DROP:',
    title: 'Air Pulse 2',
    sub: 'More energy\nfor what’s next.',
    href: '/product/air-pulse-2',
    image: '/img/hero-shoe.jpg',
    alt: 'Air Pulse 2 runner in white knit with a volt air cushion',
  },
  {
    label: 'JUST LANDED:',
    title: 'Pulse Lite',
    sub: 'Light feet\nfor long days.',
    href: '/product/pulse-lite',
    image: '/img/hero-shoe-2.jpg',
    alt: 'Pulse Lite runner in grey knit with a volt sole',
  },
  {
    label: 'TRAIL SEASON:',
    title: 'Ridge Trail',
    sub: 'Grip for\nevery path.',
    href: '/product/ridge-trail',
    image: '/img/hero-shoe-3.jpg',
    alt: 'Ridge Trail shoe in black with volt laces',
  },
];

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const timer = useRef(null);
  const paused = useRef(false);

  useEffect(() => {
    timer.current = setInterval(() => {
      if (!paused.current) setIndex((i) => (i + 1) % slides.length);
    }, 5200);
    return () => clearInterval(timer.current);
  }, []);

  return (
    <section
      className="hero"
      aria-roledescription="carousel"
      aria-label="Featured drops"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
    >
      <div className="heroGlow" aria-hidden="true" />
      {slides.map((s, i) => (
        <div key={s.title} className={`heroSlide${i === index ? ' isActive' : ''}`} aria-hidden={i !== index}>
          <div className="heroCopy">
            <p className="heroLabel">{s.label}</p>
            <h2 className="heroTitle">{s.title}</h2>
            <p className="heroSub">
              {s.sub.split('\n').map((line) => (
                <span key={line}>
                  {line}
                  <br />
                </span>
              ))}
            </p>
            <Link href={s.href} className="btnLime heroBtn" tabIndex={i === index ? 0 : -1}>
              Shop Now <ArrowRight size={17} />
            </Link>
          </div>
          <div className="heroMedia">
            <img src={asset(s.image)} alt={s.alt} />
          </div>
          <div className="heroStamp">
            MOVE
            <br />
            HIGHER
            <br />
            DAILY
            <span className="heroStampLine" />
          </div>
        </div>
      ))}
      <div className="heroDots" role="tablist" aria-label="Choose slide">
        {slides.map((s, i) => (
          <button
            key={s.title}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Slide ${i + 1}: ${s.title}`}
            className={`heroDot${i === index ? ' isActive' : ''}`}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </section>
  );
}
