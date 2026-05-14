'use client';

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../lib/ThemeContext';
import '../lib/i18n';

interface Tip {
  icon: string;
  title: string;
  desc: string;
}

const tipColors = [
  '#E0F2FE',
  '#DCFCE7',
  '#F3E8FF',
  '#FFE4E6',
  '#FFEDD5',
  '#ECFDF5'
];

const iconBg = [
  '#0D9488',
  '#1E40AF',
  '#7C3AED',
  '#DB2777',
  '#D97706',
  '#16A34A'
];

export default function DentalTips() {
  const { t } = useTranslation();
  const { theme } = useTheme();

  const isDark = theme === 'dark';

  const tips: Tip[] = t('tips.list', {
    returnObjects: true
  }) as Tip[];

  const [selectedTip, setSelectedTip] = useState<Tip | null>(null);

  return (
    <section
      style={{
        padding: '88px 32px',

        // ✅ FINAL PROFESSIONAL BRIDGE BACKGROUND
        background: isDark
          ? 'radial-gradient(circle at top, #0B1220 0%, #0F172A 100%)'
          : 'linear-gradient(180deg, #F8FAFC 0%, #ECFDF5 45%, #F8FAFC 100%)',

        borderTop: '1px solid rgba(0,0,0,0.03)',
        borderBottom: '1px solid rgba(0,0,0,0.03)'
      }}
    >
      <div style={{ maxWidth: 1160, margin: '0 auto' }}>
        {/* HEADER */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 20,
            marginBottom: 48
          }}
        >
          <div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                background: isDark
                  ? 'rgba(255,255,255,.08)'
                  : '#DCFCE7',
                color: isDark ? '#fff' : '#0f172a',

                fontSize: 12,
                fontWeight: 700,
                letterSpacing: '1.2px',
                textTransform: 'uppercase',
                padding: '6px 14px',
                borderRadius: 100,
                marginBottom: 12
              }}
            >
              💡 {t('tips.tag')}
            </div>

            <h2
              style={{
                fontFamily: "'DM Serif Display',serif",
                fontSize: 'clamp(26px,4vw,38px)',
                color: isDark ? '#fff' : '#0f172a'
              }}
            >
              {t('tips.title')}
            </h2>
          </div>

          <div
            style={{
              color: isDark ? 'rgba(255,255,255,.6)' : '#64748b',
              fontSize: 13
            }}
          >
            Click any card to view details
          </div>
        </div>

        {/* SLIDER */}
        <div
          className="tips-slider"
          style={{
            display: 'flex',
            gap: 18,
            overflowX: 'auto',
            paddingBottom: 16
          }}
        >
          {tips.map((tip, i) => (
            <div
              key={i}
              onClick={() => setSelectedTip(tip)}
              style={{
                minWidth: 230,
                flexShrink: 0,
                borderRadius: 18,
                padding: 24,

                background: isDark
                  ? '#1E293B'
                  : tipColors[i % tipColors.length],

                border: isDark
                  ? '1px solid rgba(255,255,255,0.08)'
                  : '1px solid rgba(0,0,0,0.05)',

                cursor: 'pointer',
                transition: 'all .2s ease'
              }}
            >
              {/* ICON */}
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 14,
                  background:
                    iconBg[i % iconBg.length],

                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 24,
                  marginBottom: 14,
                  color: '#fff'
                }}
              >
                {tip.icon}
              </div>

              {/* TITLE */}
              <h4
                style={{
                  fontSize: 15,
                  fontWeight: 700,
                  color: isDark ? '#fff' : '#0f172a',
                  marginBottom: 8
                }}
              >
                {tip.title}
              </h4>

              {/* DESC */}
              <p
                style={{
                  fontSize: 13,
                  color: isDark ? '#cbd5e1' : '#475569',
                  lineHeight: 1.6
                }}
              >
                {tip.desc.slice(0, 95)}...
              </p>

              <div
                style={{
                  marginTop: 12,
                  fontSize: 12,
                  fontWeight: 600,
                  color: isDark ? '#38bdf8' : '#0D9488'
                }}
              >
                Click to read →
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ================= MODAL ================= */}
      {selectedTip && (
        <div
          onClick={() => setSelectedTip(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,.6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
            zIndex: 999
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: 520,
              background: isDark ? '#0f172a' : '#ffffff',
              borderRadius: 22,
              padding: 30,
              boxShadow: '0 25px 80px rgba(0,0,0,.25)',
              position: 'relative'
            }}
          >
            {/* CLOSE */}
            <button
              onClick={() => setSelectedTip(null)}
              style={{
                position: 'absolute',
                top: 14,
                right: 14,
                width: 36,
                height: 36,
                borderRadius: '50%',
                border: 'none',
                cursor: 'pointer',
                background: isDark ? '#1e293b' : '#f1f5f9',
                color: isDark ? '#fff' : '#0f172a',
                fontSize: 16
              }}
            >
              ✕
            </button>

            {/* ICON */}
            <div
              style={{
                width: 68,
                height: 68,
                borderRadius: 16,
                background: '#0D9488',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 28,
                color: '#fff',
                marginBottom: 16
              }}
            >
              {selectedTip.icon}
            </div>

            <h3
              style={{
                fontSize: 24,
                fontWeight: 800,
                marginBottom: 12,
                color: isDark ? '#fff' : '#0f172a'
              }}
            >
              {selectedTip.title}
            </h3>

            <p
              style={{
                fontSize: 15,
                lineHeight: 1.8,
                color: isDark ? '#cbd5e1' : '#475569'
              }}
            >
              {selectedTip.desc}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}