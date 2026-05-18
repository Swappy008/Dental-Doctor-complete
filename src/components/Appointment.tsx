'use client';

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../lib/ThemeContext';
import { db } from '../lib/firebase';

import {
  collection,
  addDoc,
  serverTimestamp,
} from 'firebase/firestore';

import '../lib/i18n';

interface FormData {
  name: string;
  mobile: string;
  date: string;
  treatment: string;
  message: string;
  sex: string; // ✅ ADDED
  age: string; // ✅ ADDED
}

export default function Appointment() {
  const { t } = useTranslation();
  const { theme } = useTheme();

  const isDark = theme === 'dark';

  const [form, setForm] = useState<FormData>({
    name: '',
    mobile: '',
    date: '',
    treatment: '',
    message: '',
    sex: '', // ✅ ADDED
    age: '', // ✅ ADDED
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const treatments: string[] = t(
    'appointment.treatments',
    { returnObjects: true }
  ) as string[];

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement |
      HTMLSelectElement |
      HTMLTextAreaElement
    >
  ) =>
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));

  const handleSubmit = async () => {

    // VALIDATION
    if (!form.name.trim()) {
      alert(t('appointment.error_name'));
      return;
    }

    if (!form.mobile.trim()) {
      alert(t('appointment.error_mobile'));
      return;
    }

    if (!form.sex) {
      alert('Please select sex');
      return;
    }

    setLoading(true);

    try {

      // ✅ CHECK FIREBASE CONNECTION
      if (!db) {
        console.error('❌ Firebase DB not connected');
        alert('Firebase is not connected');
        setLoading(false);
        return;
      }

      console.log('✅ Firebase Connected:', db);

      // ✅ SAVE TO FIREBASE
      await addDoc(
        collection(db, 'appointments'),
        {
          ...form,
          status: 'pending',
          createdAt: serverTimestamp(),
        }
      );

      console.log('✅ Appointment Saved:', form);

      // SUCCESS
      setSubmitted(true);

      // RESET FORM
      setForm({
        name: '',
        mobile: '',
        date: '',
        treatment: '',
        message: '',
        sex: '', // reset
        age: '',
      });

    } catch (error) {

      console.error('❌ Firebase Error:', error);

      alert('Failed to save appointment');

    } finally {

      setLoading(false);

    }
  };

  const infoCards = [
    {
      icon: '⏰',
      title: t('appointment.hours_title'),
      desc: t('appointment.hours_value'),
    },
    {
      icon: '📍',
      title: t('appointment.location_title'),
      desc: t('appointment.location_value'),
    },
    {
      icon: '🚑',
      title: t('appointment.emergency_title'),
      desc: t('appointment.emergency_value'),
    },
  ];

  const inp: React.CSSProperties = {
    border: `1.5px solid var(--bdr)`,
    borderRadius: 10,
    padding: '12px 16px',
    fontSize: 14,
    fontFamily: 'inherit',
    color: 'var(--ch)',
    outline: 'none',
    background: 'var(--input-bg)',
    width: '100%',
    transition: 'border .2s',
  };

  return (
    <section
      id="appt"
      style={{
        padding: '88px 32px',
        background: isDark
          ? 'var(--surf2)'
          : '#F0F7FF',
      }}
    >
      <div
        style={{
          maxWidth: 1160,
          margin: '0 auto',
        }}
      >
        <div
          className="appt-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.2fr',
            gap: 60,
            alignItems: 'start',
          }}
        >

          

          {/* LEFT SIDE */}
          <div>

            <div className="sec-tag">
              📅 {t('appointment.tag')}
            </div>

            <h2
              style={{
                fontFamily:
                  "'DM Serif Display', serif",
                fontSize: 'clamp(28px,4vw,40px)',
                color: 'var(--ch)',
                marginBottom: 12,
              }}
            >
              {t('appointment.title')}
            </h2>

            <p
              style={{
                color: 'var(--cb)',
                fontSize: 16,
                lineHeight: 1.7,
                marginBottom: 32,
                maxWidth: 440,
              }}
            >
              {t('appointment.subtitle')}
            </p>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
              }}
            >
              {infoCards.map((card, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    gap: 16,
                    alignItems: 'flex-start',
                    padding: 20,
                    background: isDark
                      ? 'var(--surf)'
                      : '#fff',
                    borderRadius: 16,
                    border:
                      '1px solid var(--bdr)',
                  }}
                >
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      minWidth: 44,
                      background: 'var(--teal-l)',
                      borderRadius: 12,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 20,
                    }}
                  >
                    {card.icon}
                  </div>

                  <div>
                    <div
                      style={{
                        fontSize: 14,
                        fontWeight: 700,
                        marginBottom: 4,
                        color: 'var(--ch)',
                      }}
                    >
                      {card.title}
                    </div>

                    <div
                      style={{
                        fontSize: 13,
                        color: 'var(--cb)',
                        lineHeight: 1.5,
                      }}
                    >
                      {card.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE FORM */}
          <div
            style={{
              background: isDark
                ? 'var(--surf)'
                : '#fff',

              borderRadius: 24,

              padding: 36,

              boxShadow: 'var(--shadow)',

              border: '1px solid var(--bdr)',
            }}
          >

            <h3
              style={{
                fontSize: 18,
                fontWeight: 700,
                marginBottom: 24,
                color: 'var(--ch)',
              }}
            >
              {t('appointment.form_title')}
            </h3>

            {/* ROW 1 */}
            <div
              className="form-row"
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 14,
                marginBottom: 14,
              }}
            >

              <div>
                <label
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    display: 'block',
                    marginBottom: 6,
                    color: 'var(--ch)',
                  }}
                >
                  {t('appointment.name')}
                </label>

                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder={t(
                    'appointment.name_placeholder'
                  )}
                  style={inp}
                />
              </div>

              <div>
                <label
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    display: 'block',
                    marginBottom: 6,
                    color: 'var(--ch)',
                  }}
                >
                  {t('appointment.mobile')}
                </label>

                <input
                  name="mobile"
                  value={form.mobile}
                  onChange={handleChange}
                  placeholder={t(
                    'appointment.mobile_placeholder'
                  )}
                  style={inp}
                />

                
              </div>

              
            </div>

            {/* ROW 2 */}
            <div
              className="form-row"
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 14,
                marginBottom: 14,
              }}
            >

              <div>
                <label
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    display: 'block',
                    marginBottom: 6,
                    color: 'var(--ch)',
                  }}
                >
                  {t('appointment.date')}
                </label>

                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  style={inp}
                />
              </div>

              <div>
                <label
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    display: 'block',
                    marginBottom: 6,
                    color: 'var(--ch)',
                  }}
                >
                  {t('appointment.treatment')}
                </label>

                <select
                  name="treatment"
                  value={form.treatment}
                  onChange={handleChange}
                  style={inp}
                >
                  <option value="">
                    {t(
                      'appointment.treatment_placeholder'
                    )}
                  </option>

                  {treatments.map((tr, i) => (
                    <option key={i} value={tr}>
                      {tr}
                    </option>
                  ))}
                </select>
              </div>
            </div>

       {/* ROW 3 - AGE + SEX */}
