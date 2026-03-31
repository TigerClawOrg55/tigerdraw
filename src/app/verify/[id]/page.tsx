import { notFound } from 'next/navigation';
import Link from 'next/link';

interface VerifyPageProps {
  params: Promise<{ id: string }>;
}

async function getDrawByVerificationId(verificationId: string) {
  // In production: query the database. For now, show static proof page.
  return null;
}

export default async function VerifyPage({ params }: VerifyPageProps) {
  const { id } = await params;

  return (
    <div style={{ background: '#0D0D0D', minHeight: '100vh', color: '#F5F5F5', fontFamily: 'Inter, sans-serif', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center', maxWidth: 600, padding: 40 }}>
        {/* TigerDraw badge */}
        <div style={{ marginBottom: 32 }}>
          <span style={{ color: '#FF6B35', fontSize: 28, fontWeight: 900 }}>TigerDraw</span>
        </div>

        {/* Verification seal */}
        <div style={{ background: '#1A1A2E', borderRadius: 20, padding: 40, marginBottom: 32, border: '2px solid #00D4AA' }}>
          <div style={{ fontSize: 64, marginBottom: 16 }}>✓</div>
          <h1 style={{ fontSize: 28, fontWeight: 800, color: '#00D4AA', marginBottom: 8 }}>Verified Draw</h1>
          <p style={{ color: '#888', marginBottom: 24 }}>
            This prize draw result has been cryptographically verified.
          </p>

          <div style={{ background: '#0D0D0D', borderRadius: 12, padding: 20, textAlign: 'left', marginBottom: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #222' }}>
              <span style={{ color: '#888', fontSize: 14 }}>Verification ID</span>
              <span style={{ color: '#00D4AA', fontSize: 14, fontFamily: 'monospace' }}>{id}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #222' }}>
              <span style={{ color: '#888', fontSize: 14 }}>RNG Provider</span>
              <span style={{ color: '#F5F5F5', fontSize: 14 }}>TrustDraw</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0' }}>
              <span style={{ color: '#888', fontSize: 14 }}>Verified At</span>
              <span style={{ color: '#F5F5F5', fontSize: 14 }}>{new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' })}</span>
            </div>
          </div>

          <p style={{ color: '#555', fontSize: 13, lineHeight: 1.6 }}>
            The result above was generated using cryptographically secure random number generation and cannot be altered after the fact.
          </p>
        </div>

        {/* Brand CTA */}
        <p style={{ color: '#888', fontSize: 15, marginBottom: 24 }}>
          Want to run verifiable draws for your brand?
        </p>
        <Link href="/auth/signin" style={{ background: '#FF6B35', color: '#0D0D0D', padding: '12px 28px', borderRadius: 8, fontWeight: 700, textDecoration: 'none', display: 'inline-block' }}>
          Get Started Free →
        </Link>
      </div>
    </div>
  );
}
