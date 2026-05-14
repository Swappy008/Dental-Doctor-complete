
'use client';

import { useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../lib/ThemeContext';
import '../lib/i18n';

interface Testimonial {
  initials: string;
  name: string;
  role: string;
  text: string;
  rating: number;
  color: string;
}

export default function Testimonials() {
  const { t } = useTranslation();
  const { theme } = useTheme();

  const isDark = theme === 'dark';

  const testimonials: Testimonial[] = t(
    'testimonials.list',
    { returnObjects: true }
  ) as Testimonial[];

  const [active, setActive] = useState(0);

  const sliderRef = useRef<HTMLDivElement>(null);

  const goTo = (idx: number) => {
    const clamped = Math.max(
      0,
      Math.min(idx, testimonials.length - 1)
    );

    setActive(clamped);

    sliderRef.current?.children[clamped]?.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
      inline: 'center',
    });
  };

  return (
    <section
      id="testimonials"
      style={{
        padding: '88px 32px',
        background: isDark ? 'var(--bg)' : '#6ce39e7d',
      }}
    >
      <div
        style={{
          maxWidth: 1160,
          margin: '0 auto',
        }}
      >
        {/* Heading */}
        <div
          style={{
            textAlign: 'center',
            marginBottom: 52,
          }}
        >
          <div className="sec-tag">
            💬 {t('testimonials.tag')}
          </div>

          <h2
            style={{
              fontFamily: "'DM Serif Display', serif",
              fontSize: 'clamp(28px,4vw,42px)',
              color: 'var(--ch)',
              marginBottom: 12,
            }}
          >
            {t('testimonials.title')}
          </h2>

          <p
            style={{
              color: 'var(--cb)',
              fontSize: 16,
              lineHeight: 1.7,
              maxWidth: 520,
              margin: '0 auto',
            }}
          >
            {t('testimonials.subtitle')}
          </p>
        </div>

        {/* Slider Section */}
        <div
          style={{
            position: 'relative',
          }}
        >
          {/* Cards */}
          <div
            ref={sliderRef}
            className="hide-scrollbar"
            style={{
              display: 'flex',
              gap: 22,
              overflowX: 'auto',
              paddingBottom: 6,
              scrollSnapType: 'x mandatory',
            }}
          >
            {testimonials.map((item, i) => (
              <div
                key={i}
                onClick={() => setActive(i)}
                style={{
                  minWidth: 320,
                  maxWidth: 360,
                  flexShrink: 0,

                  scrollSnapAlign: 'start',

                  background: isDark
                    ? 'var(--surf)'
                    : '#FFFFFF',

                  borderRadius: 24,

                  padding: 32,

                  border:
                    active === i
                      ? '1.5px solid #0D9488'
                      : '1.5px solid var(--bdr)',

                  boxShadow: 'var(--shadow)',

                  transform: 'translateY(0)',

                  transition:
                    'border-color .3s ease, box-shadow .3s ease',

                  cursor: 'pointer',

                  position: 'relative',
                }}
              >
                {/* Quote */}
                <div
                  style={{
                    position: 'absolute',
                    top: 22,
                    right: 26,

                    fontSize: 56,

                    color: isDark
                      ? 'rgba(20,184,166,.12)'
                      : '#CCFBF1',

                    fontFamily:
                      "'DM Serif Display', serif",

                    lineHeight: 1,
                  }}
                >
                  "
                </div>

                {/* Stars */}
                <div
                  style={{
                    color: '#F59E0B',
                    fontSize: 18,
                    marginBottom: 14,
                    letterSpacing: 2,
                  }}
                >
                  {'★'.repeat(item.rating)}
                </div>

                {/* Text */}
                <p
                  style={{
                    fontSize: 14,
                    color: 'var(--cb)',
                    lineHeight: 1.75,
                    marginBottom: 22,
                    fontStyle: 'italic',
                  }}
                >
                  "{item.text}"
                </p>

                {/* User */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                  }}
                >
                  {/* Avatar */}
                  <div
                    style={{
                      width: 46,
                      height: 46,

                      borderRadius: '50%',

                      background: item.color,

                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',

                      fontSize: 16,
                      fontWeight: 800,

                      color: '#fff',

                      flexShrink: 0,
                    }}
                  >
                    {item.initials}
                  </div>

                  {/* Info */}
                  <div>
                    <div
                      style={{
                        fontSize: 14,
                        fontWeight: 700,
                        color: 'var(--ch)',
                      }}
                    >
                      {item.name}
                    </div>

                    <div
                      style={{
                        fontSize: 12,
                        color: 'var(--cm)',
                      }}
                    >
                      {item.role}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Left Arrow */}
          <button
            onClick={() => goTo(active - 1)}
            style={{
              position: 'absolute',
              top: '50%',
              left: -22,

              transform: 'translateY(-50%)',

              width: 44,
              height: 44,

              background:
                'linear-gradient(135deg,#0D9488,#1E40AF)',

              border: 'none',

              borderRadius: '50%',

              color: '#fff',

              fontSize: 18,

              cursor: 'pointer',

              boxShadow:
                '0 4px 16px rgba(13,148,136,.4)',

              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',

              opacity: active === 0 ? 0.35 : 1,

              transition: 'all .2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform =
                'translateY(-50%) scale(1.08)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform =
                'translateY(-50%) scale(1)';
            }}
          >
            ‹
          </button>

          {/* Right Arrow */}
          <button
            onClick={() => goTo(active + 1)}
            style={{
              position: 'absolute',
              top: '50%',
              right:11,

              transform: 'translateY(-50%)',

              width: 44,
              height: 44,

              background:
                'linear-gradient(135deg,#0D9488,#1E40AF)',

              border: 'none',

              borderRadius: '50%',

              color: '#fff',

              fontSize: 18,

              cursor: 'pointer',

              boxShadow:
                '0 4px 16px rgba(13,148,136,.4)',

              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',

              opacity:
                active === testimonials.length - 1
                  ? 0.35
                  : 1,

              transition: 'all .2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform =
                'translateY(-50%) scale(1.08)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform =
                'translateY(-50%) scale(1)';
            }}
          >
            ›
          </button>
        </div>

        {/* Dots */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 8,
            marginTop: 28,
          }}
        >
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              style={{
                width: active === i ? 28 : 9,

                height: 9,

                borderRadius: 100,

                border: 'none',

                cursor: 'pointer',

                background:
                  active === i
                    ? '#0D9488'
                    : 'var(--bdr)',

                transition: 'all .3s ease',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

