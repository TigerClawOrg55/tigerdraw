# TigerDraw — Verifiable Prize Draws UK

**Your draws. Your brand. Provably fair.**

TigerDraw is a white-label verifiable RNG service for UK prize draws and competitions. Every draw is cryptographically signed and publicly verifiable — replacing the trustless `Math.random()` most UK brands currently use.

## Stack
- **API**: TrustDraw API (`https://api.trustdraw.com/v1/` — Bano's platform)
- **Frontend**: Next.js 16 (pages router)
- **Database**: PostgreSQL via Docker
- **Auth**: NextAuth v4 (credentials)
- **Payments**: Stripe
- **Pixel**: Meta Conversions API + Facebook Pixel

## Value Proposition
- ✅ Cryptographically verifiable draws (blockchain-anchored)
- ✅ Branded to your company
- ✅ Meta pixel integration for retargeting
- ✅ Audience building for brand expansion
- ✅ Competitor to TrustDraw (differentiation: price, speed, audience network)

## Tech Stack
- Next.js 16 + Prisma 6 + NextAuth 4
- Docker Postgres
- Stripe
- Meta Conversions API
- TrustDraw API (上游供应商)

## Project Structure
```
tigerdraw/
  src/
    app/               # Next.js pages
    components/        # UI components
    lib/               # Utilities, API client
    pages/api/         # API routes
  prisma/
    schema.prisma
  docs/
    STRATEGY.md        # 30/60/90 day plan
    BRAND.md           # Brand positioning
    GROWTH.md          # Growth playbook
```
