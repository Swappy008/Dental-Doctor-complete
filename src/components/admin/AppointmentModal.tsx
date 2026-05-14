'use client';

import { useState } from 'react';
import {
  doc,
  updateDoc,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { Appointment, AppointmentStatus } from '../../types/admin';

const STATUS_CONFIG: Record<
  AppointmentStatus,
  { label: string; color: string; bg: string }
> = {
  pending: { label: 'Pending', color: '#D97706', bg: '#FEF3C7' },
  confirmed: { label: 'Confirmed', color: '#1D4ED8', bg: '#DBEAFE' },
  completed: { label: 'Completed', color: '#065F46', bg: '#D1FAE5' },
  cancelled: { label: 'Cancelled', color: '#991B1B', bg: '#FEE2E2' },
};

interface Props {
  appt: Appointment;
  dark: boolean;
  onClose: () => void;
  onUpdateStatus: (id: string, status: AppointmentStatus, notes?: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}
interface Props {
  appt: Appointment;
  dark: boolean;
  onClose: () => void;
  onDelete: (id: string) => Promise<void>;
}

export default function AppointmentModal({
  appt,
  dark,
  onClose,
  onDelete,
}: Props) {
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState('');

  const [name, setName] = useState(appt.name);
  const [mobile, setMobile] = useState(appt.mobile);
  const [date, setDate] = useState(appt.date);
  const [treatment, setTreatment] = useState(appt.treatment);
  const [message, setMessage] = useState(appt.message);
  const [status, setStatus] = useState<AppointmentStatus>(appt.status);
  const [notes, setNotes] = useState(appt.doctorNotes);
  const [isEmergency, setIsEmergency] = useState(appt.isEmergency);

  const c = {
    overlay: 'rgba(0,0,0,.6)',
    card: dark ? '#152032' : '#ffffff',
    border: dark ? '#2D3F55' : '#E2EDF7',
    text: dark ? '#F1F5F9' : '#0F172A',
    sub: dark ? '#94A3B8' : '#475569',
    input: dark ? '#0B1120' : '#F8FAFC',
  };

  const showToast = (msg: string) => {
    setToast(msg);

    setTimeout(() => {
      setToast('');
      onClose(); // ✅ AUTO CLOSE AFTER SUCCESS
    }, 1800);
  };

  const saveChanges = async () => {
    try {
      setSaving(true);

      if (!db) return;

      await updateDoc(doc(db, 'appointments', appt.id), {
        name,
        mobile,
        date,
        treatment,
        message,
        status,
        doctorNotes: notes,
        isEmergency,
        updatedAt: serverTimestamp(),
      });

      showToast('✅ Patient updated successfully');
    } catch (err) {
      console.error(err);
      setToast('❌ Update failed');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    await onDelete(appt.id);
    showToast('🗑 Patient deleted');
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
      }}
    >
      {/* BACKDROP */}
      <div
        onClick={onClose}
        style={{
          position: 'absolute',
          inset: 0,
          background: c.overlay,
          backdropFilter: 'blur(6px)',
        }}
      />

      {/* TOAST */}
      {toast && (
        <div
          style={{
            position: 'fixed',
            top: 20,
            right: 20,
            background: '#0F172A',
            color: '#fff',
            padding: '14px 18px',
            borderRadius: 12,
            fontWeight: 700,
            fontSize: 14,
            boxShadow: '0 10px 30px rgba(0,0,0,.3)',
          }}
        >
          {toast}
        </div>
      )}

      {/* MODAL */}
      <div
        style={{
          width: '95%',
          maxWidth: 720,
          maxHeight: '90vh',
          overflowY: 'auto',
          background: c.card,
          borderRadius: 22,
          padding: 26,
          border: `1px solid ${c.border}`,
          boxShadow: '0 25px 70px rgba(0,0,0,.35)',
          zIndex: 10,
        }}
      >
        {/* HEADER */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 20,
          }}
        >
          <div>
            <h2 style={{ color: c.text, fontSize: 20, fontWeight: 800 }}>
              ✏️ Edit Patient
            </h2>
            <p style={{ color: c.sub, fontSize: 13 }}>
              Update appointment & medical details
            </p>
          </div>

          <button
            onClick={onClose}
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              border: `1px solid ${c.border}`,
              background: 'transparent',
              color: c.text,
              cursor: 'pointer',
              fontSize: 18,
            }}
          >
            ×
          </button>
        </div>

        {/* GRID FORM */}
        <div style={{ display: 'grid', gap: 12 }}>

          <Input label="Name" value={name} setValue={setName} c={c} />
          <Input label="Mobile" value={mobile} setValue={setMobile} c={c} />
          <Input label="Date" value={date} setValue={setDate} c={c} type="date" />
          <Input label="Treatment" value={treatment} setValue={setTreatment} c={c} />

          <Textarea label="Message" value={message} setValue={setMessage} c={c} />
          <Textarea label="Doctor Notes" value={notes} setValue={setNotes} c={c} />

          {/* STATUS */}
          <div>
            <label style={{ color: c.text, fontWeight: 700, fontSize: 13 }}>
              Status
            </label>

            <select
              value={status}
              onChange={(e) =>
                setStatus(e.target.value as AppointmentStatus)
              }
              style={{
                width: '100%',
                marginTop: 6,
                padding: 12,
                borderRadius: 12,
                border: `1px solid ${c.border}`,
                background: c.input,
                color: c.text,
              }}
            >
              {Object.entries(STATUS_CONFIG).map(([k, v]) => (
                <option key={k} value={k}>
                  {v.label}
                </option>
              ))}
            </select>
          </div>

          {/* EMERGENCY */}
          <label style={{ color: c.text, fontSize: 13 }}>
            <input
              type="checkbox"
              checked={isEmergency}
              onChange={(e) => setIsEmergency(e.target.checked)}
            />{' '}
            Emergency Case
          </label>

          {/* ACTIONS */}
          <button
            onClick={saveChanges}
            disabled={saving}
            style={{
              marginTop: 10,
              padding: 14,
              borderRadius: 12,
              border: 'none',
              background: 'linear-gradient(135deg,#0D9488,#1E40AF)',
              color: '#fff',
              fontWeight: 800,
              cursor: 'pointer',
            }}
          >
            {saving ? 'Saving...' : '💾 Save Changes'}
          </button>

          <button
            onClick={handleDelete}
            style={{
              padding: 12,
              borderRadius: 12,
              border: '1px solid #EF4444',
              background: 'rgba(239,68,68,.1)',
              color: '#EF4444',
              fontWeight: 700,
            }}
          >
            🗑 Delete Patient
          </button>
        </div>
      </div>
    </div>
  );
}

/* INPUT COMPONENT */
function Input({ label, value, setValue, c, type = 'text' }: any) {
  return (
    <div>
      <label style={{ color: c.text, fontSize: 13, fontWeight: 700 }}>
        {label}
      </label>

      <input
        type={type}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        style={{
          width: '100%',
          marginTop: 6,
          padding: 12,
          borderRadius: 12,
          border: `1px solid ${c.border}`,
          background: c.input,
          color: c.text,
        }}
      />
    </div>
  );
}

/* TEXTAREA */
function Textarea({ label, value, setValue, c }: any) {
  return (
    <div>
      <label style={{ color: c.text, fontSize: 13, fontWeight: 700 }}>
        {label}
      </label>

      <textarea
        value={value}
        onChange={(e) => setValue(e.target.value)}
        rows={3}
        style={{
          width: '100%',
          marginTop: 6,
          padding: 12,
          borderRadius: 12,
          border: `1px solid ${c.border}`,
          background: c.input,
          color: c.text,
        }}
      />
    </div>
  );
}