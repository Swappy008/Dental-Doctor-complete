'use client';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../lib/ThemeContext';
import '../lib/i18n';

export default function Contact() {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const isDark = theme==='dark';

  const phone = process.env.NEXT_PUBLIC_CLINIC_PHONE||'+919876543210';
  const wa    = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER||'919876543210';
  const waMsg = encodeURIComponent('Hello! I have a dental emergency and need immediate assistance.');

  const contactItems = [
    { icon:'📍', title:t('contact.address_title'), value:process.env.NEXT_PUBLIC_CLINIC_ADDRESS||'Rajmata Jijau Chowk, Barshi Naka, DIC Rd, Dharashiv, Maharashtra 413501' },
    { icon:'📞', title:t('contact.phone_title'), value:`${phone}\n${process.env.NEXT_PUBLIC_CLINIC_PHONE2||'+91 98765 43211'}` },
    { icon:'✉️', title:t('contact.email_title'), value:process.env.NEXT_PUBLIC_CLINIC_EMAIL||'info@shreedentalosmanbad.com' },
    { icon:'⏰', title:t('contact.hours_title'), value:t('contact.hours_value') },
  ];

  return (
    <section id="contact" style={{ padding:'88px 32px', background:isDark?'var(--bg)':'#fff' }}>
      <div style={{ maxWidth:1160, margin:'0 auto' }}>
        <div style={{ textAlign:'center', marginBottom:52 }}>
          <div className="sec-tag">📍 {t('contact.tag')}</div>
          <h2 style={{ fontFamily:"'DM Serif Display',serif", fontSize:'clamp(28px,4vw,42px)', color:'var(--ch)', marginBottom:12 }}>
            {t('contact.title')}
          </h2>
          <p style={{ color:'var(--cb)', fontSize:16, lineHeight:1.7, maxWidth:440, margin:'0 auto' }}>
            {t('contact.subtitle')}
          </p>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'1fr 1.3fr', gap:40 }} className="contact-grid">
          <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
            {contactItems.map((item,i)=>(
              <div key={i} style={{ display:'flex', gap:14, alignItems:'flex-start', padding:20, background:isDark?'var(--surf)':'#F8FBFF', borderRadius:16, border:`1px solid var(--bdr)` }}>
                <div style={{ width:44, height:44, minWidth:44, background:'linear-gradient(135deg,var(--teal-l),var(--blue-l))', borderRadius:12, display:'flex', alignItems:'center', justifyContent:'center', fontSize:20 }}>
                  {item.icon}
                </div>
                <div>
                  <div style={{ fontSize:13, fontWeight:700, color:'var(--ch)', marginBottom:3 }}>{item.title}</div>
                  <div style={{ fontSize:13, color:'var(--cb)', lineHeight:1.6, whiteSpace:'pre-line' }}>{item.value}</div>
                </div>
              </div>
            ))}

            {/* Premium action buttons */}
            {/* Premium Action Buttons */}
<div
  style={{
    display: 'flex',
    gap: 14,
    marginTop: 10,
    flexWrap: 'wrap',
  }}
