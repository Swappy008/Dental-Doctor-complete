'use client';
import { useTranslation } from 'react-i18next';
import '../lib/i18n';

interface WhyItem { icon:string; title:string; desc:string; }

export default function WhyUs() {
  const { t } = useTranslation();
  const items: WhyItem[] = t('why.list',{returnObjects:true}) as WhyItem[];

  return (
    <section id="about" style={{ padding:'88px 32px', background:'linear-gradient(135deg,#0F172A 0%,#1a3a6e 50%,#0F766E 100%)', position:'relative', overflow:'hidden' }}>
      <div style={{ position:'absolute', width:600, height:600, borderRadius:'50%', background:'rgba(13,148,136,.07)', top:-200, right:-100, filter:'blur(60px)' }} />
      <div style={{ maxWidth:1160, margin:'0 auto', position:'relative', zIndex:1 }}>
        <div style={{ textAlign:'center', marginBottom:52 }}>
          <div style={{ display:'inline-flex', alignItems:'center', gap:6, background:'rgba(13,148,136,.2)', color:'#5EEAD4', fontSize:12, fontWeight:700, letterSpacing:'1.2px', textTransform:'uppercase', padding:'6px 14px', borderRadius:100, marginBottom:16 }}>
            ⭐ {t('why.tag')}
          </div>
          <h2 style={{ fontFamily:"'DM Serif Display',serif", fontSize:'clamp(28px,4vw,42px)', color:'#fff', marginBottom:12 }}>{t('why.title')}</h2>
          <p style={{ color:'#94A3B8', fontSize:16, lineHeight:1.7, maxWidth:560, margin:'0 auto' }}>{t('why.subtitle')}</p>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(195px,1fr))', gap:20 }}>
          {items.map((item,i)=>(
            <div key={i} style={{ background:'rgba(255,255,255,.06)', border:'1px solid rgba(255,255,255,.1)', borderRadius:22, padding:30, textAlign:'center', transition:'all .3s' }}
              onMouseEnter={e=>{e.currentTarget.style.background='rgba(255,255,255,.11)';e.currentTarget.style.transform='translateY(-6px)';e.currentTarget.style.boxShadow='0 16px 40px rgba(0,0,0,.2)';}}
              onMouseLeave={e=>{e.currentTarget.style.background='rgba(255,255,255,.06)';e.currentTarget.style.transform='translateY(0)';e.currentTarget.style.boxShadow='none';}}
            >
              <div style={{ width:60, height:60, background:'rgba(13,148,136,.2)', borderRadius:18, display:'flex', alignItems:'center', justifyContent:'center', fontSize:28, margin:'0 auto 18px' }}>{item.icon}</div>
              <h3 style={{ fontSize:15, fontWeight:700, color:'#fff', marginBottom:10 }}>{item.title}</h3>
              <p style={{ fontSize:13, color:'#94A3B8', lineHeight:1.65 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
