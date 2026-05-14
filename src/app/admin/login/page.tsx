'use client';

import { useState, useEffect, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../../hooks/useAuth';

export default function AdminLogin() {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const [showPass, setShowPass] = useState(false);
  const [dark, setDark] = useState(false);

  const { login, user } = useAuth();

  const router = useRouter();

  useEffect(() => {
    if (user) {
      router.replace('/admin/dashboard');
    }
  }, [user, router]);

  useEffect(() => {
    const savedTheme = localStorage.getItem('admin-theme');

    if (savedTheme === 'dark') {
      setDark(true);
    }
  }, []);

  const handleSubmit = async (
    e: FormEvent<HTMLFormElement>
  ) => {

    e.preventDefault();

    setError('');
    setLoading(true);

    try {

      await login(email, password);

      router.replace('/admin/dashboard');

    } catch (err: any) {

      console.log(err);

      if (err.code === 'auth/invalid-credential') {
        setError('Invalid email or password');
      } else if (err.code === 'auth/user-not-found') {
        setError('User not found');
      } else if (err.code === 'auth/wrong-password') {
        setError('Wrong password');
      } else {
        setError(err.message || 'Login failed');
      }

    }

    setLoading(false);
  };

  const c = {
    bg: dark ? '#0B1120' : '#F0F7FF',

    card: dark ? '#152032' : '#FFFFFF',

    border: dark ? '#2D3F55' : '#E2EDF7',

    text: dark ? '#F1F5F9' : '#0F172A',

    sub: dark ? '#94A3B8' : '#475569',

    inp: dark ? '#1A2840' : '#F8FBFF',
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: c.bg,
        padding: 24,
        fontFamily: 'sans-serif',
        position: 'relative',
        overflow: 'hidden',
      }}
    >

      {/* Background blur circles */}
      <div
        style={{
          position: 'absolute',
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: 'rgba(13,148,136,.05)',
          top: -150,
          right: -100,
          filter: 'blur(80px)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          width: 500,
          height: 500,
          borderRadius: '50%',
          background: 'rgba(30,64,175,.05)',
          bottom: -100,
          left: -80,
          filter: 'blur(80px)',
        }}
      />

      <div
        style={{
          width: '100%',
          maxWidth: 460,
          position: 'relative',
          zIndex: 1,
        }}
      >

        {/* Theme toggle */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'flex-end',
            marginBottom: 12,
          }}
        >
          <button
            onClick={() => {
              localStorage.setItem(
                'admin-theme',
                !dark ? 'dark' : 'light'
              );

              setDark(!dark);
            }}
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              border: `1px solid ${c.border}`,
              background: c.card,
              cursor: 'pointer',
              fontSize: 18,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {dark ? '☀️' : '🌙'}
          </button>
        </div>

        {/* Login card */}
        <div
          style={{
            background: c.card,
            borderRadius: 28,
            padding: 44,
            boxShadow: dark
              ? '0 0 0 1px #2D3F55'
              : '0 8px 48px rgba(13,148,136,.1)',
            border: `1px solid ${c.border}`,
          }}
        >

          {/* Logo + title */}
          <div
            style={{
              textAlign: 'center',
              marginBottom: 36,
            }}
          >

            <div
              style={{
                width: 68,
                height: 68,
                background:
                  'linear-gradient(135deg,#0D9488,#1E40AF)',
                borderRadius: 20,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 32,
                margin: '0 auto 16px',
                boxShadow:
                  '0 8px 24px rgba(13,148,136,.35)',
              }}
            >
              🦷
            </div>

            <h1
              style={{
                fontSize: 24,
                fontWeight: 800,
                color: c.text,
                marginBottom: 6,
              }}
            >
              Doctor Admin Login
            </h1>

            <p
              style={{
                fontSize: 14,
                color: c.sub,
              }}
            >
              Shree Dental Care · Osmanabad
            </p>

          </div>

          {/* Form */}
          <form onSubmit={handleSubmit}>

            {/* Email */}
            <div style={{ marginBottom: 18 }}>

              <label
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: c.text,
                  display: 'block',
                  marginBottom: 8,
                }}
              >
                Email Address
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="doctor@shreedental.com"
                required
                style={{
                  width: '100%',
                  padding: '13px 16px',
                  borderRadius: 12,
                  border: `1.5px solid ${c.border}`,
                  background: c.inp,
                  color: c.text,
                  fontSize: 14,
                  fontFamily: 'inherit',
                  outline: 'none',
                  transition: 'border .2s',
                  boxSizing: 'border-box',
                }}
                onFocus={(e) =>
                  (e.target.style.borderColor = '#0D9488')
                }
                onBlur={(e) =>
                  (e.target.style.borderColor = c.border)
                }
              />

            </div>

            {/* Password */}
            <div style={{ marginBottom: 24 }}>

              <label
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: c.text,
                  display: 'block',
                  marginBottom: 8,
                }}
              >
                Password
              </label>

              <div style={{ position: 'relative' }}>

                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  style={{
                    width: '100%',
                    padding: '13px 48px 13px 16px',
                    borderRadius: 12,
                    border: `1.5px solid ${c.border}`,
                    background: c.inp,
                    color: c.text,
                    fontSize: 14,
                    fontFamily: 'inherit',
                    outline: 'none',
                    transition: 'border .2s',
                    boxSizing: 'border-box',
                  }}
                  onFocus={(e) =>
                    (e.target.style.borderColor = '#0D9488')
                  }
                  onBlur={(e) =>
                    (e.target.style.borderColor = c.border)
                  }
                />

                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  style={{
                    position: 'absolute',
                    right: 14,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: 16,
                  }}
                >
                  {showPass ? '🙈' : '👁'}
                </button>

              </div>

            </div>

            {/* Error */}
            {error && (

              <div
                style={{
                  background: '#FEE2E2',
                  border: '1px solid #FECACA',
                  borderRadius: 10,
                  padding: '12px 14px',
                  marginBottom: 18,
                  fontSize: 13,
                  color: '#DC2626',
                  fontWeight: 600,
                }}
              >
                ⚠️ {error}
              </div>

            )}

            {/* Button */}
            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                padding: '15px',
                background:
                  'linear-gradient(135deg,#0D9488,#1E40AF)',
                color: '#fff',
                border: 'none',
                borderRadius: 14,
                fontSize: 15,
                fontWeight: 800,
                cursor: loading ? 'not-allowed' : 'pointer',
                fontFamily: 'inherit',
                opacity: loading ? 0.7 : 1,
                boxShadow:
                  '0 6px 24px rgba(13,148,136,.4)',
                transition: 'all .2s',
              }}
            >
              {loading
                ? '⏳ Signing in...'
                : '🔐 Sign In to Dashboard'}
            </button>

          </form>

        </div>

        {/* Back link */}
        <p
          style={{
            textAlign: 'center',
            marginTop: 20,
            fontSize: 12,
            color: c.sub,
          }}
        >
          ←{' '}
          <a
            href="/"
            style={{
              color: '#0D9488',
              fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            Back to clinic website
          </a>
        </p>

      </div>

    </div>
  );
}