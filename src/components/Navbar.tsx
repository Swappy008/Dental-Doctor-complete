'use client';
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../lib/ThemeContext';
import '../lib/i18n';

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const setLang = (lang: string) => { i18n.changeLanguage(lang); setMenuOpen(false); };
  const scrollTo = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setMenuOpen(false); };

  const navLinks = [
    { label: t('nav.services'), href: 'services' },
    { label: t('nav.why'), href: 'about' },
    { label: t('nav.testimonials'), href: 'testimonials' },
    { label: t('nav.faq'), href: 'faq' },
    { label: t('nav.contact'), href: 'contact' },
  ];

  const isDark = theme === 'dark';

  /* ── nav background logic ────────────────────────────────────
     At top: fully transparent (hero shows through)
     On scroll: frosted glass with colour */
  const navBg = scrolled
    ? isDark ? 'rgba(11,17,32,0.96)' : 'rgba(255,255,255,0.96)'
    : 'transparent';

  const textCol = scrolled
    ? isDark ? '#F1F5F9' : '#0F172A'
    : '#ffffff';

  const borderB = scrolled ? `1px solid ${isDark ? 'rgba(45,63,85,.8)' : 'rgba(203,213,225,.6)'}` : '1px solid transparent';

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200,
        background: navBg,
        backdropFilter: scrolled ? 'blur(18px) saturate(180%)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(18px) saturate(180%)' : 'none',
        borderBottom: borderB,
        padding: '0 32px',
        boxShadow: scrolled ? '0 2px 32px rgba(0,0,0,.12)' : 'none',
        transition: 'background .4s ease,box-shadow .4s ease,border-color .4s ease,backdrop-filter .4s ease',
      }}>
        <div style={{ maxWidth: 1160, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>

          {/* ── Logo ── */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div style={{
              width: 44, height: 44,
              background: 'linear-gradient(135deg,#0D9488,#1E40AF)',
              borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 22, boxShadow: '0 4px 14px rgba(13,148,136,.35)',
            }}>🦷</div>
            <div>
              <div style={{ fontSize: 16, fontWeight: 800, color: textCol, lineHeight: 1.1, letterSpacing: '2px', transition: 'color .4s' }}>
                SHREE DENTAL CARE
              </div>
              <div style={{ color: '#14B8A6', fontSize: 10, fontWeight: 600, letterSpacing: '1.8px', textTransform: 'uppercase' }}>
                Dharashiv · Maharashtra
              </div>
            </div>
          </div>

          {/* ── Desktop links ── */}
          <ul className="hide-mobile" style={{ display: 'flex', gap: 6, listStyle: 'none', margin: 0 }}>
            {navLinks.map(link => (
              <li key={link.href}>
                <button onClick={() => scrollTo(link.href)} style={{
                  background: 'none', border: 'none', fontSize: 14, fontWeight: 600,
                  color: textCol, cursor: 'pointer', fontFamily: 'inherit',
                  padding: '8px 14px', borderRadius: 8,
                  transition: 'color .4s, background .2s',
                }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(13,148,136,.15)'; e.currentTarget.style.color = '#14B8A6'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = textCol; }}
                >{link.label}</button>
              </li>
            ))}
          </ul>

          {/* ── Right controls ── */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {/* Language */}
            <div style={{ display: 'flex', background: scrolled ? (isDark ? 'rgba(45,63,85,.5)' : 'rgba(203,213,225,.4)') : 'rgba(255,255,255,.15)', borderRadius: 10, padding: 3, gap: 2 }}>
              {['en', 'mr'].map(lang => (
                <button key={lang} onClick={() => setLang(lang)} style={{
                  background: i18n.language === lang ? '#0D9488' : 'transparent',
                  color: i18n.language === lang ? '#fff' : textCol,
                  border: 'none', borderRadius: 8, padding: '5px 11px',
                  fontSize: 12, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit', transition: 'all .25s',
                }}>{lang === 'en' ? 'EN' : 'मराठी'}</button>
              ))}
            </div>

            {/* Day/Night toggle */}
            <button onClick={toggleTheme} title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'} style={{
              width: 40, height: 40, borderRadius: 12, border: 'none', cursor: 'pointer',
              background: scrolled ? (isDark ? 'rgba(45,63,85,.5)' : 'rgba(203,213,225,.4)') : 'rgba(255,255,255,.15)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, transition: 'all .3s',
            }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(13,148,136,.25)'; e.currentTarget.style.transform = 'scale(1.1)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = scrolled ? (isDark ? 'rgba(45,63,85,.5)' : 'rgba(203,213,225,.4)') : 'rgba(255,255,255,.15)'; e.currentTarget.style.transform = 'scale(1)'; }}
            >
              {isDark ? '☀️' : '🌙'}
            </button>

            {/* Book button (desktop) */}
            <button onClick={() => scrollTo('appt')} className="hide-mobile" style={{
              background: 'linear-gradient(135deg,#0D9488,#1E40AF)',
              color: '#fff', border: 'none', borderRadius: 12,
              padding: '10px 22px', fontSize: 14, fontWeight: 700,
              cursor: 'pointer', fontFamily: 'inherit',
              boxShadow: '0 4px 16px rgba(13,148,136,.35)',
              transition: 'transform .2s,box-shadow .2s',
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(13,148,136,.5)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(13,148,136,.35)'; }}
            >
              📅 {t('nav.book')}
            </button>

            {/* Hamburger */}
            <button className="show-mobile" onClick={() => setMenuOpen(!menuOpen)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, display: 'flex', flexDirection: 'column', gap: 5 }}>
              {[0, 1, 2].map(i => (
                <span key={i} style={{ display: 'block', width: 22, height: 2, background: textCol, borderRadius: 2, transition: 'all .3s' }} />
              ))}
            </button>
          </div>
        </div>
      </nav>

      {/* ── Mobile menu ── */}
      {menuOpen && (
        <div style={{
          position: 'fixed', top: 72, left: 0, right: 0, zIndex: 199,
          background: isDark ? '#152032' : '#fff',
          borderBottom: `1px solid ${isDark ? '#2D3F55' : '#E2E8F0'}`,
          padding: '16px 24px', display: 'flex', flexDirection: 'column', gap: 4,
          boxShadow: '0 8px 32px rgba(0,0,0,.15)',
        }}>
          {navLinks.map(link => (
            <button key={link.href} onClick={() => scrollTo(link.href)} style={{
              background: 'none', border: 'none', textAlign: 'left',
              fontSize: 15, fontWeight: 600, color: isDark ? '#CBD5E1' : '#475569',
              padding: '13px 0', borderBottom: `1px solid ${isDark ? '#1E2D42' : '#F1F5F9'}`,
              cursor: 'pointer', fontFamily: 'inherit',
            }}>{link.label}</button>
          ))}
          <button onClick={() => scrollTo('appt')} style={{
            background: 'linear-gradient(135deg,#0D9488,#1E40AF)', color: '#fff',
            border: 'none', borderRadius: 12, padding: '13px', fontSize: 15,
            fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit', marginTop: 10,
          }}>📅 {t('nav.book')}</button>
        </div>
      )}
    </>
  );
}
