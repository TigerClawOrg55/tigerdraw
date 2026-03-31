# TigerDraw — 30/60/90 Day Growth Strategy

## The Opportunity
UK prize draws and competitions are a £2B+ annual market (gyms, supplement brands, iGaming, e-commerce). Every brand uses client-side RNGs (`Math.random()`, Google Sheets `RAND()`) — none are verifiable. TigerDraw is the first white-label, cryptographically verifiable alternative.

The moment we plant a pixel on draw completion, every participant becomes a tracked Meta audience member. A brand with 5,000 monthly entrants = 5,000 targeted pixel events/month = cheap, high-intent retargeting data.

---

## 30 Days — Foundations

### Product
- [ ] Stand up Next.js app with TigerDraw branding (not TrustDraw)
- [ ] Integrate TrustDraw API as upstream RNG provider
- [ ] Add Facebook Pixel on `/draw/[id]/verify` page
- [ ] Stripe integration for paid draws (optional: free tier)
- [ ] Add Meta Conversions API for server-side pixel events
- [ ] Branded verification page per draw (shareable, public)

### Positioning
- [ ] Domain: `tigerdraw.co.uk` (or similar)
- [ ] Logo + brand colours (distinct from TrustDraw — power/speed vs trust/blue)
- [ ] Landing page: "Provably Fair Prize Draws — Replace Google RNG"
- [ ] Case study template (for prospective brands)

### First Customers (friends/family network)
- [ ] Identify 3-5 local businesses who run regular prize draws
- [ ] Offer free 3-month trial in exchange for testimonial + case study
- [ ] Onboard manually, not self-serve yet

### Meta Pixel Setup
- [ ] Pixel on: page_view, draw_created, draw_completed, verification_viewed
- [ ] Custom audience: people who viewed a draw verification page
- [ ] Lookalike audience: 1% of UK based on draw completers

---

## 60 Days — Traction

### Get 5 Anchor Brands
Target verticals:
1. **Gym chains** (weekly会员抽奖)
2. **Supplement brands** (monthly product draws for email capture)
3. **iGaming affiliates** (casino bonus draws — high frequency)
4. **E-commerce** (orderConfirmation draws)
5. **Lottery alternativess** (charity raffles)

Offer:
- First 3 months free
- Then £49/month per brand (unlimited draws)
- Custom subdomain: `draws.theirdomain.com`

### Revenue
- £0 month 1-3 (proof of concept)
- Target: 5 paying brands by day 90 at £49/mo = £245/month

### Content / Outreach
- Cold outreach to 50 brands per week via email + LinkedIn
- Value prop: "Your customers don't trust your random draw. Fix it in 5 minutes."
- Case study from first 3 brands

### Pixel Audiences
- Segment audiences by: industry, draw frequency, avg entrants
- Retarget: draw completers → brand's own products
- TigerDraw brand awareness ads using accumulated pixel data

---

## 90 Days — Scale

### Product
- [ ] Self-serve dashboard (brand self-onboards, creates draws, embeds pixel)
- [ ] API access for tech brands (REST + webhook on draw complete)
- [ ] White-label embeddable widget (`<tiger-draw id="xxx">`)
- [ ] Multi-currency support (GBP £, EUR €, USD $)

### Revenue
- Target: 15 paying brands
- MRR: £735/month
- Annual: £8,820/year

### Pixel Network Effect
Once 15 brands are running draws:
- Approx 30,000-50,000 monthly tracked draw events
- TigerDraw audience: people who have participated in ANY brand's verified draw
- This is a unique audience no competitor can replicate
- Sell audience segments to brands OR use for TigerDraw brand ads

### Brand Advertising Insert
Negotiate with top 3 brands:
- "Powered by TigerDraw" badge
- Brand mention in TigerDraw marketing ("Trusted by [Brand]")
- Co-marketing budget: brand pays £200/mo for TigerDraw to feature them in pixel-matched Meta ads

---

## The Flywheel

```
Brand runs draw on TigerDraw
        ↓
Participants enter (pixel fires)
        ↓
Meta audience grows (draw completers)
        ↓
Retarget brand's products OR TigerDraw brand ads
        ↓
New brands discover TigerDraw via ads
        ↓
More brands → more draws → larger audience
        ↓
Audience data becomes TigerDraw's secondary moat
```

---

## KPIs

| Metric | Day 30 | Day 60 | Day 90 |
|--------|--------|--------|--------|
| Brands onboarded | 3 | 5 | 15 |
| Monthly draws | 10 | 30 | 100 |
| Pixel audience | 500 | 3,000 | 15,000 |
| MRR | £0 | £98 | £735 |
| Avg draw entrants | 200 | 500 | 2,000 |

---

## Why This Wins

1. **Trust gap closed**: cryptographically verifiable draws = brand trust
2. **Audience moat**: pixel audience compounds, competitors can't replicate
3. **Network effect**: more brands → more data → better targeting → more brands
4. **Low CAC**: Meta ads to existing audiences are cheap; word of mouth from brands
5. **Fast wedge**: 5-minute API integration, no compliance overhead for draws

---

## What I Need From TrustDraw (Bano)

- Reliable API with 99.9% uptime SLA
- Competitive per-draw pricing (or revenue share)
- Dashboard access for me to manage my brand clients
- White-label API responses (remove TrustDraw branding)
- Webhook on draw completion I can pipe to my own DB

---

## What TigerDraw Offers TrustDraw Back

- Volume: 100s-1000s of draws/month (large customer acquisition channel)
- Credibility: case studies proving the market wants verifiable RNG
- Data: aggregated learnings on what competition brands want
- Revenue: referral fee or revenue share
