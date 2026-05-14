'use client';
interface Props {
  icon: string; label: string; value: number | string;
  sub?: string; color?: string; dark?: boolean;
  trend?: { value: number; positive: boolean };
}
export default function StatsCard({ icon, label, value, sub, color = '#0D9488', dark = false, trend }: Props) {
  const bg = dark ? '#152032' : '#FFFFFF';
  const border = dark ? '#2D3F55' : '#E2EDF7';
  const textMain = dark ? '#F1F5F9' : '#0F172A';
  const textSub = dark ? '#64748B' : '#94A3B8';

  return (
    <div style={{
      background: bg, borderRadius: 20, padding: '24px 24px 20px',
      border: `1px solid ${border}`,
      boxShadow: dark ? 'none' : '0 2px 20px rgba(13,148,136,.06)',
      transition: 'transform .2s, box-shadow .2s', cursor: 'default',
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = `0 12px 32px ${color}22`; }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = dark ? 'none' : '0 2px 20px rgba(13,148,136,.06)'; }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16 }}>
        <div style={{ width: 48, height: 48, borderRadius: 14, background: `${color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>
          {icon}
        </div>
        {trend && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, background: trend.positive ? '#D1FAE5' : '#FEE2E2', borderRadius: 8, padding: '4px 10px' }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: trend.positive ? '#065F46' : '#991B1B' }}>
              {trend.positive ? '↑' : '↓'} {Math.abs(trend.value)}%
            </span>
          </div>
        )}
      </div>
      <div style={{ fontSize: 32, fontWeight: 800, color: textMain, letterSpacing: '-1px', marginBottom: 4 }}>{value}</div>
      <div style={{ fontSize: 14, fontWeight: 600, color: textSub, marginBottom: 2 }}>{label}</div>
      {sub && <div style={{ fontSize: 12, color: textSub, opacity: .7 }}>{sub}</div>}
      {/* Accent bar */}
      <div style={{ height: 3, background: `linear-gradient(90deg,${color},${color}44)`, borderRadius: 100, marginTop: 16 }} />
    </div>
  );
}
