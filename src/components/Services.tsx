'use client';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../lib/ThemeContext';
import '../lib/i18n';

interface Service { icon:string; title:string; desc:string; }

export default function Services() {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const isDark = theme==='dark';
  const [hovered, setHovered] = useState<number|null>(null);
  const services: Service[] = t('services.list',{returnObjects:true}) as Service[];

  return (
    <section id="services" style={{
      padding:'88px 32px',
      background: isDark
        ? 'var(--bg)'
        : 'linear-gradient(180deg,#fff 0%,#EFF8FF 100%)',
    }}>
      <div style={{ maxWidth:1160, margin:'0 auto' }}>
        <div style={{ textAlign:'center', marginBottom:56 }}>
          <div className="sec-tag">🦷 {t('services.tag')}</div>
          <h2 style={{ fontFamily:"'DM Serif Display',serif", fontSize:'clamp(28px,4vw,42px)', color:'var(--ch)', marginBottom:12 }}>
            {t('services.title')}
          </h2>
          <p style={{ color:'var(--cb)', fontSize:16, lineHeight:1.7, maxWidth:560, margin:'0 auto' }}>
            {t('services.subtitle')}
          </p>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))', gap:22 }}>
          {services.map((svc,i)=>(
            <div key={i} onMouseEnter={()=>setHovered(i)} onMouseLeave={()=>setHovered(null)} style={{
              background:isDark?'var(--surf)':'#fff',
              border:`1.5px solid ${hovered===i?'#0D9488':'var(--bdr)'}`,
              borderRadius:22, padding:30, transition:'all .3s', cursor:'default', position:'relative', overflow:'hidden',
              transform:hovered===i?'translateY(-8px)':'translateY(0)',
              boxShadow:hovered===i?'0 20px 48px rgba(13,148,136,.15)':'var(--shadow)',
            }}>
              <div style={{ position:'absolute', top:0, left:0, right:0, height:3, background:'linear-gradient(90deg,#0D9488,#3B82F6)', opacity:hovered===i?1:0, transition:'opacity .3s' }} />
              <div style={{ width:56, height:56, background:hovered===i?'linear-gradient(135deg,#0D9488,#1E40AF)':'var(--teal-l)', borderRadius:16, display:'flex', alignItems:'center', justifyContent:'center', fontSize:26, marginBottom:20, transition:'all .3s' }}>
                {svc.icon}
              </div>
              <h3 style={{ fontSize:16, fontWeight:700, marginBottom:10, color:'var(--ch)' }}>{svc.title}</h3>
              <p style={{ fontSize:13, color:'var(--cb)', lineHeight:1.65 }}>{svc.desc}</p>
              <div style={{ display:'inline-flex', alignItems:'center', gap:4, marginTop:16, fontSize:13, fontWeight:700, color:'var(--teal)', transition:'gap .2s' }}
                onMouseEnter={e=>e.currentTarget.style.gap='8px'} onMouseLeave={e=>e.currentTarget.style.gap='4px'}
              >{t('services.learn_more')}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
