# TigerDraw — Growth Playbook

## Week 1-2: Scoping & Setup

### Priority Actions
- [ ] Register domain: `tigerdraw.co.uk` (or `.io` if taken)
- [ ] Set up GitHub org: `TigerDrawHQ` (separate from TigerClawOrg55)
- [ ] Initialize Next.js 16 app in `~/Projects/tigerdraw`
- [ ] Get TrustDraw API credentials from Bano
- [ ] Set up Facebook Business Manager + Pixel
- [ ] Set up Meta Conversions API (server-side events)
- [ ] Configure Stripe (free tier = no payment, paid tier = £49/mo)
- [ ] Deploy to Vercel (free tier足够 for MVP)

### First Landing Page
Hero section only:
- Headline: "Stop Using Google RNG for Your Prize Draws"
- Sub: "TigerDraw makes every prize draw publicly verifiable in seconds."
- CTA: "Start Free Trial" → email capture
- Live demo: click a button, get a random number, see verification hash

---

## Week 3-4: First 3 Brands (Manual Onboard)

### Target List
1. A gym chain (CrossFit boxes, boutique studios)
2. A supplement brand (sports nutrition, UK-based)
3. An e-commerce brand (fashion, homeware, beauty)

### Outreach Script (Email)
**Subject**: Quick question about your weekly prize draw

Hi [Name],

I noticed [Brand] runs [weekly/monthly] prize draws for customers — how do you pick the winner?

Most brands use Google Sheets `RAND()` or `Math.random()` — honestly, it's trivially easy to manipulate and customers are increasingly savvy about it.

TigerDraw makes every draw publicly verifiable — cryptographically signed, publicly auditable, takes 2 minutes to set up.

Would you be open to a 10-minute call this week? Happy to do a live demo.

Cheers,  
[TigerDraw]

### Onboarding Process
1. Email → call → demo
2. Create branded draw page for them (manual, not self-serve yet)
3. Add their pixel to verification page
4. Track results: entrants, completions, verification views
5. Ask for case study quote + testimonial

---

## Week 5-8: Productise & Automate

### Self-Serve Dashboard
- [ ] Brand signs up → creates account
- [ ] Uploads entrant list (CSV or API)
- [ ] Picks draw date/time
- [ ] Embeds pixel code on their site
- [ ] Draw runs automatically via TrustDraw API
- [ ] Verification page auto-generated

### Stripe Integration
- Free tier: 20 draws/month
- Paid tier: £49/month unlimited draws
- Add card upfront (no charge until trial ends)

### Cold Outreach Scale
- Build list of 200 UK brands with prize draws (Crunchbase, LinkedIn Sales Navigator)
- Send 20 emails/day
- Target: 2 demos booked per week

---

## Week 9-12: Retargeting Engine

### Pixel Audiences to Build
1. **All draw participants** (lowest funnel — purchased)
2. **Verification page viewers** (mid funnel — engaged)
3. **Landing page visitors** (top funnel — aware)

### Retargeting Sequences
**For TigerDraw brand ads:**
- Target: Verification page viewers → "TigerDraw — Used by [Brand]" ads
- Lookalike: 1% of UK → prospects

**For brand client ads (selling feature):**
- Offer pixel audience as add-on: "Want to retarget everyone who's ever entered a verified prize draw?"
- Extra £100/month for audience access

### Case Study Engine
- Every brand that completes 10 draws → case study
- Case study → LinkedIn post → engagement
- LinkedIn posts → organic traffic → inbound leads

---

## Outreach Templates

### LinkedIn DM (Week 5+)
Hey [Name] — love what [Brand] is doing with their community engagement.

Quick Q: do you run prize draws for customers? If so, how do you pick winners?

We just helped [Similar Brand] make their draws publicly verifiable — 3x engagement increase. Would be happy to share how if relevant.

[Link]

### Follow-up (3 days after no reply)
Hey [Name] — just following up on my note below.

No pressure at all, but I thought [Recent Post by Brand] was a great example of community work.

If you ever want to chat about making your draws more transparent, my inbox's open: [email]

Cheers

---

## Metrics to Track

| Metric | Week 4 | Week 8 | Week 12 |
|--------|--------|--------|---------|
| Brands in pipeline | 5 | 15 | 30 |
| Paying brands | 0 | 2 | 8 |
| Total draws | 3 | 30 | 150 |
| Pixel audience size | 200 | 2,000 | 10,000 |
| Demo conversion rate | 20% | 15% | 12% |
| Inbound leads | 1 | 5 | 15 |

---

## The One Metric That Matters

**Draws completed per month** — because:
- Each draw = a new pixel event batch
- Each draw = potential case study
- Each draw = revenue (if paying brand)
- Each draw = proof the product works

Everything else ladders from this.
