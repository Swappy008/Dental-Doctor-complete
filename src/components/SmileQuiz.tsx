'use client';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../lib/ThemeContext';
import '../lib/i18n';

const quizMap=['good','ok','bad','bad'] as const;

export default function SmileQuiz() {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const isDark = theme==='dark';
  const [selected, setSelected] = useState<number|null>(null);
  const options: string[] = t('quiz.options',{returnObjects:true}) as string[];
  const results: Record<string,string> = t('quiz.results',{returnObjects:true}) as Record<string,string>;
  const reset = () => setSelected(null);

  const resultColors = { good:'#0D9488', ok:'#D97706', bad:'#EF4444' };

  return (
    <section id="quiz" style={{ padding:'88px 32px', background: isDark ? 'var(--bg)' : '#0F172A', position:'relative', overflow:'hidden' }}>
      <div style={{ position:'absolute', width:500, height:500, borderRadius:'50%', background:'rgba(13,148,136,.06)', top:-200, left:-100, filter:'blur(60px)' }} />
      <div style={{ maxWidth:1160, margin:'0 auto', position:'relative', zIndex:1 }}>
        <div style={{ textAlign:'center', marginBottom:48 }}>
          <div style={{ display:'inline-flex', alignItems:'center', gap:6, background:'rgba(13,148,136,.2)', color:'#5EEAD4', fontSize:12, fontWeight:700, letterSpacing:'1.2px', textTransform:'uppercase', padding:'6px 14px', borderRadius:100, marginBottom:16 }}>
            🧠 {t('quiz.tag')}
          </div>
          <h2 style={{ fontFamily:"'DM Serif Display',serif", fontSize:'clamp(28px,4vw,42px)', color:'#fff' }}>{t('quiz.title')}</h2>
        </div>
        <div style={{ maxWidth:660, margin:'0 auto' }}>
          <div style={{ background:'rgba(255,255,255,.05)', border:'1px solid rgba(255,255,255,.1)', borderRadius:28, padding:40 }}>
            <p style={{ fontSize:18, fontWeight:700, color:'#fff', marginBottom:28, textAlign:'center', lineHeight:1.4 }}>{t('quiz.question')}</p>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, marginBottom:24 }} className="quiz-opts">
              {options.map((opt,i)=>(
                <button key={i} onClick={()=>selected===null&&setSelected(i)} style={{
                  background:selected===i?'rgba(13,148,136,.3)':'rgba(255,255,255,.06)',
                  border:`2px solid ${selected===i?'#0D9488':'rgba(255,255,255,.12)'}`,
                  color:selected===i?'#fff':'#CBD5E1', borderRadius:14, padding:'15px',
                  cursor:selected===null?'pointer':'default', fontSize:14, fontWeight:600,
                  fontFamily:'inherit', transition:'all .2s',
                  opacity:selected!==null&&selected!==i?.45:1,
                  transform:selected===i?'scale(1.03)':'scale(1)',
                }}>{opt}</button>
              ))}
            </div>
            {selected!==null && (
              <>
                <div style={{ background:`rgba(${quizMap[selected]==='good'?'13,148,136':quizMap[selected]==='ok'?'217,119,6':'239,68,68'},.15)`, border:`1px solid rgba(${quizMap[selected]==='good'?'13,148,136':quizMap[selected]==='ok'?'217,119,6':'239,68,68'},.3)`, borderRadius:16, padding:20, marginBottom:20 }}>
                  <p style={{ color:quizMap[selected]==='good'?'#5EEAD4':quizMap[selected]==='ok'?'#FCD34D':'#FCA5A5', fontSize:14, lineHeight:1.75, textAlign:'center' }}>
                    {results[quizMap[selected]]}
                  </p>
                </div>
                <div style={{ display:'flex', gap:12, justifyContent:'center', flexWrap:'wrap' }}>
                  <button onClick={()=>document.getElementById('appt')?.scrollIntoView({behavior:'smooth'})} style={{ background:'linear-gradient(135deg,#0D9488,#1E40AF)', color:'#fff', border:'none', borderRadius:12, padding:'14px 28px', fontSize:15, fontWeight:700, cursor:'pointer', fontFamily:'inherit', boxShadow:'0 4px 16px rgba(13,148,136,.4)', transition:'all .2s' }}
                    onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-2px)';}}
                    onMouseLeave={e=>{e.currentTarget.style.transform='translateY(0)';}}
                  >📅 {t('quiz.book_checkup')}</button>
                  <button onClick={reset} style={{ background:'rgba(255,255,255,.08)', color:'#CBD5E1', border:'1.5px solid rgba(255,255,255,.15)', borderRadius:12, padding:'14px 24px', fontSize:15, fontWeight:600, cursor:'pointer', fontFamily:'inherit', transition:'all .2s' }}
                    onMouseEnter={e=>{e.currentTarget.style.background='rgba(255,255,255,.14)';}}
                    onMouseLeave={e=>{e.currentTarget.style.background='rgba(255,255,255,.08)';}}
                  >{t('quiz.try_again')}</button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
