'use client';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../lib/ThemeContext';
import '../lib/i18n';

export default function Footer() {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const isDark = theme==='dark';
  const hours: string[] = t('footer.hours',{returnObjects:true}) as string[];

  const scrollTo = (id: string) => document.querySelector(id)?.scrollIntoView({behavior:'smooth'});

  const serviceLinks = ['Root Canal Treatment','Teeth Cleaning','Dental Implants','Braces & Aligners','Kids Dentistry','Teeth Whitening'];
  const quickLinks = [
    { label:t('nav.why'), href:'#about' },
    { label:t('gallery.tag'), href:'#gallery' },
    { label:t('nav.testimonials'), href:'#testimonials' },
    { label:t('nav.faq'), href:'#faq' },
    { label:t('nav.book'), href:'#appt' },
  ];

  const socials = [
    { icon:'📘', label:'Facebook', color:'#1877F2' },
    { icon:'📷', label:'Instagram', color:'#E1306C' },
    { icon:'▶️', label:'YouTube', color:'#FF0000' },
    { icon:'💬', label:'WhatsApp', color:'#25D366' },
  ];

  return (
    <footer style={{ background: isDark ? '#060D1A' : '#0B1525', color:'#94A3B8' }}>
      {/* Top gradient bar */}
      <div style={{ height:4, background:'linear-gradient(90deg,#0D9488,#1E40AF,#7C3AED,#0D9488)', backgroundSize:'200% 100%', animation:'shimmer 4s linear infinite' }} />

      <div style={{ maxWidth:1160, margin:'0 auto', padding:'64px 32px 32px' }}>
        <div style={{ display:'grid', gridTemplateColumns:'1.6fr 1fr 1fr 1fr', gap:48, marginBottom:56 }} className="footer-grid">
          {/* Brand */}
          <div>
            <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:20 }}>
              <div style={{ width:46, height:46, background:'linear-gradient(135deg,#0D9488,#1E40AF)', borderRadius:14, display:'flex', alignItems:'center', justifyContent:'center', fontSize:22, boxShadow:'0 4px 16px rgba(13,148,136,.35)' }}>🦷</div>
              <div>
                <div style={{ fontSize:17, fontWeight:800, color:'#fff', lineHeight:1.1 }}>SHREE DENTAL CARE</div>
                <div style={{ color:'#14B8A6', fontSize:10, letterSpacing:'1.8px', textTransform:'uppercase', fontWeight:600 }}>Osmanabad · Maharashtra</div>
              </div>
            </div>
            <p style={{ fontSize:13, lineHeight:1.8, marginBottom:24, maxWidth:280, color:'#64748B' }}>
              {t('footer.desc')}
            </p>
            {/* Social icons */}
            <div style={{ display:'flex', gap:10, marginBottom:24 }}>
              {socials.map((s,i)=>(
                <a key={i} href="#" title={s.label} style={{
                  width:38, height:38, borderRadius:11, background:'rgba(255,255,255,.06)',
                  border:'1px solid rgba(255,255,255,.08)',
                  display:'flex', alignItems:'center', justifyContent:'center', fontSize:16,
                  textDecoration:'none', transition:'all .25s',
                }}
                  onMouseEnter={(e:any)=>{e.currentTarget.style.background=s.color+'33';e.currentTarget.style.borderColor=s.color+'66';e.currentTarget.style.transform='translateY(-3px)';}}
                  onMouseLeave={(e:any)=>{e.currentTarget.style.background='rgba(255,255,255,.06)';e.currentTarget.style.borderColor='rgba(255,255,255,.08)';e.currentTarget.style.transform='translateY(0)';}}
                >{s.icon}</a>
              ))}
            </div>
            {/* Emergency badge */}
            <a href={`tel:${process.env.NEXT_PUBLIC_CLINIC_PHONE||'+919876543210'}`} style={{
              display:'inline-flex', alignItems:'center', gap:8,
              background:'rgba(239,68,68,.12)', border:'1px solid rgba(239,68,68,.25)',
              borderRadius:12, padding:'10px 16px', textDecoration:'none',
              color:'#FCA5A5', fontSize:13, fontWeight:700, transition:'all .2s',
            }}
              onMouseEnter={(e:any)=>{e.currentTarget.style.background='rgba(239,68,68,.22)';}}
              onMouseLeave={(e:any)=>{e.currentTarget.style.background='rgba(239,68,68,.12)';}}
            >🚨 24/7 Emergency: {process.env.NEXT_PUBLIC_CLINIC_PHONE||'+91 98765 43210'}</a>
          </div>

          {/* Services */}
          <div>
            <h4 style={{ fontSize:12, fontWeight:700, color:'#fff', marginBottom:20, letterSpacing:'1.5px', textTransform:'uppercase' }}>{t('footer.services_title')}</h4>
            <ul style={{ listStyle:'none', padding:0, display:'flex', flexDirection:'column', gap:12 }}>
              {serviceLinks.map((link,i)=>(
                <li key={i}>
                  <a href="#services" onClick={e=>{e.preventDefault();scrollTo('#services');}} style={{
                    fontSize:13, color:'#64748B', textDecoration:'none', display:'flex', alignItems:'center', gap:8, transition:'all .2s',
                  }}
                    onMouseEnter={(e:any)=>{e.currentTarget.style.color='#14B8A6';e.currentTarget.style.paddingLeft='6px';}}
                    onMouseLeave={(e:any)=>{e.currentTarget.style.color='#64748B';e.currentTarget.style.paddingLeft='0';}}
                  >
                    <span style={{ color:'#0D9488', fontSize:10 }}>▶</span> {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontSize:12, fontWeight:700, color:'#fff', marginBottom:20, letterSpacing:'1.5px', textTransform:'uppercase' }}>{t('footer.links_title')}</h4>
            <ul style={{ listStyle:'none', padding:0, display:'flex', flexDirection:'column', gap:12 }}>
              {quickLinks.map((link,i)=>(
                <li key={i}>
                  <a href={link.href} onClick={e=>{e.preventDefault();scrollTo(link.href);}} style={{
                    fontSize:13, color:'#64748B', textDecoration:'none', display:'flex', alignItems:'center', gap:8, transition:'all .2s',
                  }}
                    onMouseEnter={(e:any)=>{e.currentTarget.style.color='#14B8A6';e.currentTarget.style.paddingLeft='6px';}}
                    onMouseLeave={(e:any)=>{e.currentTarget.style.color='#64748B';e.currentTarget.style.paddingLeft='0';}}
                  >
                    <span style={{ color:'#0D9488', fontSize:10 }}>▶</span> {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Timings */}
          <div>
            <h4 style={{ fontSize:12, fontWeight:700, color:'#fff', marginBottom:20, letterSpacing:'1.5px', textTransform:'uppercase' }}>{t('footer.hours_title')}</h4>
            <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
              {hours.map((h,i)=>(
                <div key={i} style={{ display:'flex', alignItems:'center', gap:8 }}>
                  <span style={{ width:8, height:8, borderRadius:'50%', background:i===hours.length-1?'#EF4444':'#0D9488', flexShrink:0 }} />
                  <span style={{ fontSize:13, color:i===hours.length-1?'#FCA5A5':'#64748B' }}>{h}</span>
                </div>
              ))}
            </div>

            {/* Mini WA card */}
            <a href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER||'919876543210'}`} target="_blank" rel="noopener noreferrer"
              style={{ display:'flex', alignItems:'center', gap:10, marginTop:24, background:'rgba(37,211,102,.1)', border:'1px solid rgba(37,211,102,.2)', borderRadius:12, padding:'12px 14px', textDecoration:'none', transition:'all .2s' }}
              onMouseEnter={(e:any)=>{e.currentTarget.style.background='rgba(37,211,102,.2)';}}
              onMouseLeave={(e:any)=>{e.currentTarget.style.background='rgba(37,211,102,.1)';}}
            >
              <span style={{ fontSize:22 }}>💬</span>
              <div>
                <div style={{ fontSize:13, fontWeight:700, color:'#4ADE80' }}>WhatsApp Us</div>
                <div style={{ fontSize:11, color:'#64748B' }}>Quick response</div>
              </div>
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop:'1px solid rgba(255,255,255,.06)', paddingTop:24, display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:12 }}>
          <p style={{ fontSize:12, color:'#475569' }}>
            {t('footer.copyright')}
          </p>
          <p style={{ fontSize:12, color:'#475569' }}>
            Best dentist in Osmanabad · Dental clinic near me · Root canal Osmanabad
          </p>
        </div>
      </div>
      <style>{`@keyframes shimmer{0%{background-position:0% 0}100%{background-position:200% 0}}`}</style>
    </footer>
  );
}
