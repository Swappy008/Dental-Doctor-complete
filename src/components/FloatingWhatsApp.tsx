'use client';
import { useState } from 'react';

export default function FloatingButtons() {
  const [waOpen, setWaOpen] = useState(false);
  const [callOpen, setCallOpen] = useState(false);
  const wa = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER||'919876543210';
  const phone = process.env.NEXT_PUBLIC_CLINIC_PHONE||'+919876543210';

  return (
    <div style={{ position:'fixed', bottom:28, right:28, zIndex:1000, display:'flex', flexDirection:'column', gap:14, alignItems:'flex-end' }}>

      {/* WhatsApp chat popup */}
      {waOpen && (
        <div style={{
          background:'#fff', borderRadius:20, boxShadow:'0 8px 40px rgba(0,0,0,.2)',
          width:300, overflow:'hidden', animation:'fadeInUp .3s ease',
          border:'1px solid rgba(37,211,102,.2)',
        }}>
          <div style={{ background:'linear-gradient(135deg,#128C7E,#25D366)', padding:'16px 18px', display:'flex', alignItems:'center', gap:10 }}>
            <div style={{ width:40, height:40, borderRadius:'50%', background:'rgba(255,255,255,.2)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:20 }}>🦷</div>
            <div>
              <div style={{ color:'#fff', fontWeight:700, fontSize:14 }}>Shree Dental Care</div>
              <div style={{ color:'rgba(255,255,255,.8)', fontSize:11 }}>🟢 Online · Typically replies in minutes</div>
            </div>
            <button onClick={()=>setWaOpen(false)} style={{ marginLeft:'auto', background:'none', border:'none', color:'#fff', fontSize:20, cursor:'pointer', lineHeight:1 }}>×</button>
          </div>
          <div style={{ padding:'18px', background:'#ECE5DD' }}>
            <div style={{ background:'#fff', borderRadius:12, padding:'12px 14px', fontSize:13, color:'#0F172A', boxShadow:'0 1px 4px rgba(0,0,0,.1)', maxWidth:'85%', lineHeight:1.6 }}>
              👋 Hello! Welcome to Shree Dental Care.<br/>How can we help you today?
              <div style={{ fontSize:10, color:'#94A3B8', marginTop:6 }}>🕐 Just now</div>
            </div>
          </div>
          <div style={{ padding:'12px 14px', borderTop:'1px solid #f0f0f0' }}>
            {['Book an appointment','Know about services','Get directions'].map((msg,i)=>(
              <a key={i} href={`https://wa.me/${wa}?text=${encodeURIComponent(msg)}`} target="_blank" rel="noopener noreferrer"
                style={{ display:'block', background:'#f0fdf4', border:'1px solid #bbf7d0', borderRadius:10, padding:'9px 12px', marginBottom:8, fontSize:13, color:'#16A34A', fontWeight:600, textDecoration:'none', transition:'background .2s' }}
                onMouseEnter={(e:any)=>e.currentTarget.style.background='#dcfce7'}
                onMouseLeave={(e:any)=>e.currentTarget.style.background='#f0fdf4'}
              >💬 {msg}</a>
            ))}
          </div>
        </div>
      )}

      {/* Emergency call popup */}
      {callOpen && (
        <div style={{
          background:'#fff', borderRadius:20, boxShadow:'0 8px 40px rgba(0,0,0,.2)',
          width:280, overflow:'hidden', animation:'fadeInUp .3s ease',
          border:'1px solid rgba(239,68,68,.2)',
        }}>
          <div style={{ background:'linear-gradient(135deg,#DC2626,#EF4444)', padding:'16px 18px', display:'flex', alignItems:'center', gap:10 }}>
            <div style={{ width:40, height:40, borderRadius:'50%', background:'rgba(255,255,255,.2)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:20 }}>🚨</div>
            <div>
              <div style={{ color:'#fff', fontWeight:700, fontSize:14 }}>Emergency Line</div>
              <div style={{ color:'rgba(255,255,255,.8)', fontSize:11 }}>🔴 Available 24 / 7</div>
            </div>
            <button onClick={()=>setCallOpen(false)} style={{ marginLeft:'auto', background:'none', border:'none', color:'#fff', fontSize:20, cursor:'pointer', lineHeight:1 }}>×</button>
          </div>
          <div style={{ padding:18 }}>
            <p style={{ fontSize:13, color:'#475569', lineHeight:1.6, marginBottom:16 }}>
              Dental emergency? Severe toothache or broken tooth? Call us immediately.
            </p>
            <a href={`tel:${phone}`} style={{
              display:'flex', alignItems:'center', justifyContent:'center', gap:8,
              background:'linear-gradient(135deg,#DC2626,#EF4444)', color:'#fff',
              borderRadius:14, padding:'14px', fontSize:15, fontWeight:800,
              textDecoration:'none', boxShadow:'0 4px 16px rgba(239,68,68,.4)',
              transition:'all .2s',
            }}
              onMouseEnter={(e:any)=>{e.currentTarget.style.transform='scale(1.02)';e.currentTarget.style.boxShadow='0 8px 24px rgba(239,68,68,.55)';}}
              onMouseLeave={(e:any)=>{e.currentTarget.style.transform='scale(1)';e.currentTarget.style.boxShadow='0 4px 16px rgba(239,68,68,.4)';}}
            >
              📞 {phone}
            </a>
            <p style={{ fontSize:11, color:'#94A3B8', textAlign:'center', marginTop:10 }}>Tap to call directly</p>
          </div>
        </div>
      )}

      {/* WhatsApp FAB */}
      <div style={{ display:'flex', alignItems:'center', gap:12 }}>
        {!waOpen && <span style={{ background:'rgba(0,0,0,.7)', color:'#fff', fontSize:12, fontWeight:600, padding:'6px 12px', borderRadius:100, whiteSpace:'nowrap' }}>Chat with us</span>}
        <button onClick={()=>{setWaOpen(!waOpen);setCallOpen(false);}} style={{
          width:58, height:58, background:'linear-gradient(135deg,#16A34A,#25D366)',
          border:'none', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center',
          fontSize:26, cursor:'pointer', boxShadow:'0 6px 24px rgba(37,211,102,.5)',
          transition:'all .25s', transform:waOpen?'rotate(10deg)':'rotate(0)',
        }}
          onMouseEnter={e=>{e.currentTarget.style.transform='scale(1.12)';}}
          onMouseLeave={e=>{e.currentTarget.style.transform=waOpen?'rotate(10deg)':'rotate(0)';}}
          title="WhatsApp Chat"
        >💬</button>
      </div>

      {/* Emergency Call FAB */}
      <div style={{ display:'flex', alignItems:'center', gap:12 }}>
        {!callOpen && <span style={{ background:'rgba(0,0,0,.7)', color:'#fff', fontSize:12, fontWeight:600, padding:'6px 12px', borderRadius:100, whiteSpace:'nowrap' }}>Emergency call</span>}
        <button onClick={()=>{setCallOpen(!callOpen);setWaOpen(false);}} style={{
          width:58, height:58, background:'linear-gradient(135deg,#DC2626,#EF4444)',
          border:'none', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center',
          fontSize:24, cursor:'pointer', boxShadow:'0 6px 24px rgba(239,68,68,.5)',
          transition:'all .25s', animation:'pulse-ring 2s infinite',
        }}
          onMouseEnter={e=>{e.currentTarget.style.transform='scale(1.12)';}}
          onMouseLeave={e=>{e.currentTarget.style.transform='scale(1)';}}
          title="Emergency Call"
        >🚨</button>
      </div>

      <style>{`
        @keyframes fadeInUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
        @keyframes pulse-ring{0%,100%{box-shadow:0 6px 24px rgba(239,68,68,.5)}50%{box-shadow:0 6px 32px rgba(239,68,68,.75),0 0 0 8px rgba(239,68,68,.15)}}
      `}</style>
    </div>
  );
}