<div
  className="form-row"
  style={{
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 14,
    marginBottom: 14,
  }}
>
  {/* AGE FIELD */}
  <div>
    <label
      style={{
        fontSize: 13,
        fontWeight: 600,
        display: 'block',
        marginBottom: 6,
        color: 'var(--ch)',
      }}
    >
      Age
    </label>

    <input
      type="number"
      name="age"
      value={form.age}
      onChange={handleChange}
      placeholder="Enter Age"
      style={inp}
      min={0}
    />
  </div>

  {/* SEX FIELD */}
  <div>
    <label
      style={{
        fontSize: 13,
        fontWeight: 600,
        display: 'block',
        marginBottom: 6,
        color: 'var(--ch)',
      }}
    >
      Sex
    </label>

    <select
      name="sex"
      value={form.sex}
      onChange={handleChange}
      style={inp}
    >
      <option value="">Select Sex</option>
      <option value="male">Male</option>
      <option value="female">Female</option>
      <option value="other">Other</option>
    </select>
  </div>
</div>


            {/* MESSAGE */}
            <div style={{ marginBottom: 18 }}>
              <label
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  display: 'block',
                  marginBottom: 6,
                  color: 'var(--ch)',
                }}
              >
                {t('appointment.message')}
              </label>

              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder={t(
                  'appointment.message_placeholder'
                )}
                style={{
                  ...inp,
                  resize: 'vertical',
                  minHeight: 90,
                }}
              />
            </div>

            {/* SUBMIT BUTTON */}
            <button
              onClick={handleSubmit}
              disabled={loading}
              style={{
                width: '100%',

                background:
                  'linear-gradient(135deg,#0D9488,#1E40AF)',

                color: '#fff',

                border: 'none',

                borderRadius: 14,

                padding: 16,

                fontSize: 15,

                fontWeight: 700,

                cursor: loading
                  ? 'not-allowed'
                  : 'pointer',

                fontFamily: 'inherit',

                opacity: loading ? 0.7 : 1,

                boxShadow:
                  '0 4px 20px rgba(13,148,136,.35)',

                transition: 'all .2s',
              }}
            >
              {loading
                ? '⏳ Sending...'
                : t('appointment.submit')}
            </button>

            {/* SUCCESS */}
            {submitted && (
              <div
                style={{
                  background: '#D1FAE5',
                  border:
                    '1.5px solid #6EE7B7',
                  borderRadius: 12,
                  padding: 16,
                  textAlign: 'center',
                  marginTop: 14,
                }}
              >
                <p
                  style={{
                    color: '#065F46',
                    fontSize: 14,
                    fontWeight: 700,
                  }}
                >
                  ✅ {t('appointment.success')}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}