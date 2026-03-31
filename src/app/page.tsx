import Link from 'next/link';
import DrawDemoButton from '@/components/DrawDemoButton';

export default function HomePage() {
  return (
    <div style={{ background: '#0D0D0D', minHeight: '100vh', color: '#F5F5F5', fontFamily: 'Inter, sans-serif' }}>
      {/* Hero */}
      <section style={{ padding: '80px 24px', textAlign: 'center', maxWidth: 800, margin: '0 auto' }}>
        <div style={{ display: 'inline-block', background: '#FF6B35', color: '#0D0D0D', padding: '6px 16px', borderRadius: 20, fontSize: 13, fontWeight: 700, marginBottom: 24, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Provably Fair Prize Draws
        </div>
        <h1 style={{ fontSize: 56, fontWeight: 800, lineHeight: 1.1, marginBottom: 24, color: '#F5F5F5' }}>
          Your Draw.<br />
          <span style={{ color: '#FF6B35' }}>Our Proof.</span><br />
          Their Trust.
        </h1>
        <p style={{ fontSize: 20, color: '#aaa', lineHeight: 1.6, marginBottom: 40 }}>
          Every prize draw your brand runs — publicly verifiable in seconds.
          No more questions about fairness. No more "trust us."
          Cryptographic proof, embedded pixel tracking, and zero friction.
        </p>
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/auth/signin" style={{ background: '#FF6B35', color: '#0D0D0D', padding: '14px 32px', borderRadius: 8, fontWeight: 700, textDecoration: 'none', fontSize: 16 }}>
            Start Free — No Card Needed
          </Link>
          <Link href="#demo" style={{ background: 'transparent', color: '#F5F5F5', padding: '14px 32px', borderRadius: 8, fontWeight: 700, textDecoration: 'none', fontSize: 16, border: '2px solid #333' }}>
            See Live Demo
          </Link>
        </div>
      </section>

      {/* Problem */}
      <section style={{ padding: '80px 24px', background: '#1A1A2E' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <h2 style={{ fontSize: 36, fontWeight: 800, marginBottom: 16 }}>The Problem With Prize Draws</h2>
          <p style={{ color: '#aaa', fontSize: 18, marginBottom: 40 }}>
            Almost every UK brand runs prize draws using Google Sheets, Excel, or a basic random number generator.
            All of them are <strong style={{ color: '#F5F5F5' }}>provably easy to manipulate</strong>.
          </p>
          <div style={{ display: 'grid', gap: 16 }}>
            {[
              { icon: '⚠️', title: 'No Audit Trail', desc: 'Anyone can change a cell and nobody would know.' },
              { icon: '📉', title: 'Declining Trust', desc: 'Customers are more savvy. They ask questions.' },
              { icon: '🔁', title: 'Manual & Slow', desc: 'Export, count, pick, screenshot — 10 minutes per draw.' },
            ].map(({ icon, title, desc }) => (
              <div key={title} style={{ background: '#0D0D0D', padding: 24, borderRadius: 12, display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                <span style={{ fontSize: 28 }}>{icon}</span>
                <div>
                  <h3 style={{ margin: '0 0 4px', fontSize: 18, fontWeight: 700 }}>{title}</h3>
                  <p style={{ margin: 0, color: '#aaa', fontSize: 15 }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Demo */}
      <section id="demo" style={{ padding: '80px 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <h2 style={{ fontSize: 36, fontWeight: 800, marginBottom: 16 }}>Live Demo — Pick a Number 1–100</h2>
          <p style={{ color: '#aaa', marginBottom: 32 }}>Powered by TrustDraw. Each result is signed and publicly verifiable.</p>
          <DrawDemoButton />
          <p style={{ color: '#555', fontSize: 13, marginTop: 16 }}>
            Try it 3 times. Every result is different and independently verifiable.
          </p>
        </div>
      </section>

      {/* How It Works */}
      <section style={{ padding: '80px 24px', background: '#1A1A2E' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: 36, fontWeight: 800, marginBottom: 48 }}>How TigerDraw Works</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 32 }}>
            {[
              { step: '01', title: 'Create Your Draw', desc: 'Set the name, describe the prize, and upload your entrant list (or add manually).' },
              { step: '02', title: 'We Pick Verifiably', desc: 'Our RNG calls TrustDraw — a cryptographic random number is generated and signed.' },
              { step: '03', title: 'Share Verification', desc: 'Your winners get a verification link. They can check the result themselves.' },
              { step: '04', title: 'Pixel Fires', desc: 'Every verification view is a tracked Meta event — building your retargeting audience.' },
            ].map(({ step, title, desc }) => (
              <div key={step} style={{ textAlign: 'left' }}>
                <div style={{ fontSize: 48, fontWeight: 900, color: '#FF6B35', lineHeight: 1 }}>{step}</div>
                <h3 style={{ fontSize: 18, fontWeight: 700, margin: '12px 0 8px' }}>{title}</h3>
                <p style={{ color: '#aaa', fontSize: 14, lineHeight: 1.6, margin: 0 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section style={{ padding: '80px 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: 700, margin: '0 auto' }}>
          <p style={{ color: '#FF6B35', fontWeight: 700, fontSize: 14, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 16 }}>Early Brands</p>
          <h2 style={{ fontSize: 32, fontWeight: 800, marginBottom: 16 }}>Join UK Brands Already Running Verifiable Draws</h2>
          <p style={{ color: '#aaa', marginBottom: 40 }}>
            From gym memberships to supplement boxes — brands using TigerDraw are building trust and retargeting audiences simultaneously.
          </p>
          <Link href="/auth/signin" style={{ background: '#FF6B35', color: '#0D0D0D', padding: '14px 32px', borderRadius: 8, fontWeight: 700, textDecoration: 'none', fontSize: 16, display: 'inline-block' }}>
            Create Free Account
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '32px 24px', borderTop: '1px solid #222', textAlign: 'center', color: '#555', fontSize: 13 }}>
        <p style={{ margin: 0 }}>
          TigerDraw — Verifiable Prize Draws for UK Brands &nbsp;|&nbsp;
          <Link href="/pricing" style={{ color: '#FF6B35', textDecoration: 'none' }}>Pricing</Link>
        </p>
      </footer>
    </div>
  );
}
