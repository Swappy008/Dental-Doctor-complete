'use client';
import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '../../hooks/useAuth';

const NAV = [
  { href: '/admin/dashboard', icon: '▦', label: 'Dashboard' },
  { href: '/admin/appointments', icon: '📅', label: 'Appointments' },
  { href: '/admin/patients', icon: '👥', label: 'Patients' },
  { href: '/admin/settings', icon: '⚙️', label: 'Settings' },
];

interface Props { children: React.ReactNode; title?: string; }

export default function AdminLayout({ children, title = 'Dashboard' }: Props) {
  const { user, loading, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [dark, setDark] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [profileOpen, setProfileOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('admin-theme');
    if (saved === 'dark') setDark(true);
  }, []);

  useEffect(() => {
    if (!loading && !user) router.replace('/admin/login');
  }, [user, loading, router]);

  const toggleDark = () => {
    setDark(d => { localStorage.setItem('admin-theme', !d ? 'dark' : 'light'); return !d; });
  };

  const handleLogout = async () => { await logout(); router.replace('/admin/login'); };

  if (loading || !user) {
    return (
      <div style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', background: dark ? '#0B1120' : '#F0F7FF' }}>
        <div style={{ textAlign:'center' }}>
          <div style={{ width:52, height:52, border:'4px solid #0D9488', borderTopColor:'transparent', borderRadius:'50%', animation:'spin 0.8s linear infinite', margin:'0 auto 16px' }} />
          <p style={{ color: dark ? '#94A3B8' : '#475569', fontSize:14, fontWeight:600 }}>Loading dashboard...</p>
        </div>
        <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
      </div>
    );
  }

  const c = {
    bg: dark ? '#0B1120' : '#F0F7FF',
    sidebar: dark ? '#0F1A2E' : '#FFFFFF',
    surface: dark ? '#152032' : '#FFFFFF',
    surface2: dark ? '#1A2840' : '#F8FBFF',
    border: dark ? '#2D3F55' : '#E2EDF7',
    text: dark ? '#F1F5F9' : '#0F172A',
    muted: dark ? '#64748B' : '#94A3B8',
    sub: dark ? '#94A3B8' : '#475569',
  };

  return (
    <div style={{ display:'flex', minHeight:'100vh', background:c.bg, fontFamily:"'Plus Jakarta Sans',sans-serif" }}>
      {/* ── Sidebar ── */}
      <aside style={{
        width: sidebarOpen ? 256 : 72, minHeight:'100vh',
        background: c.sidebar, borderRight:`1px solid ${c.border}`,
        display:'flex', flexDirection:'column', transition:'width .3s ease',
        position:'sticky', top:0, height:'100vh', flexShrink:0,
        boxShadow: dark ? 'none' : '4px 0 24px rgba(13,148,136,.06)',
      }}>
        {/* Logo */}
        <div style={{ padding:'24px 20px', borderBottom:`1px solid ${c.border}`, display:'flex', alignItems:'center', gap:12, overflow:'hidden' }}>
          <div style={{ width:40, height:40, minWidth:40, background:'linear-gradient(135deg,#0D9488,#1E40AF)', borderRadius:12, display:'flex', alignItems:'center', justifyContent:'center', fontSize:20, boxShadow:'0 4px 12px rgba(13,148,136,.3)' }}>🦷</div>
          {sidebarOpen && (
            <div>
              <div style={{ fontSize:13, fontWeight:800, color:c.text, lineHeight:1.1 }}>SHREE DENTAL</div>
              <div style={{ fontSize:10, color:'#0D9488', fontWeight:600, letterSpacing:'1px', textTransform:'uppercase' }}>Admin Panel</div>
            </div>
          )}
        </div>

        {/* Nav */}
        <nav style={{ padding:'16px 12px', flex:1 }}>
          {NAV.map(item => {
            const active = pathname === item.href;
            return (
              <button key={item.href} onClick={() => router.push(item.href)} style={{
                width:'100%', display:'flex', alignItems:'center', gap:12,
                padding: sidebarOpen ? '12px 14px' : '12px', marginBottom:4,
                background: active ? 'linear-gradient(135deg,rgba(13,148,136,.15),rgba(30,64,175,.1))' : 'transparent',
                border: active ? `1px solid ${dark?'rgba(13,148,136,.3)':'rgba(13,148,136,.2)'}` : '1px solid transparent',
                borderRadius:12, cursor:'pointer', transition:'all .2s', textAlign:'left',
                color: active ? '#0D9488' : c.sub,
                justifyContent: sidebarOpen ? 'flex-start' : 'center',
              }}
                onMouseEnter={e => { if (!active) e.currentTarget.style.background = dark ? 'rgba(255,255,255,.05)' : 'rgba(13,148,136,.06)'; }}
                onMouseLeave={e => { if (!active) e.currentTarget.style.background = 'transparent'; }}
              >
                <span style={{ fontSize:18, minWidth:20, textAlign:'center' }}>{item.icon}</span>
                {sidebarOpen && <span style={{ fontSize:14, fontWeight:active?700:500 }}>{item.label}</span>}
                {sidebarOpen && active && <span style={{ marginLeft:'auto', width:6, height:6, borderRadius:'50%', background:'#0D9488', flexShrink:0 }} />}
              </button>
            );
          })}
        </nav>

        {/* Bottom: toggle + logout */}
        <div style={{ padding:'12px', borderTop:`1px solid ${c.border}` }}>
          <button onClick={() => setSidebarOpen(s => !s)} style={{
            width:'100%', padding:'10px', borderRadius:10, border:`1px solid ${c.border}`,
            background:'transparent', cursor:'pointer', color:c.muted, fontSize:16,
            display:'flex', alignItems:'center', justifyContent: sidebarOpen ? 'flex-start' : 'center', gap:10, marginBottom:8,
          }}>
            <span>{sidebarOpen ? '◀' : '▶'}</span>
            {sidebarOpen && <span style={{ fontSize:13, fontWeight:500 }}>Collapse</span>}
          </button>
          <button onClick={handleLogout} style={{
            width:'100%', padding:'10px', borderRadius:10,
            background:'rgba(239,68,68,.1)', border:'1px solid rgba(239,68,68,.2)',
            cursor:'pointer', color:'#EF4444', fontSize:13, fontWeight:600,
            display:'flex', alignItems:'center', justifyContent: sidebarOpen ? 'flex-start' : 'center', gap:10,
          }}>
            <span>🚪</span>
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* ── Main ── */}
      <div style={{ flex:1, display:'flex', flexDirection:'column', minWidth:0 }}>
        {/* Top navbar */}
        <header style={{
          background: c.sidebar, borderBottom:`1px solid ${c.border}`,
          padding:'0 28px', height:68, display:'flex', alignItems:'center',
          justifyContent:'space-between', position:'sticky', top:0, zIndex:50,
          boxShadow: dark ? 'none' : '0 2px 16px rgba(13,148,136,.05)',
        }}>
          <div>
            <h1 style={{ fontSize:20, fontWeight:800, color:c.text }}>{title}</h1>
            <p style={{ fontSize:12, color:c.muted }}>{new Date().toLocaleDateString('en-IN',{weekday:'long',year:'numeric',month:'long',day:'numeric'})}</p>
          </div>
          <div style={{ display:'flex', alignItems:'center', gap:12 }}>
            {/* Dark mode */}
            <button onClick={toggleDark} style={{ width:40, height:40, borderRadius:12, border:`1px solid ${c.border}`, background:'transparent', cursor:'pointer', fontSize:18, display:'flex', alignItems:'center', justifyContent:'center', color:c.sub, transition:'all .2s' }}
              onMouseEnter={e=>{e.currentTarget.style.background=dark?'rgba(255,255,255,.08)':'rgba(13,148,136,.08)';}}
              onMouseLeave={e=>{e.currentTarget.style.background='transparent';}}
            >{dark ? '☀️' : '🌙'}</button>

            {/* Notifications */}
            <button style={{ width:40, height:40, borderRadius:12, border:`1px solid ${c.border}`, background:'transparent', cursor:'pointer', fontSize:18, display:'flex', alignItems:'center', justifyContent:'center', position:'relative' }}>
              🔔
              <span style={{ position:'absolute', top:8, right:8, width:8, height:8, background:'#EF4444', borderRadius:'50%', border:`2px solid ${c.sidebar}` }} />
            </button> 

            {/* Profile */}
            <div style={{ position:'relative' }}>
              <button onClick={() => setProfileOpen(p=>!p)} style={{ display:'flex', alignItems:'center', gap:10, padding:'8px 14px', borderRadius:12, border:`1px solid ${c.border}`, background:'transparent', cursor:'pointer' }}>
                <div style={{ width:32, height:32, borderRadius:'50%', background:'linear-gradient(135deg,#0D9488,#1E40AF)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:14, fontWeight:700, color:'#fff' }}>
                  {user.email?.[0]?.toUpperCase() || 'A'}
                </div>
                <div style={{ textAlign:'left' }}>
                  <div style={{ fontSize:13, fontWeight:700, color:c.text }}>Dr. Admin</div>
                  <div style={{ fontSize:11, color:c.muted }}>{user.email}</div>
                </div>
              </button>
              {profileOpen && (
                <div style={{ position:'absolute', right:0, top:'calc(100% + 8px)', background:c.surface, border:`1px solid ${c.border}`, borderRadius:14, padding:'8px', minWidth:180, boxShadow:'0 8px 32px rgba(0,0,0,.15)', zIndex:100 }}>
                  <button onClick={()=>{router.push('/admin/settings');setProfileOpen(false);}} style={{ width:'100%', padding:'10px 14px', borderRadius:10, background:'transparent', border:'none', cursor:'pointer', textAlign:'left', fontSize:13, color:c.sub, fontFamily:'inherit' }}>⚙️ Settings</button>
                  <button onClick={handleLogout} style={{ width:'100%', padding:'10px 14px', borderRadius:10, background:'transparent', border:'none', cursor:'pointer', textAlign:'left', fontSize:13, color:'#EF4444', fontFamily:'inherit' }}>🚪 Logout</button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main style={{ flex:1, padding:'28px', overflowY:'auto' }}>
          {children}
        </main>
      </div>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');`}</style>
    </div>
  );
}
