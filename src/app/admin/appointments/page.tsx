'use client';

import { useState, useEffect, useMemo } from 'react';
import AdminLayout from '../../../components/admin/AdminLayout';
import AppointmentModal from '../../../components/admin/AppointmentModal';
import { useAppointments } from '../../../hooks/useAppointments';
import { Appointment, AppointmentStatus } from '../../../types/admin';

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

const PAGE_SIZE = 8;

function getDark() {
  return (
    typeof window !== 'undefined' &&
    localStorage.getItem('admin-theme') === 'dark'
  );
}

export default function AppointmentsPage() {
  const {
    appointments,
    loading,
    deleteAppointment,
  } = useAppointments();

  const [dark, setDark] = useState(false);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] =
    useState<AppointmentStatus | 'all'>('all');

  const [dateFilter, setDateFilter] = useState('');
  const [selected, setSelected] =
    useState<Appointment | null>(null);

  const [page, setPage] = useState(1);
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    setDark(getDark());

    const interval = setInterval(() => {
      setDark(getDark());
    }, 500);

    return () => clearInterval(interval);
  }, []);

  const filtered = useMemo(() => {
    return appointments.filter((a) => {
      const q = search.toLowerCase();

      const matchSearch =
        !q ||
        a.name.toLowerCase().includes(q) ||
        a.mobile.includes(q) ||
        a.treatment.toLowerCase().includes(q);

      const matchStatus =
        statusFilter === 'all' ||
        a.status === statusFilter;

      const matchDate =
        !dateFilter || a.date === dateFilter;

      return (
        matchSearch &&
        matchStatus &&
        matchDate
      );
    });
  }, [
    appointments,
    search,
    statusFilter,
    dateFilter,
  ]);

  const paginated = filtered.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  const totalPages = Math.ceil(
    filtered.length / PAGE_SIZE
  );

  const exportCSV = () => {
    const headers = [
      'Name',
      'Mobile',
      'Date',
      'Treatment',
      'Status',
      'Message',
      'Doctor Notes',
      'Created',
    ];

    const rows = filtered.map((a) =>
      [
        a.name,
        a.mobile,
        a.date,
        a.treatment,
        a.status,
        a.message,
        a.doctorNotes,
        a.createdAt,
      ]
        .map((v) => `"${v}"`)
        .join(',')
    );

    const csv = [
      headers.join(','),
      ...rows,
    ].join('\n');

    const blob = new Blob([csv], {
      type: 'text/csv',
    });

    const url =
      URL.createObjectURL(blob);

    const link =
      document.createElement('a');

    link.href = url;

    link.download = `appointments-${
      new Date()
        .toISOString()
        .split('T')[0]
    }.csv`;

    link.click();

    URL.revokeObjectURL(url);
  };

  const exportPDF = async () => {
    setExporting(true);

    try {
      const { default: jsPDF } =
        await import('jspdf');

      const { default: autoTable } =
        await import('jspdf-autotable');

      const doc = new jsPDF();

      doc.setFontSize(18);

      doc.text(
        'Shree Dental Care - Appointments',
        14,
        20
      );

      doc.setFontSize(11);

      doc.text(
        `Generated: ${new Date().toLocaleDateString(
          'en-IN'
        )}`,
        14,
        30
      );

      autoTable(doc, {
        startY: 38,

        head: [
          [
            'Patient',
            'Mobile',
            'Date',
            'Treatment',
            'Status',
          ],
        ],

        body: filtered.map((a) => [
          a.name,
          a.mobile,
          a.date,
          a.treatment,
          a.status,
        ]),

        styles: {
          fontSize: 10,
        },

        headStyles: {
          fillColor: [13, 148, 136],
        },
      });

      doc.save(
        `appointments-${
          new Date()
            .toISOString()
            .split('T')[0]
        }.pdf`
      );
    } catch (e) {
      alert(
        'PDF export requires: npm install jspdf jspdf-autotable'
      );
    }

    setExporting(false);
  };

  const c = {
    bg: dark ? '#0B1120' : '#F0F7FF',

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

    inp: dark
      ? '#1A2840'
      : '#F8FBFF',
  };

  return (
    <AdminLayout title="Appointments">
      {/* TOOLBAR */}
      <div
        style={{
          background: c.surface,
          borderRadius: 20,
          padding: '20px 24px',
          border: `1px solid ${c.border}`,
          marginBottom: 20,
          display: 'flex',
          flexWrap: 'wrap',
          gap: 12,
          alignItems: 'center',
        }}
      >
        {/* SEARCH */}
        <div
          style={{
            position: 'relative',
            flex: '1 1 200px',
            minWidth: 180,
          }}
        >
          <span
            style={{
              position: 'absolute',
              left: 12,
              top: '50%',
              transform:
                'translateY(-50%)',
              fontSize: 16,
              color: c.muted,
            }}
          >
            🔍
          </span>

          <input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search patient, mobile, treatment..."
            style={{
              width: '100%',
              padding:
                '11px 14px 11px 40px',
              borderRadius: 12,
              border: `1.5px solid ${c.border}`,
              background: c.inp,
              color: c.text,
              fontSize: 13,
              outline: 'none',
            }}
          />
        </div>

        {/* STATUS FILTER */}
        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(
              e.target.value as any
            );

            setPage(1);
          }}
          style={{
            padding: '11px 14px',
            borderRadius: 12,
            border: `1.5px solid ${c.border}`,
            background: c.inp,
            color: c.text,
            fontSize: 13,
            outline: 'none',
            cursor: 'pointer',
          }}
        >
          <option value="all">
            All Statuses
          </option>

          {(
            Object.keys(
              STATUS_CFG
            ) as AppointmentStatus[]
          ).map((s) => (
            <option
              key={s}
              value={s}
            >
              {STATUS_CFG[s].label}
            </option>
          ))}
        </select>

        {/* DATE FILTER */}
        <input
          type="date"
          value={dateFilter}
          onChange={(e) => {
            setDateFilter(
              e.target.value
            );

            setPage(1);
          }}
          style={{
            padding: '11px 14px',
            borderRadius: 12,
            border: `1.5px solid ${c.border}`,
            background: c.inp,
            color: c.text,
            fontSize: 13,
            outline: 'none',
          }}
        />

        {/* CLEAR DATE */}
        {dateFilter && (
          <button
            onClick={() => {
              setDateFilter('');
              setPage(1);
            }}
            style={{
              padding: '11px 14px',
              borderRadius: 12,
              border: `1px solid ${c.border}`,
              background:
                'transparent',
              color: c.muted,
              cursor: 'pointer',
            }}
          >
            ✕ Clear
          </button>
        )}

        {/* EXPORTS */}
        <div
          style={{
            marginLeft: 'auto',
            display: 'flex',
            gap: 10,
          }}
        >
          <button
            onClick={exportCSV}
            style={{
              padding: '11px 18px',
              borderRadius: 12,
              border: `1px solid ${c.border}`,
              background:
                'transparent',
              color: c.sub,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            📊 Export CSV
          </button>

          <button
            onClick={exportPDF}
            disabled={exporting}
            style={{
              padding: '11px 18px',
              borderRadius: 12,
              border: 'none',
              background:
                'linear-gradient(135deg,#0D9488,#1E40AF)',
              color: '#fff',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {exporting
              ? '⏳ Exporting...'
              : '📄 Export PDF'}
          </button>
        </div>
      </div>

      {/* TABLE */}
      <div
        style={{
          background: c.surface,
          borderRadius: 20,
          border: `1px solid ${c.border}`,
          overflow: 'hidden',
        }}
      >
        {loading ? (
          <div
            style={{
              padding: 60,
              textAlign: 'center',
              color: c.muted,
            }}
          >
            Loading appointments...
          </div>
        ) : paginated.length === 0 ? (
          <div
            style={{
              padding: 60,
              textAlign: 'center',
              color: c.muted,
            }}
          >
            No appointments found
          </div>
        ) : (
          <div
            style={{
              overflowX: 'auto',
            }}
          >
            <table
              style={{
                width: '100%',
                borderCollapse:
                  'collapse',
              }}
            >
              <thead>
                <tr
                  style={{
                    background: dark
                      ? '#1A2840'
                      : '#F8FBFF',

                    borderBottom: `1px solid ${c.border}`,
                  }}
                >
                  {[
                    'Patient',
                    'Mobile',
                    'Date',
                    'Treatment',
                    'Status',
                    'Actions',
                  ].map((h) => (
                    <th
                      key={h}
                      style={{
                        padding:
                          '14px 16px',
                        textAlign:
                          'left',
                        fontSize: 11,
                        color:
                          c.muted,
                      }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {paginated.map(
                  (a) => {
                    const sc =
                      STATUS_CFG[
                        a.status
                      ];

                    return (
                      <tr
                        key={a.id}
                        style={{
                          borderBottom: `1px solid ${c.border}`,
                          transition:
                            'all .2s',
                        }}
                        onMouseEnter={(
                          e
                        ) => {
                          e.currentTarget.style.background =
                            dark
                              ? 'rgba(255,255,255,.03)'
                              : 'rgba(13,148,136,.03)';
                        }}
                        onMouseLeave={(
                          e
                        ) => {
                          e.currentTarget.style.background =
                            'transparent';
                        }}
                      >
                        {/* PATIENT */}
                        <td
                          style={{
                            padding:
                              '14px 16px',
                          }}
                        >
                          <div
                            style={{
                              display:
                                'flex',
                              alignItems:
                                'center',
                              gap: 10,
                            }}
                          >
                            <div
                              style={{
                                width: 36,
                                height: 36,
                                borderRadius:
                                  '50%',
                                background: `${sc.color}22`,
                                display:
                                  'flex',
                                alignItems:
                                  'center',
                                justifyContent:
                                  'center',
                              }}
                            >
                              {a.isEmergency
                                ? '🚨'
                                : '👤'}
                            </div>

                            <div>
                              <div
                                style={{
                                  fontSize: 13,
                                  fontWeight: 700,
                                  color:
                                    c.text,
                                }}
                              >
                                {a.name}
                              </div>

                              {a.isEmergency && (
                                <span
                                  style={{
                                    fontSize: 10,
                                    color:
                                      '#DC2626',
                                    fontWeight: 700,
                                  }}
                                >
                                  EMERGENCY
                                </span>
                              )}
                            </div>
                          </div>
                        </td>

                        {/* MOBILE */}
                        <td
                          style={{
                            padding:
                              '14px 16px',
                            fontSize: 13,
                            color: c.sub,
                          }}
                        >
                          {a.mobile}
                        </td>

                        {/* DATE */}
                        <td
                          style={{
                            padding:
                              '14px 16px',
                            fontSize: 13,
                            color: c.sub,
                          }}
                        >
                          {a.date}
                        </td>

                        {/* TREATMENT */}
                        <td
                          style={{
                            padding:
                              '14px 16px',
                            fontSize: 13,
                            color: c.sub,
                          }}
                        >
                          {a.treatment}
                        </td>

                        {/* STATUS */}
                        <td
                          style={{
                            padding:
                              '14px 16px',
                          }}
                        >
                          <span
                            style={{
                              background:
                                sc.bg,
                              color:
                                sc.color,
                              padding:
                                '5px 12px',
                              borderRadius:
                                100,
                              fontSize: 11,
                              fontWeight: 700,
                            }}
                          >
                            {sc.label}
                          </span>
                        </td>

                        {/* ACTIONS */}
                        <td
                          style={{
                            padding:
                              '14px 16px',
                          }}
                        >
                          <button
                            onClick={() =>
                              setSelected(
                                a
                              )
                            }
                            style={{
                              padding:
                                '8px 16px',
                              borderRadius: 10,
                              border:
                                'none',
                              background:
                                dark
                                  ? 'linear-gradient(135deg,#0F766E,#1D4ED8)'
                                  : 'linear-gradient(135deg,#0D9488,#2563EB)',
                              color:
                                '#fff',
                              fontWeight: 700,
                              cursor:
                                'pointer',
                              transition:
                                'all .2s',
                            }}
                          >
                            ✏️ Edit
                          </button>
                        </td>
                      </tr>
                    );
                  }
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* PAGINATION */}
        {totalPages > 1 && (
          <div
            style={{
              padding:
                '16px 20px',
              borderTop: `1px solid ${c.border}`,
              display: 'flex',
              justifyContent:
                'space-between',
              alignItems: 'center',
            }}
          >
            <span
              style={{
                fontSize: 13,
                color: c.muted,
              }}
            >
              Showing{' '}
              {(page - 1) *
                PAGE_SIZE +
                1}
              –
              {Math.min(
                page *
                  PAGE_SIZE,
                filtered.length
              )}{' '}
              of{' '}
              {filtered.length}
            </span>

            <div
              style={{
                display: 'flex',
                gap: 8,
              }}
            >
              <button
                disabled={
                  page === 1
                }
                onClick={() =>
                  setPage(
                    (p) => p - 1
                  )
                }
                style={{
                  padding:
                    '8px 14px',
                  borderRadius: 10,
                  border: `1px solid ${c.border}`,
                  background:
                    'transparent',
                  color: c.sub,
                  cursor:
                    'pointer',
                }}
              >
                ← Prev
              </button>

              <button
                disabled={
                  page ===
                  totalPages
                }
                onClick={() =>
                  setPage(
                    (p) => p + 1
                  )
                }
                style={{
                  padding:
                    '8px 14px',
                  borderRadius: 10,
                  border: `1px solid ${c.border}`,
                  background:
                    'transparent',
                  color: c.sub,
                  cursor:
                    'pointer',
                }}
              >
                Next →
              </button>
            </div>
          </div>
        )}
      </div>

      {/* MODAL */}
      {selected && (
        <AppointmentModal
          appt={selected}
          dark={dark}
          onClose={() => setSelected(null)}
          onDelete={deleteAppointment} onUpdateStatus={function (id: string, status: AppointmentStatus, notes?: string | undefined): Promise<void> {
            throw new Error('Function not implemented.');
          } }        />
      )}

      <style>{`
        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </AdminLayout>
  );
}