>
  {/* WhatsApp Button */}
  <a
    href={`https://wa.me/${wa}?text=${waMsg}`}
    target="_blank"
    rel="noopener noreferrer"
    style={{
      flex: 1,
      minWidth: 160,

      background: isDark
        ? 'linear-gradient(135deg,#128C7E,#25D366)'
        : 'linear-gradient(135deg,#25D366,#1EBE5D)',

      color: '#FFFFFF',

      textDecoration: 'none',

      borderRadius: 18,

      padding: '16px 18px',

      display: 'flex',
      alignItems: 'center',
      gap: 14,

      border: '1px solid rgba(255,255,255,0.10)',

      boxShadow: isDark
        ? '0 10px 28px rgba(37,211,102,0.22)'
        : '0 10px 28px rgba(37,211,102,0.18)',

      transition: 'all .25s ease',
    }}
    onMouseEnter={(e: any) => {
      e.currentTarget.style.transform = 'translateY(-2px)';
      e.currentTarget.style.boxShadow =
        '0 16px 34px rgba(37,211,102,0.28)';
    }}
    onMouseLeave={(e: any) => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = isDark
        ? '0 10px 28px rgba(37,211,102,0.22)'
        : '0 10px 28px rgba(37,211,102,0.18)';
    }}
  >
    {/* Icon */}
    <div
      style={{
        width: 48,
        height: 48,

        borderRadius: 14,

        background: 'rgb(255 255 255 / 70%);',

        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',

        fontSize: 22,

        flexShrink: 0,
      }}
    >
      💬
    </div>

    {/* Text */}
    <div>
      <div
        style={{
          fontSize: 15,
          fontWeight: 800,
          letterSpacing: '.2px',
          marginBottom: 3,
        }}
      >
        {t('contact.btn_wa')}
      </div>

      <div
        style={{
          fontSize: 12,
          opacity: 0.92,
          lineHeight: 1.45,
          fontWeight: 500,
        }}
      >
        Chat instantly with our clinic
      </div>
    </div>
  </a>

  {/* Emergency Call Button */}
  <a
    href={`tel:${phone}`}
    style={{
      flex: 1,
      minWidth: 160,

      background: isDark
        ? 'linear-gradient(135deg,#B91C1C,#EF4444)'
        : 'linear-gradient(135deg,#EF4444,#DC2626)',

      color: '#FFFFFF',

      textDecoration: 'none',

      borderRadius: 18,

      padding: '16px 18px',

      display: 'flex',
      alignItems: 'center',
      gap: 14,

      border: '1px solid rgba(255,255,255,0.10)',

      boxShadow: isDark
        ? '0 10px 28px rgba(239,68,68,0.24)'
        : '0 10px 28px rgba(239,68,68,0.18)',

      transition: 'all .25s ease',
    }}
    onMouseEnter={(e: any) => {
      e.currentTarget.style.transform = 'translateY(-2px)';
      e.currentTarget.style.boxShadow =
        '0 16px 34px rgba(239,68,68,0.30)';
    }}
    onMouseLeave={(e: any) => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = isDark
        ? '0 10px 28px rgba(239,68,68,0.24)'
        : '0 10px 28px rgba(239,68,68,0.18)';
    }}
  >
    {/* Icon */}
    <div
      style={{
        width: 48,
        height: 48,

        borderRadius: 14,

        background: 'rgb(255 255 255 / 62%)',

        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',

        fontSize: 22,

        flexShrink: 0,
      }}
    >
      🚨
    </div>

    {/* Text */}
    <div>
      <div
        style={{
          fontSize: 15,
          fontWeight: 800,
          letterSpacing: '.2px',
          marginBottom: 3,
        }}
      >
        {t('contact.btn_emergency')}
      </div>

      <div
        style={{
          fontSize: 12,
          opacity: 0.92,
          lineHeight: 1.45,
          fontWeight: 500,
        }}
      >
        Fast emergency dental support
      </div>
    </div>
  </a>
</div>
          </div>

          {/* Map */}
          <div
  style={{
    background: isDark ? 'var(--surf)' : '#FFFFFF',
    borderRadius: 24,
    overflow: 'hidden',
    border: `1px solid var(--bdr)`,
    height: 440,
    display: 'flex',
    flexDirection: 'column',
    boxShadow: '0 10px 30px rgba(15,23,42,0.08)',
  }}
>
  {/* HEADER */}
  <div
    style={{
      padding: '16px 20px',
      background: 'linear-gradient(135deg,#0D9488,#1E40AF)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
    }}
  >
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <span style={{ fontSize: 18 }}>📍</span>
      <span style={{ color: '#fff', fontSize: 14, fontWeight: 700 }}>
        Shree Dental Care — Osmanabad
      </span>
    </div>

    <span
      style={{
        color: '#fff',
        fontSize: 11,
        background: 'rgba(255,255,255,0.15)',
        padding: '4px 10px',
        borderRadius: 20,
        fontWeight: 600,
      }}
    >
      Open in Maps
    </span>
  </div>

  {/* MAP */}
  <div style={{ flex: 1 }}>
    <iframe
      src="https://www.google.com/maps?q=Shree+Dental+Care+Osmanabad&output=embed"
      width="100%"
      height="100%"
      style={{ border: 0 }}
      loading="lazy"
      allowFullScreen
    />
  </div>

  {/* FOOTER ACTIONS */}
  <div
    style={{
      padding: 16,
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      background: isDark ? '#0B1220' : '#F8FAFC',
    }}
  >
    <p
      style={{
        fontSize: 13,
        color: 'var(--cb)',
        textAlign: 'center',
        fontWeight: 500,
      }}
    >
      Rajmata Jijau Chowk, Barshi Naka, DIC Rd, Dharashiv, Maharashtra 413501
    </p>

    <div
      style={{
        display: 'flex',
        gap: 10,
      }}
    >
      {/* Directions */}
      <a
        href="https://www.google.com/maps/dir/?api=1&destination=Shree+Dental+Care+Osmanabad"
        target="_blank"
        style={{
          flex: 1,
          textAlign: 'center',
          background: '#0D9488',
          color: '#fff',
          textDecoration: 'none',
          padding: '10px',
          borderRadius: 10,
          fontSize: 13,
          fontWeight: 700,
        }}
      >
        🧭 Directions
      </a>

      
    </div>
  </div>
</div>
        </div>
      </div>
    </section>
  );
}
