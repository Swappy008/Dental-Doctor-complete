'use client';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../lib/ThemeContext';
import '../lib/i18n';

export default function Hero() {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  const badges = [
    { icon: '👨‍⚕️', label: t('hero.badge1') },
    { icon: '💰', label: t('hero.badge2') },
    { icon: '⚙️', label: t('hero.badge3') },
  ];

  const btnBase: React.CSSProperties = {
    border: 'none', borderRadius: 14, padding: '15px 28px',
    fontSize: 15, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit',
    display: 'flex', alignItems: 'center', gap: 9, transition: 'all .25s',
  };

  return (
    <section style={{
      background: isDark
        ? 'linear-gradient(135deg,#060D1A 0%,#0D2040 45%,#0A3D35 100%)'
        : 'linear-gradient(135deg,#0F172A 0%,#1a3a6e 50%,#0F766E 100%)',
      minHeight: '100vh', display: 'flex', alignItems: 'center',
      padding: '100px 32px 80px', position: 'relative', overflow: 'hidden',
    }}>
      {/* Decorative orbs */}
      <div style={{ position:'absolute', width:500, height:500, borderRadius:'50%', background:'rgba(13,148,136,.08)', top:-100, right:-100, filter:'blur(60px)' }} />
      <div style={{ position:'absolute', width:400, height:400, borderRadius:'50%', background:'rgba(30,64,175,.1)', bottom:-100, left:-60, filter:'blur(60px)' }} />
      {/* Grid dots */}
      <div style={{ position:'absolute', inset:0, backgroundImage:"url(\"data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='1' cy='1' r='1' fill='rgba(255,255,255,0.04)'/%3E%3C/svg%3E\")", backgroundSize:'40px 40px' }} />

      <div style={{ maxWidth: 1160, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center', position: 'relative', zIndex: 1, width: '100%' }} className="hero-grid">
        <div>
          <div style={{ display:'inline-flex', alignItems:'center', gap:8, background:'rgba(13,148,136,.2)', border:'1px solid rgba(13,148,136,.35)', color:'#5EEAD4', padding:'8px 18px', borderRadius:100, fontSize:13, fontWeight:600, marginBottom:28 }}>
            <span style={{ width:6, height:6, borderRadius:'50%', background:'#14B8A6', animation:'pulse-dot 2s infinite', display:'block' }} />
            {t('hero.badge')}
          </div>

          <h1 style={{ fontFamily:"'DM Serif Display',serif", fontSize:'clamp(38px,5.5vw,62px)', color:'#fff', lineHeight:1.08, marginBottom:22, letterSpacing:'-.5px' }}>
            {t('hero.title_line1')}<br />
            <em style={{ color:'#5EEAD4', fontStyle:'italic' }}>{t('hero.title_line2')}</em><br />
            {t('hero.title_line3')}
          </h1>

          <p style={{ color:'#94A3B8', fontSize:17, lineHeight:1.75, marginBottom:40, maxWidth:480 }}>
            {t('hero.subtitle')}
          </p>

          {/* All 3 buttons same premium style */}
          <div style={{ display:'flex', flexWrap:'wrap', gap:14, marginBottom:48 }}>
            <button onClick={() => scrollTo('appt')} style={{
              ...btnBase,
              background:'linear-gradient(135deg,#0D9488,#1E40AF)',
              color:'#fff', boxShadow:'0 6px 24px rgba(13,148,136,.45)',
            }}
              onMouseEnter={e => { e.currentTarget.style.transform='translateY(-3px)'; e.currentTarget.style.boxShadow='0 12px 32px rgba(13,148,136,.6)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='0 6px 24px rgba(13,148,136,.45)'; }}
            >
              📅 {t('hero.btn_book')}
            </button>
            <a href={`tel:${process.env.NEXT_PUBLIC_CLINIC_PHONE||'+919876543210'}`} style={{
              ...btnBase,
              background:'linear-gradient(135deg,#1E40AF,#2563EB)',
              color:'#fff', boxShadow:'0 6px 24px rgba(30,64,175,.45)', textDecoration:'none',
            }}
              onMouseEnter={(e:any) => { e.currentTarget.style.transform='translateY(-3px)'; e.currentTarget.style.boxShadow='0 12px 32px rgba(30,64,175,.6)'; }}
              onMouseLeave={(e:any) => { e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='0 6px 24px rgba(30,64,175,.45)'; }}
            >
              📞 {t('hero.btn_call')}
            </a>
            <a href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER||'919876543210'}`} style={{
              ...btnBase,
              background:'linear-gradient(135deg,#16A34A,#25D366)',
              color:'#fff', boxShadow:'0 6px 24px rgba(37,211,102,.45)', textDecoration:'none',
            }}
              onMouseEnter={(e:any) => { e.currentTarget.style.transform='translateY(-3px)'; e.currentTarget.style.boxShadow='0 12px 32px rgba(37,211,102,.6)'; }}
              onMouseLeave={(e:any) => { e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='0 6px 24px rgba(37,211,102,.45)'; }}
            >
              💬 {t('hero.btn_wa')}
            </a>
          </div>

          <div style={{ display:'flex', gap:24, flexWrap:'wrap' }}>
            {badges.map((b,i) => (
              <div key={i} style={{ display:'flex', alignItems:'center', gap:9, color:'#CBD5E1', fontSize:13, fontWeight:500 }}>
                <div style={{ width:34, height:34, background:'rgba(255,255,255,.08)', border:'1px solid rgba(255,255,255,.1)', borderRadius:9, display:'flex', alignItems:'center', justifyContent:'center', fontSize:16 }}>{b.icon}</div>
                {b.label}
              </div>
            ))}
          </div>
        </div>

        {/* Right card */}
        <div style={{ background:'rgba(255,255,255,.05)', backdropFilter:'blur(24px)', border:'1px solid rgba(255,255,255,.1)', borderRadius:28, padding:36 }} className="hero-card">
          <div style={{ height:300, background:'linear-gradient(135deg,rgba(13,148,136,.25),rgba(30,64,175,.25))', borderRadius:18, display:'flex', alignItems:'center', justifyContent:'center', flexDirection:'column', gap:12, marginBottom:24, border:'1px solid rgba(255,255,255,.08)' }}>
            <div style={{ fontSize:72 }}>🦷</div>
            <p style={{ color:'#5EEAD4', fontSize:16, fontWeight:600 }}>Shree Dental Care</p>
            <p style={{ color:'#64748B', fontSize:13 }}>Replace with your clinic photo</p>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:12 }}>
            {[
              { num:t('hero.stat1_num'), label:t('hero.stat1_label') },
              { num:t('hero.stat2_num'), label:t('hero.stat2_label') },
              { num:t('hero.stat3_num'), label:t('hero.stat3_label') },
            ].map((s,i)=>(
              <div key={i} style={{ textAlign:'center', padding:'14px 8px', background:'rgba(255,255,255,.06)', border:'1px solid rgba(255,255,255,.08)', borderRadius:14 }}>
                <div style={{ fontSize:22, fontWeight:800, color:'#fff', letterSpacing:'-.5px' }}>{s.num}</div>
                <div style={{ fontSize:11, color:'#94A3B8', marginTop:3 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media(max-width:900px){.hero-grid{grid-template-columns:1fr!important}.hero-card{display:none!important}}
        @keyframes pulse-dot{0%,100%{opacity:1}50%{opacity:.3}}
      `}</style>
    </section>
  );
}
