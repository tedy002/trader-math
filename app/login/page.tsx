'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [isSetup, setIsSetup] = useState<boolean | null>(null);

  useEffect(() => {
    fetch('/api/auth/check')
      .then(r => r.json())
      .then(d => setIsSetup(!d.hasPassword))
      .catch(() => setIsSetup(false));
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');

    if (isSetup && password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (isSetup && password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    const endpoint = isSetup ? '/api/auth/setup' : '/api/auth/login';

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    setLoading(false);

    if (data.success) {
      router.push('/');
    } else {
      setError(data.error || 'Something went wrong');
    }
  }

  if (isSetup === null) {
    return (
      <div style={styles.container}>
        <div style={styles.card}>
          <div style={styles.logo}>TRADER MATH</div>
          <div style={styles.subtitle}>LOADING...</div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.logo}>TRADER MATH</div>
        <div style={styles.subtitle}>{isSetup ? 'SET PASSWORD' : 'LOGIN'}</div>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            style={styles.input}
            required
            autoComplete="email"
          />
          <input
            type="password"
            placeholder={isSetup ? 'New password' : 'Password'}
            value={password}
            onChange={e => setPassword(e.target.value)}
            style={styles.input}
            required
            autoComplete={isSetup ? 'new-password' : 'current-password'}
          />

          {isSetup && (
            <input
              type="password"
              placeholder="Confirm password"
              value={confirmPassword}
              onChange={e => setConfirmPassword(e.target.value)}
              style={styles.input}
              required
              autoComplete="new-password"
            />
          )}

          {error && <div style={styles.error}>{error}</div>}

          <button type="submit" style={styles.button} disabled={loading}>
            {loading
              ? (isSetup ? 'SETTING UP...' : 'LOGGING IN...')
              : (isSetup ? 'SET PASSWORD' : 'LOGIN')}
          </button>
        </form>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    background: '#0a0a0a',
    padding: '20px',
    fontFamily: "'JetBrains Mono', monospace",
  },
  card: {
    background: '#111111',
    border: '1px solid #222222',
    borderRadius: '12px',
    padding: '40px 32px',
    width: '100%',
    maxWidth: '380px',
  },
  logo: {
    fontSize: '24px',
    fontWeight: 700,
    color: '#00ff88',
    textAlign: 'center' as const,
    letterSpacing: '3px',
    marginBottom: '8px',
  },
  subtitle: {
    fontSize: '12px',
    color: '#888888',
    textAlign: 'center' as const,
    letterSpacing: '2px',
    marginBottom: '32px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '16px',
  },
  input: {
    background: '#0a0a0a',
    border: '1px solid #333333',
    borderRadius: '8px',
    padding: '14px 16px',
    color: '#f0f0f0',
    fontSize: '14px',
    fontFamily: "'JetBrains Mono', monospace",
    outline: 'none',
    width: '100%',
    boxSizing: 'border-box' as const,
  },
  error: {
    color: '#ff4444',
    fontSize: '12px',
    textAlign: 'center' as const,
  },
  button: {
    background: '#00ff88',
    color: '#0a0a0a',
    border: 'none',
    borderRadius: '8px',
    padding: '14px',
    fontSize: '14px',
    fontWeight: 700,
    fontFamily: "'JetBrains Mono', monospace",
    letterSpacing: '2px',
    cursor: 'pointer',
    marginTop: '8px',
  },
};
