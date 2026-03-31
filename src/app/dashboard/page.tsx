'use client';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Draw {
  id: string;
  name: string;
  description: string | null;
  entrantCount: number;
  winnerIndex: number | null;
  status: string;
  verificationUrl: string | null;
  createdAt: string;
}

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [draws, setDraws] = useState<Draw[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState({ name: '', description: '', entrantCount: 50 });

  useEffect(() => {
    if (status === 'unauthenticated') router.push('/auth/signin');
    if (status === 'authenticated') {
      fetch('/api/draws')
        .then((r) => r.json())
        .then((d) => { setDraws(d.draws || []); setLoading(false); })
        .catch(() => setLoading(false));
    }
  }, [status, router]);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setCreating(true);
    const res = await fetch('/api/draws', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    setCreating(false);
    if (data.success) {
      setDraws([data.draw, ...draws]);
      setForm({ name: '', description: '', entrantCount: 50 });
    } else {
      alert(data.error || 'Failed to create draw');
    }
  }

  if (status === 'loading' || loading) {
    return (
      <div style={{ background: '#0D0D0D', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#888' }}>
        Loading...
      </div>
    );
  }

  return (
    <div style={{ background: '#0D0D0D', minHeight: '100vh', color: '#F5F5F5', fontFamily: 'Inter, sans-serif' }}>
      {/* Header */}
      <header style={{ padding: '20px 32px', borderBottom: '1px solid #222', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <span style={{ color: '#FF6B35', fontSize: 22, fontWeight: 900 }}>TigerDraw</span>
          <span style={{ color: '#555', fontSize: 13, marginLeft: 12 }}>Dashboard</span>
        </div>
        <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
          <span style={{ color: '#888', fontSize: 14 }}>{session?.user?.email}</span>
          <a href="/api/auth/signout" style={{ color: '#555', textDecoration: 'none', fontSize: 14 }}>Sign Out</a>
        </div>
      </header>

      <div style={{ padding: '40px 32px', maxWidth: 1100, margin: '0 auto' }}>
        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16, marginBottom: 48 }}>
          {[
            { label: 'Total Draws', value: draws.length, color: '#4fc3f7' },
            { label: 'Completed', value: draws.filter((d) => d.status === 'completed').length, color: '#66bb6a' },
            { label: 'Pending', value: draws.filter((d) => d.status === 'pending').length, color: '#ffa726' },
            { label: 'Free Draws Left', value: Math.max(0, 20 - draws.length), color: '#FF6B35' },
          ].map(({ label, value, color }) => (
            <div key={label} style={{ background: '#1A1A2E', padding: 24, borderRadius: 12 }}>
              <div style={{ color: '#888', fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>{label}</div>
              <div style={{ color, fontSize: 36, fontWeight: 800 }}>{value}</div>
            </div>
          ))}
        </div>

        {/* Create Draw */}
        <div style={{ background: '#1A1A2E', padding: 32, borderRadius: 16, marginBottom: 40 }}>
          <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 24 }}>Create New Draw</h2>
          <form onSubmit={handleCreate} style={{ display: 'grid', gap: 16, gridTemplateColumns: '1fr 1fr auto' }}>
            <div>
              <label style={{ display: 'block', color: '#888', fontSize: 13, marginBottom: 6 }}>Draw Name *</label>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="March Giveaway"
                required
                style={{ width: '100%', padding: '10px 14px', background: '#0D0D0D', border: '1px solid #333', borderRadius: 8, color: '#F5F5F5', fontSize: 14, boxSizing: 'border-box' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', color: '#888', fontSize: 13, marginBottom: 6 }}>Entrant Count *</label>
              <input
                type="number"
                min="2"
                value={form.entrantCount}
                onChange={(e) => setForm({ ...form, entrantCount: parseInt(e.target.value) })}
                required
                style={{ width: '100%', padding: '10px 14px', background: '#0D0D0D', border: '1px solid #333', borderRadius: 8, color: '#F5F5F5', fontSize: 14, boxSizing: 'border-box' }}
              />
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-end' }}>
              <button
                type="submit"
                disabled={creating}
                style={{ background: '#FF6B35', color: '#0D0D0D', padding: '10px 24px', borderRadius: 8, fontWeight: 700, border: 'none', cursor: creating ? 'not-allowed' : 'pointer', whiteSpace: 'nowrap', opacity: creating ? 0.7 : 1 }}
              >
                {creating ? 'Running...' : 'Run Draw 🎲'}
              </button>
            </div>
          </form>
        </div>

        {/* Draws List */}
        <div>
          <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 20 }}>Your Draws</h2>
          {draws.length === 0 ? (
            <p style={{ color: '#555', padding: '40px 0' }}>No draws yet. Create your first one above.</p>
          ) : (
            <div style={{ display: 'grid', gap: 12 }}>
              {draws.map((draw) => (
                <div key={draw.id} style={{ background: '#1A1A2E', padding: 20, borderRadius: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 16 }}>{draw.name}</div>
                    <div style={{ color: '#888', fontSize: 13, marginTop: 4 }}>
                      {draw.entrantCount} entrants &nbsp;·&nbsp; {new Date(draw.createdAt).toLocaleDateString('en-GB')}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                    {draw.status === 'completed' && draw.winnerIndex !== null && (
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ color: '#66bb6a', fontSize: 20, fontWeight: 800 }}>Winner #{draw.winnerIndex + 1}</div>
                        {draw.verificationUrl && (
                          <a href={draw.verificationUrl} target="_blank" rel="noreferrer" style={{ color: '#4fc3f7', fontSize: 12, textDecoration: 'none' }}>
                            🔗 Verify →
                          </a>
                        )}
                      </div>
                    )}
                    {draw.status === 'pending' && <span style={{ color: '#ffa726', fontSize: 13 }}>Running...</span>}
                    {draw.status === 'failed' && <span style={{ color: '#ef5350', fontSize: 13 }}>Failed</span>}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
