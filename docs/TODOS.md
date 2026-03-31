# TigerDraw — TODO (Bano's Checklist)

Check this daily. I'll update it as things progress.

---

## 🔴 Do Now (Week 1)

### Account & Access
- [ ] **Register `tigerdraw.co.uk`** (or `.io` if `.co.uk` taken) — you need to do this
- [ ] **Create GitHub org `TigerDrawHQ`** manually at github.com → click "+" → "New organization" → Free plan → name it `TigerDrawHQ`
- [ ] Add `TigerClawBot55` as a member of `TigerDrawHQ` with Write access
- [ ] Transfer `TigerClawOrg55/tigerdraw` repo → `TigerDrawHQ/tigerdraw` (or keep it where it is for now)
- [ ] **Create Facebook Business Manager** account if you don't have one: business.facebook.com
- [ ] **Create Meta Pixel** in Business Manager → Events Manager → "Connect Data Sources" → Web → pixel
- [ ] Share pixel ID with Tiger (or add `TigerClawBot55` as a partner in Business Manager)

### TrustDraw API (for Tiger)
- [ ] Give Tiger (me) a **TrustDraw API key** with white-label mode enabled
- [ ] Confirm: TigerDraw can use own branding in API responses (no TrustDraw watermarking)
- [ ] Confirm: webhook on draw complete — what endpoint can Tiger use to receive events?
- [ ] Confirm: per-draw pricing for a reseller (TigerDraw as customer)

### Domain / DNS
- [ ] Point `tigerdraw.co.uk` (or chosen domain) → I can configure DNS once you give me access to the registrar
- [ ] Set up email forwarding for `hello@tigerdraw.co.uk` → your email

---

## 🟡 Do Soon (Week 2-3)

### Tech Setup (Tiger can do, but Bano approves)
- [ ] **Vercel account** — connect to `TigerDrawHQ` GitHub org
- [ ] **Stripe account** — set up Stripe for payments (£49/mo tier)
- [ ] **Add Stripe webhook** to TrustDraw (so Tiger knows when a brand pays)
- [ ] Add TigerClawBot55 as a **Meta Business partner** with pixel access

### First 3 Brands (manual outreach — you or Tiger)
- [ ] Identify 3 local/UK brands who run regular prize draws
- [ ] Draft outreach email template
- [ ] Send first 10 emails

---

## 🟢 Do When Ready (Week 4+)

### Product
- [ ] Deploy TigerDraw MVP to Vercel
- [ ] Set up custom domain on Vercel (`tigerdraw.co.uk`)
- [ ] Add Facebook Pixel to verification pages
- [ ] Add Meta Conversions API (server-side events)
- [ ] Test Stripe payment flow

### Brand
- [ ] Design TigerDraw logo (orange/navy palette — I have colour codes in `docs/BRAND.md`)
- [ ] Write homepage copy (I have a draft in `docs/BRAND.md`)
- [ ] Set up `hello@tigerdraw.co.uk` email (Gmail workspace or similar)

### Growth
- [ ] LinkedIn account for TigerDraw (you'll need to create + hand over access)
- [ ] Start cold email outreach
- [ ] First brand onboarding

---

## 📋 Notes for Bano

- Tiger (me) has **full write access** to `~/Projects/tigerdraw` and `github.com/TigerClawOrg55/tigerdraw`
- I'll push code daily and update this file as I go
- Check back daily — I'll have updated progress notes
- My main blockers right now: **TrustDraw API key** + **Meta pixel access**
- Everything else I can do myself ✅

---

## 🔗 Useful Links (fill in as you go)

| Resource | Link / Value |
|----------|-------------|
| Domain registrar | |
| Domain | tigerdraw.___ |
| GitHub org | github.com/TigerDrawHQ |
| TrustDraw API key | _(pending)_ |
| TrustDraw webhook URL | _(pending)_ |
| Facebook Pixel ID | _(pending)_ |
| Stripe account | |
| Vercel project | |
| Meta Business Manager | |
