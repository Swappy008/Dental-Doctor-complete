'use client';
import { useState, useEffect } from 'react';
import AdminLayout from '../../../components/admin/AdminLayout';
import { useAuth } from '../../../hooks/useAuth';

function getDark() { return typeof window!=='undefined' && localStorage.getItem('admin-theme')==='dark'; }

export default function SettingsPage() {
  const { user } = useAuth();
  const [dark, setDark] = useState(false);
  const [saved, setSaved] = useState(false);
  const [clinicName, setClinicName] = useState('Shree Dental Care');
  const [clinicPhone, setClinicPhone] = useState('+91 98765 43210');
  const [clinicAddress, setClinicAddress] = useState('Near Shivaji Chowk, Osmanabad, Maharashtra 413501');
  const [notifyEmail, setNotifyEmail] = useState(true);
  const [notifySMS, setNotifySMS] = useState(false);

  useEffect(() => { setDark(getDark()); }, []);

  const handleSave = () => { setSaved(true); setTimeout(()=>setSaved(false), 2500); };

  const c = {
    surface: dark?'#152032':'#FFFFFF', border: dark?'#2D3F55':'#E2EDF7',
    text: dark?'#F1F5F9':'#0F172A', sub: dark?'#94A3B8':'#475569',
    muted: dark?'#64748B':'#94A3B8', inp: dark?'#1A2840':'#F8FBFF',
    bg2: dark?'#1A2840':'#F8FBFF',
  };

  const inpStyle: React.CSSProperties = { width:'100%', padding:'12px 14px', borderRadius:12, border:`1.5px solid ${c.border}`, background:c.inp, color:c.text, fontSize:14, fontFamily:'inherit', outline:'none', boxSizing:'border-box' };

  const Section = ({ title, children }: { title:string; children:React.ReactNode }) => (
    <div style={{ background:c.surface, borderRadius:20, padding:28, border:`1px solid ${c.border}`, marginBottom:20 }}>
      <h3 style={{ fontSize:15, fontWeight:800, color:c.text, marginBottom:22, paddingBottom:14, borderBottom:`1px solid ${c.border}` }}>{title}</h3>
      {children}
    </div>
  );

  const Toggle = ({ label, desc, value, onChange }: { label:string; desc:string; value:boolean; onChange:(v:boolean)=>void }) => (
    <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'14px 0', borderBottom:`1px solid ${c.border}` }}>
      <div>
        <div style={{ fontSize:14, fontWeight:600, color:c.text }}>{label}</div>
        <div style={{ fontSize:12, color:c.muted }}>{desc}</div>
      </div>
      <button onClick={()=>onChange(!value)} style={{ width:48, height:26, borderRadius:100, background:value?'#0D9488':c.border, border:'none', cursor:'pointer', position:'relative', transition:'background .3s', flexShrink:0 }}>
        <span style={{ position:'absolute', top:3, left:value?24:3, width:20, height:20, borderRadius:'50%', background:'#fff', transition:'left .3s', boxShadow:'0 1px 4px rgba(0,0,0,.2)' }} />
      </button>
    </div>
  );

  return (
    <AdminLayout title="Settings">
      <div style={{ maxWidth:720 }}>
        {/* Account */}
        <Section title="👤 Account Information">
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
            <div>
              <label style={{ fontSize:12, fontWeight:700, color:c.muted, display:'block', marginBottom:8, textTransform:'uppercase', letterSpacing:'.5px' }}>Doctor Name</label>
              <input defaultValue="Dr. Admin" style={inpStyle} onFocus={e=>e.target.style.borderColor='#0D9488'} onBlur={e=>e.target.style.borderColor=c.border} />
            </div>
            <div>
              <label style={{ fontSize:12, fontWeight:700, color:c.muted, display:'block', marginBottom:8, textTransform:'uppercase', letterSpacing:'.5px' }}>Email</label>
              <input value={user?.email || ''} readOnly style={{ ...inpStyle, opacity:.7, cursor:'not-allowed' }} />
            </div>
          </div>
        </Section>

        {/* Clinic */}
        <Section title="🏥 Clinic Information">
          <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
            <div>
              <label style={{ fontSize:12, fontWeight:700, color:c.muted, display:'block', marginBottom:8, textTransform:'uppercase', letterSpacing:'.5px' }}>Clinic Name</label>
              <input value={clinicName} onChange={e=>setClinicName(e.target.value)} style={inpStyle} onFocus={e=>e.target.style.borderColor='#0D9488'} onBlur={e=>e.target.style.borderColor=c.border} />
            </div>
            <div>
              <label style={{ fontSize:12, fontWeight:700, color:c.muted, display:'block', marginBottom:8, textTransform:'uppercase', letterSpacing:'.5px' }}>Phone Number</label>
              <input value={clinicPhone} onChange={e=>setClinicPhone(e.target.value)} style={inpStyle} onFocus={e=>e.target.style.borderColor='#0D9488'} onBlur={e=>e.target.style.borderColor=c.border} />
            </div>
            <div>
              <label style={{ fontSize:12, fontWeight:700, color:c.muted, display:'block', marginBottom:8, textTransform:'uppercase', letterSpacing:'.5px' }}>Address</label>
              <textarea value={clinicAddress} onChange={e=>setClinicAddress(e.target.value)} rows={2} style={{ ...inpStyle, resize:'vertical' }} onFocus={e=>e.target.style.borderColor='#0D9488'} onBlur={e=>e.target.style.borderColor=c.border} />
            </div>
          </div>
        </Section>

        {/* Notifications */}
        <Section title="🔔 Notification Preferences">
          <Toggle label="Email Notifications" desc="Receive new appointment alerts via email" value={notifyEmail} onChange={setNotifyEmail} />
          <Toggle label="SMS Notifications" desc="Get SMS reminders for upcoming appointments" value={notifySMS} onChange={setNotifySMS} />
        </Section>

        {/* Firebase Info */}
        <Section title="🔥 Firebase Configuration">
          <div style={{ background:c.bg2, borderRadius:12, padding:'14px 16px', marginBottom:16 }}>
            <p style={{ fontSize:13, color:c.sub, lineHeight:1.7 }}>
              Configure your Firebase credentials in <code style={{ background:dark?'#243454':'#E2E8F0', padding:'1px 6px', borderRadius:4, fontSize:12 }}>.env.local</code> to enable real-time appointment sync and authentication.
            </p>
          </div>
          {['NEXT_PUBLIC_FIREBASE_API_KEY','NEXT_PUBLIC_FIREBASE_PROJECT_ID','NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN'].map(k => (
            <div key={k} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'10px 0', borderBottom:`1px solid ${c.border}` }}>
              <code style={{ fontSize:12, color:c.muted }}>{k}</code>
              <span style={{ fontSize:12, background:process.env[k]?'#D1FAE5':'#FEE2E2', color:process.env[k]?'#065F46':'#991B1B', padding:'2px 10px', borderRadius:100, fontWeight:700 }}>
                {process.env[k] ? '✓ Set' : '✗ Missing'}
              </span>
            </div>
          ))}
        </Section>

        {/* Save */}
        <div style={{ display:'flex', gap:12 }}>
          <button onClick={handleSave} style={{ flex:1, padding:'14px', background:'linear-gradient(135deg,#0D9488,#1E40AF)', color:'#fff', border:'none', borderRadius:14, fontSize:15, fontWeight:700, cursor:'pointer', fontFamily:'inherit', boxShadow:'0 4px 16px rgba(13,148,136,.35)', transition:'all .2s' }}
            onMouseEnter={e=>(e.currentTarget.style.transform='translateY(-2px)')}
            onMouseLeave={e=>(e.currentTarget.style.transform='translateY(0)')}
          >{saved ? '✅ Saved!' : '💾 Save Settings'}</button>
          <a href="/" style={{ padding:'14px 24px', background:'transparent', color:c.sub, border:`1.5px solid ${c.border}`, borderRadius:14, fontSize:15, fontWeight:600, textDecoration:'none', display:'flex', alignItems:'center' }}>
            ← Website
          </a>
        </div>
      </div>
    </AdminLayout>
  );
}
