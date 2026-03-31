'use client';
import { useState } from 'react';

export default function DrawDemoButton() {
  const [loading, setLoading] = useState(false);

  async function handleDemo() {
    setLoading(true);
    try {
      const res = await fetch('/api/demo/draw', { method: 'POST' });
      const data = await res.json();
      if (data.success) {
        alert(`🎉 Winner: Entrant #${data.draw.result}\n\nVerification: ${data.draw.verificationUrl}`);
      } else {
        alert('Demo failed — make sure TrustDraw API is running at localhost:3001');
      }
    } catch {
      alert('Demo failed — could not reach API');
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={handleDemo}
      disabled={loading}
      style={{
        background: '#FF6B35',
        color: '#0D0D0D',
        padding: '14px 32px',
        borderRadius: 8,
        fontWeight: 700,
        fontSize: 16,
        border: 'none',
        cursor: loading ? 'not-allowed' : 'pointer',
        opacity: loading ? 0.7 : 1,
      }}
    >
      {loading ? 'Generating...' : '🎲 Pick a Random Number (1–100)'}
    </button>
  );
}
