'use client';

import { useState, useEffect, useMemo } from 'react';
import AdminLayout from '../../../components/admin/AdminLayout';
import { useAppointments } from '../../../hooks/useAppointments';
import { AppointmentStatus } from '../../../types/admin';

function getDark() {
  if (typeof window === 'undefined') return false;

  return (
    localStorage.getItem('admin-theme') === 'dark' ||
    document.documentElement.classList.contains('dark') ||
    document.body.classList.contains('dark')
  );
}

const STATUS_COLORS: Record<
  AppointmentStatus,
  { bg: string; color: string }
> = {
  pending: {
    bg: '#FEF3C7',
    color: '#D97706',
  },
  confirmed: {
    bg: '#DBEAFE',
    color: '#1D4ED8',
  },
  completed: {
    bg: '#D1FAE5',
    color: '#065F46',
  },
  cancelled: {
    bg: '#FEE2E2',
    color: '#991B1B',
  },
};

export default function PatientsPage() {
  const { appointments, loading, updateStatus } =
    useAppointments();

  const [dark, setDark] = useState(false);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] =
    useState<AppointmentStatus | 'all'>('all');
  const [dateFilter, setDateFilter] =
    useState('');
  const [selectedPatient, setSelectedPatient] =
    useState<any>(null);
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState('');
  const [page, setPage] = useState(1);
  const [exporting, setExporting] =
    useState(false);

  const ITEMS_PER_PAGE = 10;

  // Dark Mode Fix
  useEffect(() => {
    const updateTheme = () => {
      setDark(getDark());
    };

    updateTheme();

    window.addEventListener(
      'storage',
      updateTheme
    );

    const observer = new MutationObserver(() => {
      updateTheme();
    });

    observer.observe(document.body, {
      attributes: true,
      childList: true,
      subtree: true,
    });

    observer.observe(document.documentElement, {
      attributes: true,
    });

    return () => {
      window.removeEventListener(
        'storage',
        updateTheme
      );

      observer.disconnect();
    };
  }, []);

  // Patients Data
  const patients = useMemo(() => {
    const map = new Map();

    appointments.forEach((a) => {
      const key = a.mobile;

      if (!map.has(key)) {
        map.set(key, {
          ...a,
          totalVisits: 1,
        });
      } else {
        const old = map.get(key);

        map.set(key, {
          ...old,
          totalVisits:
            old.totalVisits + 1,
        });
      }
    });

    const filteredPatients = Array.from(
      map.values()
    ).filter((p: any) => {
      const q = search.toLowerCase();

      const matchSearch =
        !q ||
        p.name
          .toLowerCase()
          .includes(q) ||
        p.mobile.includes(q);

      const matchStatus =
        statusFilter === 'all' ||
        p.status === statusFilter;

      const matchDate =
        !dateFilter ||
        p.date === dateFilter;

      return (
        matchSearch &&
        matchStatus &&
        matchDate
      );
    });

    return filteredPatients.map(
      (patient: any, index) => ({
        ...patient,
        patientNumber: index + 1,
      })
    );
  }, [
    appointments,
    search,
    statusFilter,
    dateFilter,
  ]);

  const totalPages = Math.ceil(
    patients.length / ITEMS_PER_PAGE
  );

  const paginatedPatients = patients.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  // Export CSV
  const exportCSV = () => {
    const headers = [
      'Patient No',
      'Name',
      'Mobile',
      'Treatment',
      'Date',
      'Status',
      'Total Visits',
      'Doctor Notes',
    ];

    const rows = patients.map((p: any) =>
      [
        p.patientNumber,
        p.name,
        p.mobile,
        p.treatment,
        p.date,
        p.status,
        p.totalVisits,
        p.doctorNotes || '',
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

    link.download = `patients-${
      new Date()
        .toISOString()
        .split('T')[0]
    }.csv`;

    link.click();

    URL.revokeObjectURL(url);
  };

  // Export PDF
  const exportPDF = async () => {
    setExporting(true);

    try {
      const { default: jsPDF } =
        await import('jspdf');

      const { default: autoTable } =
        await import(
          'jspdf-autotable'
        );

      const doc = new jsPDF();

      doc.setFontSize(18);

      doc.text(
        'Shree Dental Care - Patients',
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
            'No',
            'Patient',
            'Mobile',
            'Treatment',
            'Date',
            'Status',
            'Visits',
          ],
        ],
        body: patients.map((p: any) => [
          p.patientNumber,
          p.name,
          p.mobile,
          p.treatment,
          p.date,
          p.status,
          p.totalVisits,
        ]),
        styles: {
          fontSize: 10,
        },
        headStyles: {
          fillColor: [13, 148, 136],
        },
      });

      doc.save(
        `patients-${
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

    bg2: dark
      ? '#1A2840'
      : '#F8FBFF',
  };

  const openPatient = (p: any) => {
    setSelectedPatient(p);
    setNotes(
      p.doctorNotes || ''
    );

    // Prevent background scroll
    document.body.style.overflow =
      'hidden';
  };

  const closePopup = () => {
    setSelectedPatient(null);

    // Restore scroll
    document.body.style.overflow =
      'auto';
  };

  const savePatient = async (
    status: AppointmentStatus
  ) => {
    if (!selectedPatient) return;

    try {
      setSaving(true);

      await updateStatus(
        selectedPatient.id,
        status,
        notes
      );

      setToast(
        '✅ Patient updated successfully'
      );

      setTimeout(() => {
        setToast('');
        closePopup();
      }, 1800);
    } catch (err) {
      alert(
        'Failed to update patient'
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminLayout title="Patients">
      {/* Toolbar */}
      <div
        style={{
          background: c.surface,
          borderRadius: 18,
          padding: '20px 24px',
          border: `1px solid ${c.border}`,
          marginBottom: 20,
          display: 'flex',
          flexWrap: 'wrap',
          gap: 12,
          alignItems: 'center',
        }}
      >
        {/* Search */}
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
              setSearch(
                e.target.value
              );
              setPage(1);
            }}
            placeholder="Search patient..."
            style={{
              width: '100%',
              padding:
                '11px 14px 11px 40px',
              borderRadius: 12,
              border: `1.5px solid ${c.border}`,
              background: c.inp,
              color: c.text,
              fontSize: 13,
              fontFamily: 'inherit',
              outline: 'none',
              boxSizing: 'border-box',
            }}
          />
        </div>

        {/* Status Filter */}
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
            fontFamily: 'inherit',
            outline: 'none',
            cursor: 'pointer',
          }}
        >
          <option value="all">
            All Statuses
          </option>

          {(
            Object.keys(
              STATUS_COLORS
            ) as AppointmentStatus[]
          ).map((s) => (
            <option
              key={s}
              value={s}
            >
              {s.charAt(0).toUpperCase() +
                s.slice(1)}
            </option>
          ))}
        </select>

        {/* Date Filter */}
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
            fontFamily: 'inherit',
            outline: 'none',
            cursor: 'pointer',
          }}
        />

        {dateFilter && (
          <button
            onClick={() => {
              setDateFilter('');
              setPage(1);
            }}
            style={{
              padding: '11px 14px',
              borderRadius: 12,
              border: `1.5px solid ${c.border}`,
              background:
                'transparent',
              color: c.muted,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            ✕ Clear
          </button>
        )}

        {/* Export Buttons */}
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
              border: `1.5px solid ${c.border}`,
              background:
                'transparent',
              color: c.sub,
              fontSize: 13,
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
              fontSize: 13,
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

      {/* Table */}
      <div
        style={{
          background: c.surface,
          borderRadius: 20,
          border: `1px solid ${c.border}`,
          overflow: 'hidden',
        }}
      >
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
                    : '#F8FAFC',
                }}
              >
                {[
                  'No',
                  'Patient',
                  'Mobile',
                  'Treatment',
                  'Date',
                  'Status',
                  'Visits',
                  'Action',
                ].map((h) => (
                  <th
                    key={h}
                    style={{
                      textAlign: 'left',
                      padding: '16px',
                      fontSize: 12,
                      color: c.muted,
                      fontWeight: 700,
                      whiteSpace:
                        'nowrap',
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td
                    colSpan={8}
                    style={{
                      padding: 40,
                      textAlign:
                        'center',
                      color: c.muted,
                    }}
                  >
                    Loading patients...
                  </td>
                </tr>
              ) : paginatedPatients.length ===
                0 ? (
                <tr>
                  <td
                    colSpan={8}
                    style={{
                      padding: 40,
                      textAlign:
                        'center',
                      color: c.muted,
                    }}
                  >
                    No patients found
                  </td>
                </tr>
              ) : (
                paginatedPatients.map(
                  (
                    p: any,
                    index
                  ) => {
                    const sc =
                      STATUS_COLORS[
                        p.status as AppointmentStatus
                      ];

                    return (
                      <tr
                        key={p.id}
                        style={{
                          borderTop: `1px solid ${c.border}`,
                        }}
                      >
                        <td
                          style={{
                            padding:
                              '16px',
                            fontWeight: 700,
                            color:
                              '#0D9488',
                          }}
                        >
                          
                          {(page -
                            1) *
                            ITEMS_PER_PAGE +
                            index +
                            1}
                        </td>

                        <td
                          style={{
                            padding:
                              '16px',
                            fontWeight: 700,
                            color:
                              c.text,
                          }}
                        >
                          {p.name}
                        </td>

                        <td
                          style={{
                            padding:
                              '16px',
                            color:
                              c.sub,
                          }}
                        >
                          {p.mobile}
                        </td>

                        <td
                          style={{
                            padding:
                              '16px',
                            color:
                              c.sub,
                          }}
                        >
                          {p.treatment}
                        </td>

                        <td
                          style={{
                            padding:
                              '16px',
                            color:
                              c.sub,
                          }}
                        >
                          {p.date}
                        </td>

                        <td
                          style={{
                            padding:
                              '16px',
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
                              borderRadius: 100,
                              fontSize: 12,
                              fontWeight: 700,
                              textTransform:
                                'capitalize',
                            }}
                          >
                            {p.status}
                          </span>
                        </td>

                        <td
                          style={{
                            padding:
                              '16px',
                            color:
                              c.sub,
                          }}
                        >
                          {
                            p.totalVisits
                          }
                        </td>

                        <td
                          style={{
                            padding:
                              '16px',
                          }}
                        >
                          <button
                            onClick={() =>
                              openPatient(
                                p
                              )
                            }
                            style={{
                              padding:
                                '10px 16px',
                              borderRadius: 10,
                              border:
                                'none',
                              background:
                                'linear-gradient(135deg,#0D9488,#1E40AF)',
                              color:
                                '#fff',
                              fontWeight: 700,
                              cursor:
                                'pointer',
                              fontSize: 13,
                              whiteSpace:
                                'nowrap',
                            }}
                          >
                            Edit Patient
                          </button>
                        </td>
                      </tr>
                    );
                  }
                )
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div
          style={{
            display: 'flex',
            justifyContent:
              'center',
            gap: 10,
            marginTop: 20,
          }}
        >
          <button
            disabled={page === 1}
            onClick={() =>
              setPage((p) => p - 1)
            }
            style={{
              padding: '10px 16px',
              borderRadius: 10,
              border: `1px solid ${c.border}`,
              background: c.surface,
              cursor: 'pointer',
            }}
          >
            ← Prev
          </button>

          <div
            style={{
              display: 'flex',
              alignItems:
                'center',
              fontWeight: 700,
              color: c.text,
            }}
          >
            Page {page} of{' '}
            {totalPages}
          </div>

          <button
            disabled={
              page === totalPages
            }
            onClick={() =>
              setPage((p) => p + 1)
            }
            style={{
              padding: '10px 16px',
              borderRadius: 10,
              border: `1px solid ${c.border}`,
              background: c.surface,
              cursor: 'pointer',
            }}
          >
            Next →
          </button>
        </div>
      )}

      {/* Popup */}
      {selectedPatient && (
        <div
          onClick={closePopup}
          style={{
            position: 'fixed',
            inset: 0,
            background:
              'rgba(0,0,0,.55)',
            zIndex: 9999,
            display: 'flex',
            justifyContent:
              'center',
            alignItems: 'center',
            padding: 20,
            overflowY: 'auto',
          }}
        >
          <div
            onClick={(e) =>
              e.stopPropagation()
            }
            style={{
              width: '100%',
              maxWidth: 650,
              maxHeight:
                '90vh',
              overflowY: 'auto',
              background:
                c.surface,
              borderRadius: 24,
              padding: 28,
              border: `1px solid ${c.border}`,
              boxSizing:
                'border-box',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent:
                  'space-between',
                alignItems:
                  'center',
                marginBottom: 20,
              }}
            >
              <h2
                style={{
                  fontSize: 22,
                  fontWeight: 800,
                  color: c.text,
                  margin: 0,
                }}
              >
                Patient Details
              </h2>

              <button
                onClick={closePopup}
                style={{
                  border: 'none',
                  background:
                    'none',
                  cursor: 'pointer',
                  fontSize: 24,
                  color: c.muted,
                  lineHeight: 1,
                }}
              >
                ×
              </button>
            </div>

            <div
              style={{
                display: 'grid',
                gap: 14,
                marginBottom: 20,
              }}
            >
              {[
                [
                  'Patient No',
                  `#${selectedPatient.patientNumber}`,
                ],
                [
                  'Patient Name',
                  selectedPatient.name,
                ],
                [
                  'Mobile',
                  selectedPatient.mobile,
                ],
                [
                  'Treatment',
                  selectedPatient.treatment,
                ],
                [
                  'Appointment Date',
                  selectedPatient.date,
                ],
                [
                  'Patient Message',
                  selectedPatient.message ||
                    '—',
                ],
              ].map(
                ([label, value]) => (
                  <div
                    key={String(
                      label
                    )}
                    style={{
                      background:
                        c.bg2,
                      padding: 14,
                      borderRadius: 12,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 12,
                        color:
                          c.muted,
                        marginBottom: 4,
                      }}
                    >
                      {label}
                    </div>

                    <div
                      style={{
                        fontSize: 14,
                        color:
                          c.text,
                        fontWeight: 600,
                        wordBreak:
                          'break-word',
                      }}
                    >
                      {value}
                    </div>
                  </div>
                )
              )}
            </div>

            <textarea
              value={notes}
              onChange={(e) =>
                setNotes(
                  e.target.value
                )
              }
              placeholder="Doctor notes..."
              style={{
                width: '100%',
                minHeight: 110,
                padding: 14,
                borderRadius: 12,
                border: `1px solid ${c.border}`,
                background: c.bg2,
                color: c.text,
                resize: 'vertical',
                outline: 'none',
                fontFamily:
                  'inherit',
                marginBottom: 20,
                boxSizing:
                  'border-box',
              }}
            />

            <div
              style={{
                display: 'grid',
                gridTemplateColumns:
                  'repeat(auto-fit,minmax(120px,1fr))',
                gap: 10,
              }}
            >
              {(
                Object.keys(
                  STATUS_COLORS
                ) as AppointmentStatus[]
              ).map((status) => {
                const sc =
                  STATUS_COLORS[
                    status
                  ];

                return (
                  <button
                    key={status}
                    disabled={saving}
                    onClick={() =>
                      savePatient(
                        status
                      )
                    }
                    style={{
                      padding: '12px',
                      borderRadius: 12,
                      border: 'none',
                      background:
                        sc.bg,
                      color:
                        sc.color,
                      fontWeight: 700,
                      cursor:
                        'pointer',
                      textTransform:
                        'capitalize',
                    }}
                  >
                    {saving
                      ? 'Saving...'
                      : status}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div
          style={{
            position: 'fixed',
            bottom: 30,
            right: 30,
            background:
              'linear-gradient(135deg,#0D9488,#1E40AF)',
            color: '#fff',
            padding: '14px 18px',
            borderRadius: 14,
            fontWeight: 700,
            zIndex: 2000,
            boxShadow:
              '0 10px 30px rgba(13,148,136,.3)',
          }}
        >
          {toast}
        </div>
      )}
    </AdminLayout>
  );
}