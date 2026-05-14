
'use client';

import { useState, useEffect } from 'react';

import {
  collection,
  onSnapshot,
  doc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';

import { db } from '../lib/firebase';

import {
  Appointment,
  AppointmentStatus,
} from '../types/admin';

export function useAppointments() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!db) {
      console.warn('Firebase DB not connected');
      setAppointments(DEMO_APPOINTMENTS);
      setLoading(false);
      return;
    }

    const q = query(
      collection(db, 'appointments'),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const data: Appointment[] = snapshot.docs.map((docSnap) => {
          const raw = docSnap.data();

          const convert = (v: any) => {
            if (!v) return '';

            if (v instanceof Timestamp) {
              return v.toDate().toISOString();
            }

            return String(v);
          };

          return {
            id: docSnap.id,

            name: raw.name || '',
            mobile: raw.mobile || '',
            date: raw.date || '',
            treatment: raw.treatment || '',
            message: raw.message || '',

            status:
              (raw.status as AppointmentStatus) ||
              'pending',

            doctorNotes: raw.doctorNotes || '',

            createdAt: convert(raw.createdAt),
            updatedAt: convert(raw.updatedAt),

            isEmergency: raw.isEmergency || false,
          };
        });

        setAppointments(data);
        setLoading(false);
      },
      (err) => {
        console.error(err);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  // ✅ UPDATE FULL APPOINTMENT
  const updateAppointment = async (
    id: string,
    updatedData: Partial<Appointment>
  ) => {
    try {
      if (!db) {
        setAppointments((prev) =>
          prev.map((a) =>
            a.id === id
              ? {
                  ...a,
                  ...updatedData,
                }
              : a
          )
        );

        return;
      }

      const ref = doc(db, 'appointments', id);

      await updateDoc(ref, {
        ...updatedData,
        updatedAt: serverTimestamp(),
      });

      console.log('Appointment updated');
    } catch (error) {
      console.error('Update failed:', error);
      throw error;
    }
  };

  // ✅ UPDATE STATUS ONLY
  const updateStatus = async (
    id: string,
    status: AppointmentStatus,
    notes?: string
  ) => {
    try {
      await updateAppointment(id, {
        status,
        doctorNotes: notes,
      });
    } catch (error) {
      console.error(error);
    }
  };

  // ✅ DELETE
  const deleteAppointment = async (id: string) => {
    try {
      if (!db) {
        setAppointments((prev) =>
          prev.filter((a) => a.id !== id)
        );

        return;
      }

      await deleteDoc(doc(db, 'appointments', id));
    } catch (error) {
      console.error(error);
    }
  };

  // ✅ ADD NOTE
  const addNote = async (
    id: string,
    note: string
  ) => {
    try {
      await updateAppointment(id, {
        doctorNotes: note,
      });
    } catch (error) {
      console.error(error);
    }
  };

  return {
    appointments,
    loading,

    updateAppointment,
    updateStatus,
    deleteAppointment,
    addNote,
  };
}

/* -------------------------------------------------------------------------- */
/*                                   DEMO                                     */
/* -------------------------------------------------------------------------- */

const DEMO_APPOINTMENTS: Appointment[] = [
  {
    id: '1',
    name: 'Ramesh Deshmukh',
    mobile: '+91 9876543210',
    date: new Date().toISOString().split('T')[0],
    treatment: 'Root Canal',
    message: 'Pain in tooth',
    status: 'pending',
    doctorNotes: '',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    isEmergency: false,
  },
];

