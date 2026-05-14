'use client';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../lib/ThemeContext';
import '../lib/i18n';

interface FAQItem { q:string; a:string; }

export default function FAQ() {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const isDark = theme==='dark';
  const [open, setOpen] = useState<number|null>(0);
  const faqs: FAQItem[] = t('faq.list',{returnObjects:true}) as FAQItem[];

  return (
    <section id="faq" style={{ padding:'88px 32px', background:isDark?'var(--surf2)':'#EFF8FF' }}>
      <div style={{ maxWidth:1160, margin:'0 auto' }}>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1.4fr', gap:64, alignItems:'start' }} className="faq-grid">
          {/* Left info panel */}
          <div style={{ position:'sticky', top:96 }}>
            <div className="sec-tag">❓ {t('faq.tag')}</div>
            <h2 style={{ fontFamily:"'DM Serif Display',serif", fontSize:'clamp(28px,4vw,40px)', color:'var(--ch)', marginBottom:16, lineHeight:1.2 }}>
              {t('faq.title')}
            </h2>
            <p style={{ color:'var(--cb)', fontSize:15, lineHeight:1.7, marginBottom:32 }}>
              {t('faq.subtitle')}
            </p>
            {/* CTA box */}
            <div style={{ background:'linear-gradient(135deg,#0D9488,#1E40AF)', borderRadius:20, padding:28, color:'#fff' }}>
              <div style={{ fontSize:28, marginBottom:12 }}>💬</div>
              <h4 style={{ fontSize:16, fontWeight:700, marginBottom:8 }}>Still have questions?</h4>
              <p style={{ fontSize:13, opacity:.85, lineHeight:1.6, marginBottom:18 }}>Our team is happy to help. Call or WhatsApp us anytime.</p>
              <a href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER||'919876543210'}`}
                style={{ display:'inline-flex', alignItems:'center', gap:8, background:'rgba(255,255,255,.2)', color:'#fff', borderRadius:10, padding:'10px 18px', fontSize:13, fontWeight:700, textDecoration:'none', border:'1px solid rgba(255,255,255,.3)', transition:'background .2s' }}
                onMouseEnter={(e:any)=>e.currentTarget.style.background='rgba(255,255,255,.3)'}
                onMouseLeave={(e:any)=>e.currentTarget.style.background='rgba(255,255,255,.2)'}
              >
                💬 WhatsApp Us →
              </a>
            </div>
          </div>

          {/* Accordion */}
          <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
            {faqs.map((faq, i) => (
              <div key={i} style={{
                borderRadius:18, overflow:'hidden',
                border:`1.5px solid ${open===i?'#0D9488':'var(--bdr)'}`,
                boxShadow:open===i?'0 8px 32px rgba(13,148,136,.15)':'none',
                transition:'all .3s',
              }}>
                <button onClick={()=>setOpen(open===i?null:i)} style={{
                  display:'flex', justifyContent:'space-between', alignItems:'center',
                  padding:'20px 26px', cursor:'pointer', width:'100%', textAlign:'left',
                  background:open===i?(isDark?'rgba(13,148,136,.12)':'#F0FDFA'):(isDark?'var(--surf)':'#fff'),
                  border:'none', fontFamily:'inherit', transition:'background .2s',
                }}>
                  <span style={{ fontSize:15, fontWeight:700, color:'var(--ch)', paddingRight:16, lineHeight:1.4 }}>{faq.q}</span>
                  <span style={{
                    width:30, height:30, borderRadius:'50%', flexShrink:0,
                    background:open===i?'#0D9488':'var(--bdr)',
                    display:'flex', alignItems:'center', justifyContent:'center',
                    color:open===i?'#fff':'var(--cb)', fontSize:16, fontWeight:700,
                    transform:open===i?'rotate(45deg)':'rotate(0)', transition:'all .3s',
                  }}>+</span>
                </button>
                <div style={{
                  maxHeight:open===i?300:0, overflow:'hidden', transition:'max-height .45s ease',
                  background:isDark?'var(--surf)':'#fff',
                }}>
                  <p style={{ padding:'4px 26px 22px', fontSize:14, color:'var(--cb)', lineHeight:1.8 }}>
                    {faq.a}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`@media(max-width:900px){.faq-grid{grid-template-columns:1fr!important}}`}</style>
    </section>
  );
}
