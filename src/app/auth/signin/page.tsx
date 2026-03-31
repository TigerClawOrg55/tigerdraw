'use client';
import { signIn } from 'next-auth/react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const result = await signIn('credentials', {
      email,
      password,
      redirect: false,
    });
    setLoading(false);
    if (result?.ok) {
      router.push('/dashboard');
    } else {
      alert('Sign in failed. Check your email/password.');
    }
  }

  return (
    <div style={{ background: '#0D0D0D', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      <div style={{ background: '#1A1A2E', padding: 40, borderRadius: 16, width: '100%', maxWidth: 400 }}>
        <h1 style={{ color: '#FF6B35', fontSize: 28, fontWeight: 800, marginBottom: 8 }}>TigerDraw</h1>
        <p style={{ color: '#888', marginBottom: 32, fontSize: 14 }}>Sign in to your account</p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <label style={{ display: 'block', color: '#aaa', fontSize: 13, marginBottom: 6 }}>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@brand.co.uk"
              required
              style={{ width: '100%', padding: '12px 14px', background: '#0D0D0D', border: '1px solid #333', borderRadius: 8, color: '#F5F5F5', fontSize: 15, boxSizing: 'border-box' }}
            />
          </div>
          <div>
            <label style={{ display: 'block', color: '#aaa', fontSize: 13, marginBottom: 6 }}>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              style={{ width: '100%', padding: '12px 14px', background: '#0D0D0D', border: '1px solid #333', borderRadius: 8, color: '#F5F5F5', fontSize: 15, boxSizing: 'border-box' }}
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            style={{ background: '#FF6B35', color: '#0D0D0D', padding: '14px', borderRadius: 8, fontWeight: 700, fontSize: 16, border: 'none', cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.7 : 1 }}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p style={{ color: '#555', fontSize: 12, marginTop: 24, textAlign: 'center' }}>
          No account? Just enter your email — we&apos;ll create one automatically.
        </p>
      </div>
    </div>
  );
}
