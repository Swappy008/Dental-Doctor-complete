'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

import AdminLayout from '../../../components/admin/AdminLayout';
import StatsCard from '../../../components/admin/StatsCard';

import { useAppointments } from '../../../hooks/useAppointments';
import {
  AppointmentStatus,
} from '../../../types/admin';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from 'recharts';

const STATUS_CFG: Record<
  AppointmentStatus,
  { label: string; color: string; bg: string }
> = {
  pending: {
    label: 'Pending',
    color: '#D97706',
    bg: '#FEF3C7',
  },

  confirmed: {
    label: 'Confirmed',
    color: '#1D4ED8',
    bg: '#DBEAFE',
  },

  completed: {
    label: 'Completed',
    color: '#065F46',
    bg: '#D1FAE5',
  },

  cancelled: {
    label: 'Cancelled',
    color: '#991B1B',
    bg: '#FEE2E2',
  },
};

function getDarkPref() {
  if (typeof window === 'undefined')
    return false;

  return (
    localStorage.getItem(
      'admin-theme'
    ) === 'dark'
  );
}

export default function DashboardPage() {
  const {
    appointments,
    loading,
  } = useAppointments();

  const [dark, setDark] =
    useState(false);

  const router = useRouter();

  /* DARK MODE */
  useEffect(() => {
    setDark(getDarkPref());

    const interval = setInterval(() => {
      setDark(getDarkPref());
    }, 500);

    return () =>
      clearInterval(interval);
  }, []);

  /* TODAY */
  const today = new Date()
    .toISOString()
    .split('T')[0];

  /* STATS */
  const stats = {
    total: appointments.length,

    pending:
      appointments.filter(
        (a) => a.status === 'pending'
      ).length,

    confirmed:
      appointments.filter(
        (a) =>
          a.status === 'confirmed'
      ).length,

    completed:
      appointments.filter(
        (a) =>
          a.status === 'completed'
      ).length,

    cancelled:
      appointments.filter(
        (a) =>
          a.status === 'cancelled'
      ).length,

    todayCount:
      appointments.filter(
        (a) => a.date === today
      ).length,
  };

  const todayAppts =
    appointments
      .filter((a) => a.date === today)
      .slice(0, 5);

  const recentAll =
    appointments.slice(0, 6);

  /* WEEK DATA */
  const weekData = Array.from(
    { length: 7 },
    (_, i) => {
      const d = new Date();

      d.setDate(
        d.getDate() - (6 - i)
      );

      const ds = d
        .toISOString()
        .split('T')[0];

      const dayAppts =
        appointments.filter(
          (a) => a.date === ds
        );

      return {
        label:
          d.toLocaleDateString(
            'en',
            {
              weekday: 'short',
            }
          ),

        appointments:
          dayAppts.length,

        completed:
          dayAppts.filter(
            (a) =>
              a.status ===
              'completed'
          ).length,
      };
    }
  );

  /* MONTH DATA */
  const monthData = Array.from(
    { length: 6 },
    (_, i) => {
      const d = new Date();

      d.setMonth(
        d.getMonth() - (5 - i)
      );

      const m = d.getMonth();

      const y = d.getFullYear();

      const count =
        appointments.filter((a) => {
          const ad = new Date(
            a.date
          );

          return (
            ad.getMonth() === m &&
            ad.getFullYear() === y
          );
        }).length;

      return {
        label:
          d.toLocaleDateString(
            'en',
            { month: 'short' }
          ),

        appointments: count,

        completed:
          Math.floor(count * 0.7),
      };
    }
  );

  /* COLORS */
  const c = {
    bg: dark
      ? '#0B1120'
      : '#F0F7FF',

    surface: dark
      ? '#152032'
      : '#FFFFFF',

    border: dark
      ? '#2D3F55'
      : '#E2EDF7',

    text: dark
      ? '#F1F5F9'
      : '#0F172A',

    sub: dark
      ? '#94A3B8'
      : '#475569',

    muted: dark
      ? '#64748B'
      : '#94A3B8',

    grid: dark
      ? '#1A2840'
      : '#F1F5F9',
  };

  return (
    <AdminLayout title="Dashboard">
      {/* STATS */}
      <div
        style={{
          display: 'grid',

          gridTemplateColumns:
            'repeat(auto-fit,minmax(180px,1fr))',

          gap: 18,

          marginBottom: 28,
        }}
      >
        <StatsCard
          icon="📊"
          label="Total Appointments"
          value={stats.total}
          sub="All time"
          color="#0D9488"
          dark={dark}
          trend={{
            value: 12,
            positive: true,
          }}
        />

        <StatsCard
          icon="⏳"
          label="Pending"
          value={stats.pending}
          sub="Awaiting confirmation"
          color="#D97706"
          dark={dark}
        />

        <StatsCard
          icon="✅"
          label="Confirmed"
          value={stats.confirmed}
          sub="Scheduled"
          color="#1D4ED8"
          dark={dark}
        />

        <StatsCard
          icon="🏆"
          label="Completed"
          value={stats.completed}
          sub="Treatments done"
          color="#16A34A"
          dark={dark}
        />

        <StatsCard
          icon="📅"
          label="Today"
          value={stats.todayCount}
          sub="Appointments today"
          color="#7C3AED"
          dark={dark}
        />

        <StatsCard
          icon="❌"
          label="Cancelled"
          value={stats.cancelled}
          sub="This month"
          color="#EF4444"
          dark={dark}
        />
      </div>

      {/* CHARTS */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns:
            '1.2fr 1fr',
          gap: 20,
          marginBottom: 28,
        }}
      >
        {/* WEEKLY */}
        <div
          style={{
            background: c.surface,
            borderRadius: 20,
            padding: 24,
            border: `1px solid ${c.border}`,
          }}
        >
          <div
            style={{
              marginBottom: 20,
            }}
          >
            <h3
              style={{
                fontSize: 16,
                fontWeight: 800,
                color: c.text,
              }}
            >
              Weekly Appointments
            </h3>

            <p
              style={{
                fontSize: 12,
                color: c.muted,
              }}
            >
              Last 7 days overview
            </p>
          </div>

          <ResponsiveContainer
            width="100%"
            height={220}
          >
            <BarChart data={weekData}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke={c.grid}
                vertical={false}
              />

              <XAxis
                dataKey="label"
                axisLine={false}
                tickLine={false}
                tick={{
                  fill: c.muted,
                  fontSize: 12,
                }}
              />

              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{
                  fill: c.muted,
                  fontSize: 11,
                }}
                allowDecimals={false}
              />

              <Tooltip
                contentStyle={{
                  background:
                    c.surface,
                  border: `1px solid ${c.border}`,
                  borderRadius: 10,
                  color: c.text,
                }}
              />

              <Bar
                dataKey="appointments"
                fill="#0D9488"
                radius={[6, 6, 0, 0]}
              />

              <Bar
                dataKey="completed"
                fill="#1E40AF"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* AREA CHART */}
        <div
          style={{
            background: c.surface,
            borderRadius: 20,
            padding: 24,
            border: `1px solid ${c.border}`,
          }}
        >
          <div
            style={{
              marginBottom: 20,
            }}
          >
            <h3
              style={{
                fontSize: 16,
                fontWeight: 800,
                color: c.text,
              }}
            >
              Patient Growth
            </h3>

            <p
              style={{
                fontSize: 12,
                color: c.muted,
              }}
            >
              Monthly trend
            </p>
          </div>

          <ResponsiveContainer
            width="100%"
            height={220}
          >
            <AreaChart data={monthData}>
              <defs>
                <linearGradient
                  id="grad"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="5%"
                    stopColor="#0D9488"
                    stopOpacity={0.3}
                  />

                  <stop
                    offset="95%"
                    stopColor="#0D9488"
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>

              <CartesianGrid
                strokeDasharray="3 3"
                stroke={c.grid}
                vertical={false}
              />

              <XAxis
                dataKey="label"
                axisLine={false}
                tickLine={false}
                tick={{
                  fill: c.muted,
                  fontSize: 12,
                }}
              />

              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{
                  fill: c.muted,
                  fontSize: 11,
                }}
                allowDecimals={false}
              />

              <Tooltip
                contentStyle={{
                  background:
                    c.surface,
                  border: `1px solid ${c.border}`,
                  borderRadius: 10,
                  color: c.text,
                }}
              />

              <Area
                type="monotone"
                dataKey="appointments"
                stroke="#0D9488"
                strokeWidth={2.5}
                fill="url(#grad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </AdminLayout>
  );
}