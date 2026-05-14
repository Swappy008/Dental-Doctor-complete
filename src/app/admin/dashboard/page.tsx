'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AdminLayout from '../../../components/admin/AdminLayout';
import StatsCard from '../../../components/admin/StatsCard';
import { useAppointments } from '../../../hooks/useAppointments';
import { Appointment, AppointmentStatus } from '../../../types/admin';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Area, AreaChart } from 'recharts';

const STATUS_CFG: Record<AppointmentStatus,{label:string;color:string;bg:string}> = {
  pending:   {label:'Pending',   color:'#D97706', bg:'#FEF3C7'},
  confirmed: {label:'Confirmed', color:'#1D4ED8', bg:'#DBEAFE'},
  completed: {label:'Completed', color:'#065F46', bg:'#D1FAE5'},
  cancelled: {label:'Cancelled', color:'#991B1B', bg:'#FEE2E2'},
};

function getDarkPref() {
  if (typeof window === 'undefined') return false;
  return localStorage.getItem('admin-theme') === 'dark';
}

export default function DashboardPage() {
  const { appointments, loading, updateStatus } = useAppointments();
  const [dark, setDark] = useState(false);
  const router = useRouter();

  useEffect(() => { setDark(getDarkPref()); }, []);
  useEffect(() => {
    const obs = new MutationObserver(() => setDark(getDarkPref()));
    obs.observe(document.body, {subtree:true, childList:true});
    return () => obs.disconnect();
  }, []);

  const today = new Date().toISOString().split('T')[0];
  const stats = {
    total: appointments.length,
    pending: appointments.filter(a => a.status === 'pending').length,
    confirmed: appointments.filter(a => a.status === 'confirmed').length,
    completed: appointments.filter(a => a.status === 'completed').length,
    cancelled: appointments.filter(a => a.status === 'cancelled').length,
    todayCount: appointments.filter(a => a.date === today).length,
  };

  const todayAppts = appointments.filter(a => a.date === today).slice(0, 5);
  const recentAll = appointments.slice(0, 6);

  // Weekly chart data (last 7 days)
  const weekData = Array.from({length:7}, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - (6-i));
    const ds = d.toISOString().split('T')[0];
    const dayAppts = appointments.filter(a => a.date === ds);
    return {
      label: d.toLocaleDateString('en',{weekday:'short'}),
      appointments: dayAppts.length,
      completed: dayAppts.filter(a => a.status === 'completed').length,
    };
  });

  // Monthly data (last 6 months)
  const monthData = Array.from({length:6}, (_, i) => {
    const d = new Date(); d.setMonth(d.getMonth() - (5-i));
    const m = d.getMonth(); const y = d.getFullYear();
    const count = appointments.filter(a => {
      const ad = new Date(a.date);
      return ad.getMonth() === m && ad.getFullYear() === y;
    }).length;
    return { label: d.toLocaleDateString('en',{month:'short'}), appointments: count, completed: Math.floor(count * .7) };
  });

  const c = {
    bg: dark ? '#0B1120' : '#F0F7FF',
    surface: dark ? '#152032' : '#FFFFFF',
    border: dark ? '#2D3F55' : '#E2EDF7',
    text: dark ? '#F1F5F9' : '#0F172A',
    sub: dark ? '#94A3B8' : '#475569',
    muted: dark ? '#64748B' : '#94A3B8',
    grid: dark ? '#1A2840' : '#F1F5F9',
  };

  return (
    <AdminLayout title="Dashboard" >
      {/* ── Stats row ── */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))', gap:18, marginBottom:28 }}>
        <StatsCard icon="📊" label="Total Appointments" value={stats.total} sub="All time" color="#0D9488" dark={dark} trend={{value:12,positive:true}} />
        <StatsCard icon="⏳" label="Pending" value={stats.pending} sub="Awaiting confirmation" color="#D97706" dark={dark} />
        <StatsCard icon="✅" label="Confirmed" value={stats.confirmed} sub="Scheduled" color="#1D4ED8" dark={dark} />
        <StatsCard icon="🏆" label="Completed" value={stats.completed} sub="Treatments done" color="#16A34A" dark={dark} trend={{value:8,positive:true}} />
        <StatsCard icon="📅" label="Today" value={stats.todayCount} sub="Appointments today" color="#7C3AED" dark={dark} />
        <StatsCard icon="❌" label="Cancelled" value={stats.cancelled} sub="This month" color="#EF4444" dark={dark} />
      </div>

      {/* ── Charts row ── */}
      <div style={{ display:'grid', gridTemplateColumns:'1.2fr 1fr', gap:20, marginBottom:28 }}>
        {/* Weekly bar chart */}
        <div style={{ background:c.surface, borderRadius:20, padding:'24px', border:`1px solid ${c.border}`, boxShadow:dark?'none':'0 2px 20px rgba(13,148,136,.05)' }}>
          <div style={{ marginBottom:20, display:'flex', justifyContent:'space-between', alignItems:'center' }}>
            <div>
              <h3 style={{ fontSize:16, fontWeight:800, color:c.text, marginBottom:2 }}>Weekly Appointments</h3>
              <p style={{ fontSize:12, color:c.muted }}>Last 7 days overview</p>
            </div>
            <div style={{ display:'flex', gap:12 }}>
              <div style={{ display:'flex', alignItems:'center', gap:6 }}><div style={{ width:10, height:10, borderRadius:2, background:'#0D9488' }}/><span style={{ fontSize:11, color:c.muted }}>Total</span></div>
              <div style={{ display:'flex', alignItems:'center', gap:6 }}><div style={{ width:10, height:10, borderRadius:2, background:'#1E40AF' }}/><span style={{ fontSize:11, color:c.muted }}>Completed</span></div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={weekData} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke={c.grid} vertical={false} />
              <XAxis dataKey="label" axisLine={false} tickLine={false} tick={{fill:c.muted, fontSize:12}} />
              <YAxis axisLine={false} tickLine={false} tick={{fill:c.muted, fontSize:11}} allowDecimals={false} />
              <Tooltip contentStyle={{background:c.surface, border:`1px solid ${c.border}`, borderRadius:10, fontSize:13}} />
              <Bar dataKey="appointments" fill="#0D9488" radius={[6,6,0,0]} />
              <Bar dataKey="completed" fill="#1E40AF" radius={[6,6,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Monthly area chart */}
        <div style={{ background:c.surface, borderRadius:20, padding:'24px', border:`1px solid ${c.border}`, boxShadow:dark?'none':'0 2px 20px rgba(13,148,136,.05)' }}>
          <div style={{ marginBottom:20 }}>
            <h3 style={{ fontSize:16, fontWeight:800, color:c.text, marginBottom:2 }}>Patient Growth</h3>
            <p style={{ fontSize:12, color:c.muted }}>Monthly trend</p>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={monthData}>
              <defs>
                <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0D9488" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#0D9488" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={c.grid} vertical={false} />
              <XAxis dataKey="label" axisLine={false} tickLine={false} tick={{fill:c.muted, fontSize:12}} />
              <YAxis axisLine={false} tickLine={false} tick={{fill:c.muted, fontSize:11}} allowDecimals={false} />
              <Tooltip contentStyle={{background:c.surface, border:`1px solid ${c.border}`, borderRadius:10, fontSize:13}} />
              <Area type="monotone" dataKey="appointments" stroke="#0D9488" strokeWidth={2.5} fill="url(#grad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ── Today + Recent ── */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1.4fr', gap:20 }}>
        {/* Today's appointments */}
        <div style={{ background:c.surface, borderRadius:20, padding:24, border:`1px solid ${c.border}` }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:20 }}>
            <h3 style={{ fontSize:16, fontWeight:800, color:c.text }}>Today's Schedule</h3>
            <span style={{ background:'#DBEAFE', color:'#1D4ED8', fontSize:12, fontWeight:700, padding:'4px 12px', borderRadius:100 }}>{stats.todayCount} appointments</span>
          </div>
          {todayAppts.length === 0 ? (
            <div style={{ textAlign:'center', padding:'32px 0', color:c.muted }}>
              <div style={{ fontSize:36, marginBottom:8 }}>📭</div>
              <p style={{ fontSize:14 }}>No appointments today</p>
            </div>
          ) : todayAppts.map((a, i) => {
            const sc = STATUS_CFG[a.status];
            return (
              <div key={a.id} style={{ display:'flex', gap:12, alignItems:'center', padding:'12px 0', borderBottom: i < todayAppts.length-1 ? `1px solid ${c.border}` : 'none' }}>
                <div style={{ width:40, height:40, borderRadius:'50%', background:`${sc.color}22`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:16, flexShrink:0 }}>
                  {a.isEmergency ? '🚨' : '👤'}
                </div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontSize:14, fontWeight:700, color:c.text, marginBottom:2 }}>{a.name}</div>
                  <div style={{ fontSize:12, color:c.muted, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{a.treatment}</div>
                </div>
                <div style={{ background:sc.bg, color:sc.color, fontSize:11, fontWeight:700, padding:'3px 10px', borderRadius:100, flexShrink:0 }}>{sc.label}</div>
              </div>
            );
          })}
          <button onClick={()=>router.push('/admin/appointments')} style={{ width:'100%', marginTop:16, padding:'11px', background:'linear-gradient(135deg,#0D9488,#1E40AF)', color:'#fff', border:'none', borderRadius:12, fontSize:13, fontWeight:700, cursor:'pointer', fontFamily:'inherit' }}>
            View All Appointments →
          </button>
        </div>

        {/* Recent appointments table */}
        <div style={{ background:c.surface, borderRadius:20, padding:24, border:`1px solid ${c.border}` }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:20 }}>
            <h3 style={{ fontSize:16, fontWeight:800, color:c.text }}>Recent Appointments</h3>
            <button onClick={()=>router.push('/admin/appointments')} style={{ fontSize:12, fontWeight:700, color:'#0D9488', background:'none', border:'none', cursor:'pointer' }}>View all →</button>
          </div>
          <div style={{ overflowX:'auto' }}>
            <table style={{ width:'100%', borderCollapse:'collapse' }}>
              <thead>
                <tr>
                  {['Patient','Treatment','Date','Status'].map(h=>(
                    <th key={h} style={{ fontSize:11, fontWeight:700, color:c.muted, textAlign:'left', padding:'0 12px 12px 0', textTransform:'uppercase', letterSpacing:'.5px' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recentAll.map((a, i) => {
                  const sc = STATUS_CFG[a.status];
                  return (
                    <tr key={a.id} style={{ borderTop:`1px solid ${c.border}` }}>
                      <td style={{ padding:'12px 12px 12px 0' }}>
                        <div style={{ fontSize:13, fontWeight:700, color:c.text }}>{a.name}</div>
                        <div style={{ fontSize:11, color:c.muted }}>{a.mobile}</div>
                      </td>
                      <td style={{ padding:'12px 12px 12px 0', fontSize:12, color:c.sub }}>{a.treatment}</td>
                      <td style={{ padding:'12px 12px 12px 0', fontSize:12, color:c.sub }}>{a.date}</td>
                      <td style={{ padding:'12px 0' }}>
                        <span style={{ background:sc.bg, color:sc.color, fontSize:11, fontWeight:700, padding:'3px 10px', borderRadius:100 }}>{sc.label}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
