'use client';
import { useState, useEffect, useMemo } from 'react';
import AdminLayout from '../../../components/admin/AdminLayout';
import AppointmentModal from '../../../components/admin/AppointmentModal';
import { useAppointments } from '../../../hooks/useAppointments';
import { Appointment, AppointmentStatus } from '../../../types/admin';

const STATUS_CFG: Record<AppointmentStatus,{label:string;color:string;bg:string}> = {
  pending:   {label:'Pending',   color:'#D97706', bg:'#FEF3C7'},
  confirmed: {label:'Confirmed', color:'#1D4ED8', bg:'#DBEAFE'},
  completed: {label:'Completed', color:'#065F46', bg:'#D1FAE5'},
  cancelled: {label:'Cancelled', color:'#991B1B', bg:'#FEE2E2'},
};

const PAGE_SIZE = 8;

function getDark() { return typeof window!=='undefined' && localStorage.getItem('admin-theme')==='dark'; }

export default function AppointmentsPage() {
  const { appointments, loading, updateStatus, deleteAppointment, addNote } = useAppointments();
  const [dark, setDark] = useState(false);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<AppointmentStatus|'all'>('all');
  const [dateFilter, setDateFilter] = useState('');
  const [selected, setSelected] = useState<Appointment|null>(null);
  const [page, setPage] = useState(1);
  const [exporting, setExporting] = useState(false);

  useEffect(() => { setDark(getDark()); }, []);

  const filtered = useMemo(() => {
    return appointments.filter(a => {
      const q = search.toLowerCase();
      const matchSearch = !q || a.name.toLowerCase().includes(q) || a.mobile.includes(q) || a.treatment.toLowerCase().includes(q);
      const matchStatus = statusFilter === 'all' || a.status === statusFilter;
      const matchDate = !dateFilter || a.date === dateFilter;
      return matchSearch && matchStatus && matchDate;
    });
  }, [appointments, search, statusFilter, dateFilter]);

  const paginated = filtered.slice((page-1)*PAGE_SIZE, page*PAGE_SIZE);
  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);

  const exportCSV = () => {
    const headers = ['Name','Mobile','Date','Treatment','Status','Message','Doctor Notes','Created'];
    const rows = filtered.map(a => [a.name, a.mobile, a.date, a.treatment, a.status, a.message, a.doctorNotes, a.createdAt].map(v => `"${v}"`).join(','));
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], {type:'text/csv'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url; link.download = `appointments-${new Date().toISOString().split('T')[0]}.csv`;
    link.click(); URL.revokeObjectURL(url);
  };

  const exportPDF = async () => {
    setExporting(true);
    try {
      const { default: jsPDF } = await import('jspdf');
      const { default: autoTable } = await import('jspdf-autotable');
      const doc = new jsPDF();
      doc.setFontSize(18); doc.text('Shree Dental Care - Appointments', 14, 20);
      doc.setFontSize(11); doc.text(`Generated: ${new Date().toLocaleDateString('en-IN')}`, 14, 30);
      autoTable(doc, {
        startY: 38,
        head: [['Patient','Mobile','Date','Treatment','Status']],
        body: filtered.map(a => [a.name, a.mobile, a.date, a.treatment, a.status]),
        styles: { fontSize: 10 },
        headStyles: { fillColor: [13, 148, 136] },
      });
      doc.save(`appointments-${new Date().toISOString().split('T')[0]}.pdf`);
    } catch (e) { alert('PDF export requires: npm install jspdf jspdf-autotable'); }
    setExporting(false);
  };

  const c = {
    bg: dark?'#0B1120':'#F0F7FF', surface: dark?'#152032':'#FFFFFF',
    border: dark?'#2D3F55':'#E2EDF7', text: dark?'#F1F5F9':'#0F172A',
    sub: dark?'#94A3B8':'#475569', muted: dark?'#64748B':'#94A3B8',
    inp: dark?'#1A2840':'#F8FBFF',
  };

  return (
    <AdminLayout title="Appointments">
      {/* ── Toolbar ── */}
      <div style={{ background:c.surface, borderRadius:20, padding:'20px 24px', border:`1px solid ${c.border}`, marginBottom:20, display:'flex', flexWrap:'wrap', gap:12, alignItems:'center' }}>
        {/* Search */}
        <div style={{ position:'relative', flex:'1 1 200px', minWidth:180 }}>
          <span style={{ position:'absolute', left:12, top:'50%', transform:'translateY(-50%)', fontSize:16, color:c.muted }}>🔍</span>
          <input value={search} onChange={e=>{setSearch(e.target.value);setPage(1);}} placeholder="Search patient, mobile, treatment..." style={{ width:'100%', padding:'11px 14px 11px 40px', borderRadius:12, border:`1.5px solid ${c.border}`, background:c.inp, color:c.text, fontSize:13, fontFamily:'inherit', outline:'none', boxSizing:'border-box' }} onFocus={e=>e.target.style.borderColor='#0D9488'} onBlur={e=>e.target.style.borderColor=c.border} />
        </div>

        {/* Status filter */}
        <select value={statusFilter} onChange={e=>{setStatusFilter(e.target.value as any);setPage(1);}} style={{ padding:'11px 14px', borderRadius:12, border:`1.5px solid ${c.border}`, background:c.inp, color:c.text, fontSize:13, fontFamily:'inherit', outline:'none', cursor:'pointer' }} onFocus={e=>e.target.style.borderColor='#0D9488'} onBlur={e=>e.target.style.borderColor=c.border}>
          <option value="all">All Statuses</option>
          {(Object.keys(STATUS_CFG) as AppointmentStatus[]).map(s=><option key={s} value={s}>{STATUS_CFG[s].label}</option>)}
        </select>

        {/* Date filter */}
        <input type="date" value={dateFilter} onChange={e=>{setDateFilter(e.target.value);setPage(1);}} style={{ padding:'11px 14px', borderRadius:12, border:`1.5px solid ${c.border}`, background:c.inp, color:c.text, fontSize:13, fontFamily:'inherit', outline:'none', cursor:'pointer' }} onFocus={e=>e.target.style.borderColor='#0D9488'} onBlur={e=>e.target.style.borderColor=c.border} />
        {dateFilter && <button onClick={()=>{setDateFilter('');setPage(1);}} style={{ padding:'11px 14px', borderRadius:12, border:`1.5px solid ${c.border}`, background:'transparent', color:c.muted, fontSize:13, cursor:'pointer', fontFamily:'inherit' }}>✕ Clear</button>}

        <div style={{ marginLeft:'auto', display:'flex', gap:10 }}>
          <button onClick={exportCSV} style={{ padding:'11px 18px', borderRadius:12, border:`1.5px solid ${c.border}`, background:'transparent', color:c.sub, fontSize:13, fontWeight:600, cursor:'pointer', fontFamily:'inherit', display:'flex', alignItems:'center', gap:6 }}>
            📊 Export CSV
          </button>
          <button onClick={exportPDF} disabled={exporting} style={{ padding:'11px 18px', borderRadius:12, border:'none', background:'linear-gradient(135deg,#0D9488,#1E40AF)', color:'#fff', fontSize:13, fontWeight:700, cursor:'pointer', fontFamily:'inherit', display:'flex', alignItems:'center', gap:6 }}>
            {exporting ? '⏳' : '📄'} Export PDF
          </button>
        </div>
      </div>

      {/* ── Status quick pills ── */}
      <div style={{ display:'flex', gap:10, flexWrap:'wrap', marginBottom:20 }}>
        {([['all','All',appointments.length,'#0D9488','#CCFBF1']] as any[]).concat(
          (Object.keys(STATUS_CFG) as AppointmentStatus[]).map(s => [s, STATUS_CFG[s].label, appointments.filter(a=>a.status===s).length, STATUS_CFG[s].color, STATUS_CFG[s].bg])
        ).map(([val, label, count, color, bg]) => (
          <button key={val} onClick={()=>{setStatusFilter(val);setPage(1);}} style={{
            padding:'8px 16px', borderRadius:100, border:`1.5px solid ${statusFilter===val?color:c.border}`,
            background:statusFilter===val?bg:'transparent', color:statusFilter===val?color:c.muted,
            fontSize:13, fontWeight:700, cursor:'pointer', fontFamily:'inherit', transition:'all .2s',
            display:'flex', alignItems:'center', gap:6,
          }}>
            {label} <span style={{ background:statusFilter===val?color:'transparent', color:statusFilter===val?'#fff':c.muted, borderRadius:100, padding:'1px 7px', fontSize:11 }}>{count}</span>
          </button>
        ))}
      </div>

      {/* ── Table ── */}
      <div style={{ background:c.surface, borderRadius:20, border:`1px solid ${c.border}`, overflow:'hidden' }}>
        {loading ? (
          <div style={{ padding:'60px', textAlign:'center', color:c.muted }}>
            <div style={{ width:40, height:40, border:'3px solid #0D9488', borderTopColor:'transparent', borderRadius:'50%', animation:'spin .8s linear infinite', margin:'0 auto 16px' }} />
            <p>Loading appointments...</p>
          </div>
        ) : paginated.length === 0 ? (
          <div style={{ padding:'60px', textAlign:'center', color:c.muted }}>
            <div style={{ fontSize:48, marginBottom:12 }}>📭</div>
            <p style={{ fontSize:16, fontWeight:600 }}>No appointments found</p>
          </div>
        ) : (
          <div style={{ overflowX:'auto' }}>
            <table style={{ width:'100%', borderCollapse:'collapse' }}>
              <thead>
                <tr style={{ borderBottom:`1px solid ${c.border}`, background:dark?'#1A2840':'#F8FBFF' }}>
                  {['Patient','Mobile','Date','Treatment','Status','Actions'].map(h=>(
                    <th key={h} style={{ fontSize:11, fontWeight:700, color:c.muted, textAlign:'left', padding:'14px 16px', textTransform:'uppercase', letterSpacing:'.5px', whiteSpace:'nowrap' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {paginated.map((a, i) => {
                  const sc = STATUS_CFG[a.status];
                  return (
                    <tr key={a.id} style={{ borderBottom:`1px solid ${c.border}`, transition:'background .15s', cursor:'pointer' }}
                      onMouseEnter={e=>(e.currentTarget.style.background=dark?'rgba(255,255,255,.03)':'rgba(13,148,136,.03)')}
                      onMouseLeave={e=>(e.currentTarget.style.background='transparent')}
                      onClick={()=>setSelected(a)}
                    >
                      <td style={{ padding:'14px 16px' }}>
                        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                          <div style={{ width:36, height:36, borderRadius:'50%', background:`${sc.color}22`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:14, flexShrink:0 }}>
                            {a.isEmergency ? '🚨' : '👤'}
                          </div>
                          <div>
                            <div style={{ fontSize:13, fontWeight:700, color:c.text }}>{a.name}</div>
                            {a.isEmergency && <span style={{ fontSize:10, fontWeight:700, color:'#DC2626' }}>EMERGENCY</span>}
                          </div>
                        </div>
                      </td>
                      <td style={{ padding:'14px 16px', fontSize:13, color:c.sub }}>{a.mobile}</td>
                      <td style={{ padding:'14px 16px', fontSize:13, color:c.sub, whiteSpace:'nowrap' }}>{a.date}</td>
                      <td style={{ padding:'14px 16px', fontSize:13, color:c.sub, maxWidth:160, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{a.treatment}</td>
                      <td style={{ padding:'14px 16px' }}>
                        <span style={{ background:sc.bg, color:sc.color, fontSize:11, fontWeight:700, padding:'4px 12px', borderRadius:100, whiteSpace:'nowrap' }}>{sc.label}</span>
                      </td>
                      <td style={{ padding:'14px 16px' }}>
                        <div style={{ display:'flex', gap:6 }} onClick={e=>e.stopPropagation()}>
                          <a href={`tel:${a.mobile}`} style={{ width:32, height:32, borderRadius:8, background:'#EFF6FF', border:'1px solid #BFDBFE', display:'flex', alignItems:'center', justifyContent:'center', fontSize:14, textDecoration:'none', transition:'all .2s' }} title="Call" onMouseEnter={e=>(e.currentTarget.style.background='#DBEAFE')} onMouseLeave={e=>(e.currentTarget.style.background='#EFF6FF')}>📞</a>
                          <a href={`https://wa.me/${a.mobile.replace(/[^0-9]/g,'')}`} target="_blank" rel="noopener noreferrer" style={{ width:32, height:32, borderRadius:8, background:'#F0FDF4', border:'1px solid #BBF7D0', display:'flex', alignItems:'center', justifyContent:'center', fontSize:14, textDecoration:'none', transition:'all .2s' }} title="WhatsApp" onMouseEnter={e=>(e.currentTarget.style.background='#DCFCE7')} onMouseLeave={e=>(e.currentTarget.style.background='#F0FDF4')}>💬</a>
                          <button onClick={()=>setSelected(a)} style={{ width:32, height:32, borderRadius:8, background:dark?'#1A2840':'#F8FAFC', border:`1px solid ${c.border}`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:14, cursor:'pointer', transition:'all .2s' }} title="View Details">👁</button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div style={{ padding:'16px 20px', borderTop:`1px solid ${c.border}`, display:'flex', justifyContent:'space-between', alignItems:'center' }}>
            <span style={{ fontSize:13, color:c.muted }}>Showing {(page-1)*PAGE_SIZE+1}–{Math.min(page*PAGE_SIZE, filtered.length)} of {filtered.length}</span>
            <div style={{ display:'flex', gap:6 }}>
              <button disabled={page===1} onClick={()=>setPage(p=>p-1)} style={{ padding:'8px 14px', borderRadius:10, border:`1px solid ${c.border}`, background:'transparent', color:c.sub, cursor:page===1?'not-allowed':'pointer', fontSize:13, opacity:page===1?.5:1 }}>← Prev</button>
              {Array.from({length:totalPages},(_,i)=>(
                <button key={i} onClick={()=>setPage(i+1)} style={{ padding:'8px 12px', borderRadius:10, border:`1px solid ${page===i+1?'#0D9488':c.border}`, background:page===i+1?'#0D9488':'transparent', color:page===i+1?'#fff':c.sub, cursor:'pointer', fontSize:13, fontWeight:page===i+1?700:400 }}>{i+1}</button>
              ))}
              <button disabled={page===totalPages} onClick={()=>setPage(p=>p+1)} style={{ padding:'8px 14px', borderRadius:10, border:`1px solid ${c.border}`, background:'transparent', color:c.sub, cursor:page===totalPages?'not-allowed':'pointer', fontSize:13, opacity:page===totalPages?.5:1 }}>Next →</button>
            </div>
          </div>
        )}
      </div>

      {/* ── Modal ── */}
      {selected && (
        <AppointmentModal appt={selected} dark={dark} onClose={()=>setSelected(null)} onUpdateStatus={updateStatus} onDelete={deleteAppointment} />
      )}
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </AdminLayout>
  );
}
