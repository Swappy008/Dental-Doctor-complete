'use client';
import { useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../lib/ThemeContext';
import '../lib/i18n';

const galleryItems = [
  { before:'😬', after:'😁', treatment:'Teeth Whitening', desc:'6 shades brighter in 1 session' },
  { before:'😬', after:'😃', treatment:'Braces Treatment', desc:'12 months perfect alignment' },
  { before:'😬', after:'🤩', treatment:'Dental Implants', desc:'Permanent natural-look tooth' },
  { before:'😬', after:'😄', treatment:'Root Canal', desc:'Pain-free tooth preserved' },
  { before:'😬', after:'🥰', treatment:'Gum Treatment', desc:'Healthy pink gums restored' },
  { before:'😬', after:'😎', treatment:'Kids Dentistry', desc:'Happy healthy smile' },
];

export default function Gallery() {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [active, setActive] = useState<number|null>(null);
  const sliderRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: number) => {
    sliderRef.current?.scrollBy({ left: dir * 340, behavior: 'smooth' });
  };

  return (
    <section id="gallery" style={{ padding:'88px 32px', background: isDark ? 'var(--surf2)' : '#EFF8FF' }}>
      <div style={{ maxWidth:1160, margin:'0 auto' }}>
        <div style={{ textAlign:'center', marginBottom:52 }}>
          <div className="sec-tag">📸 {t('gallery.tag')}</div>
          <h2 style={{ fontFamily:"'DM Serif Display',serif", fontSize:'clamp(28px,4vw,42px)', color:'var(--ch)', marginBottom:12 }}>
            {t('gallery.title')}
          </h2>
          <p style={{ color:'var(--cb)', fontSize:16, lineHeight:1.7, maxWidth:520, margin:'0 auto' }}>
            {t('gallery.subtitle')}
          </p>
        </div>

        {/* Slider wrapper */}
        <div style={{ position:'relative' }}>
          {/* Arrow buttons */}
          {(['left','right'] as const).map((dir,i) => (
            <button key={dir} onClick={() => scroll(i===0?-1:1)} style={{
              position:'absolute', top:'50%', transform:'translateY(-50%)',
              [dir]: -20, zIndex:10, width:46, height:46,
              background:'linear-gradient(135deg,#0D9488,#1E40AF)',
              border:'none', borderRadius:'50%', cursor:'pointer',
              color:'#fff', fontSize:18, display:'flex', alignItems:'center', justifyContent:'center',
              boxShadow:'0 4px 16px rgba(13,148,136,.4)', transition:'transform .2s',
            }}
              onMouseEnter={e=>(e.currentTarget.style.transform='translateY(-50%) scale(1.12)')}
              onMouseLeave={e=>(e.currentTarget.style.transform='translateY(-50%) scale(1)')}
            >{i===0?'‹':'›'}</button>
          ))}

          <div ref={sliderRef} style={{
            display:'flex', gap:20, overflowX:'auto', paddingBottom:8,
            scrollbarWidth:'none', msOverflowStyle:'none',
          }}>
            <style>{'.gal-scroll::-webkit-scrollbar{display:none}'}</style>
            {galleryItems.map((item, i) => (
              <div key={i} onClick={() => setActive(active===i?null:i)} style={{
                minWidth:300, flexShrink:0, borderRadius:22, overflow:'hidden',
                background:isDark?'var(--surf)':'#fff',
                border:`1.5px solid ${active===i?'#0D9488':'var(--bdr)'}`,
                cursor:'pointer', transition:'all .3s',
                boxShadow: active===i ? '0 12px 40px rgba(13,148,136,.25)' : 'var(--shadow)',
                transform: active===i ? 'translateY(-6px)' : 'translateY(0)',
              }}>
                {/* Before half */}
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', height:180 }}>
                  <div style={{ background:isDark?'#2D1F00':'#FEF3C7', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:6 }}>
                    <div style={{ fontSize:52 }}>{item.before}</div>
                    <span style={{ fontSize:10, fontWeight:700, background:'#FDE68A', color:'#92400E', padding:'2px 10px', borderRadius:100 }}>{t('gallery.before')}</span>
                  </div>
                  <div style={{ background:isDark?'#052E16':'#D1FAE5', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:6 }}>
                    <div style={{ fontSize:52 }}>{item.after}</div>
                    <span style={{ fontSize:10, fontWeight:700, background:'#A7F3D0', color:'#065F46', padding:'2px 10px', borderRadius:100 }}>{t('gallery.after')}</span>
                  </div>
                </div>
                <div style={{ padding:'16px 18px', borderTop:`1px solid var(--bdr)` }}>
                  <div style={{ fontSize:14, fontWeight:700, color:'var(--ch)', marginBottom:4 }}>{item.treatment}</div>
                  <div style={{ fontSize:12, color:'var(--teal)', fontWeight:600 }}>✓ {item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dot indicators */}
        <div style={{ display:'flex', justifyContent:'center', gap:8, marginTop:24 }}>
          {galleryItems.map((_,i)=>(
            <div key={i} style={{ width: active===i?24:8, height:8, borderRadius:100, background:active===i?'#0D9488':'var(--bdr)', transition:'all .3s', cursor:'pointer' }} onClick={()=>setActive(i)} />
          ))}
        </div>
      </div>
    </section>
  );
}
