'use client';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../lib/ThemeContext';
import '../lib/i18n';

interface Symptom { key:string; icon:string; label:string; treatment_title:string; treatment_desc:string; }

export default function SymptomChecker() {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const isDark = theme==='dark';
  const [selected, setSelected] = useState<number|null>(null);
  const symptoms: Symptom[] = t('symptoms.list',{returnObjects:true}) as Symptom[];

  return (
    <section id="symptoms" style={{ padding:'88px 32px', background: isDark ? 'var(--surf2)' : '#F0F7FF' }}>
      <div style={{ maxWidth:1160, margin:'0 auto' }}>
        <div style={{ textAlign:'center', marginBottom:48 }}>
          <div className="sec-tag">🔍 {t('symptoms.tag')}</div>
          <h2 style={{ fontFamily:"'DM Serif Display',serif", fontSize:'clamp(28px,4vw,42px)', color:'var(--ch)', marginBottom:12 }}>{t('symptoms.title')}</h2>
          <p style={{ color:'var(--cb)', fontSize:16, lineHeight:1.7, maxWidth:520, margin:'0 auto' }}>{t('symptoms.subtitle')}</p>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(145px,1fr))', gap:14, marginBottom:28 }}>
          {symptoms.map((sym,i)=>(
            <button key={i} onClick={()=>setSelected(i===selected?null:i)} style={{
              background:selected===i?'linear-gradient(135deg,#0D9488,#1E40AF)':isDark?'var(--surf)':'#fff',
              border:`2px solid ${selected===i?'transparent':'var(--bdr)'}`,
              borderRadius:18, padding:'22px 16px', textAlign:'center',
              cursor:'pointer', fontFamily:'inherit', transition:'all .25s',
              transform:selected===i?'translateY(-4px)':'translateY(0)',
              boxShadow:selected===i?'0 12px 32px rgba(13,148,136,.3)':'var(--shadow)',
            }}>
              <div style={{ fontSize:30, marginBottom:10 }}>{sym.icon}</div>
              <p style={{ fontSize:13, fontWeight:700, color:selected===i?'#fff':'var(--ch)', margin:0 }}>{sym.label}</p>
            </button>
          ))}
        </div>
        {selected!==null && (
          <div style={{ background:isDark?'var(--surf)':'#fff', borderRadius:22, padding:32, border:'1.5px solid var(--teal)', boxShadow:'0 8px 32px rgba(13,148,136,.15)', animation:'fadeInUp .35s ease' }}>
            <h4 style={{ fontSize:17, fontWeight:700, color:'var(--teal)', marginBottom:10 }}>{symptoms[selected].treatment_title}</h4>
            <p style={{ fontSize:14, color:'var(--cb)', lineHeight:1.75, marginBottom:20 }}>{symptoms[selected].treatment_desc}</p>
            <button onClick={()=>document.getElementById('appt')?.scrollIntoView({behavior:'smooth'})}
              style={{ background:'linear-gradient(135deg,#0D9488,#1E40AF)', color:'#fff', border:'none', borderRadius:12, padding:'13px 28px', fontSize:14, fontWeight:700, cursor:'pointer', fontFamily:'inherit', boxShadow:'0 4px 16px rgba(13,148,136,.35)', transition:'all .2s' }}
              onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-2px)';e.currentTarget.style.boxShadow='0 8px 24px rgba(13,148,136,.5)';}}
              onMouseLeave={e=>{e.currentTarget.style.transform='translateY(0)';e.currentTarget.style.boxShadow='0 4px 16px rgba(13,148,136,.35)';}}
            >📅 Book Appointment →</button>
          </div>
        )}
      </div>
      <style>{`@keyframes fadeInUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}`}</style>
    </section>
  );
}
