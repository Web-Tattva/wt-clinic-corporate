# wt-clinic-corporate

Web Tattva foundation template for **Clinics, Salons & Appointment Businesses** in the **Corporate Trust** style.

- **Demo niche:** Sahyadri Multispeciality Hospital (Deccan Gymkhana, Pune, INR tariffs)
- **Signature moment:** 24×7 emergency number bar, accreditation badges (`CertificationsStrip`), departments grid, interactive Doctor Finder (`DoctorFinder`), `CountUp` stat counters, and empanelled TPA/partner logos (`ClientLogos`)
- **Family UI blocks:** `OpenNow` live status, `StickyBookBar`, 5-step `BookingFlow` + `SlotPicker`, `TeamSection` / `DoctorFinder`, `PackagesSection`, `PaymentsRow`, `ResultsSection` with medical-compliance before/after toggle, `GalleryGrid` with lightbox

## Screenshots

### Desktop (1440×900)
![Desktop view](docs/screenshots/desktop.png)

### Mobile (360×800)
![Mobile view](docs/screenshots/mobile.png)

### Key Interaction (5-Step Appointment Booking Flow)
![Booking flow interaction](docs/screenshots/interaction.png)

## Quick start

```bash
pnpm install
pnpm dev          # local dev server
pnpm check        # validate + lint + typecheck
pnpm build        # validate + static export to out/
pnpm preview      # serve out/ locally
```

## Adapting to a new niche

1. Edit `content/site.json`, `content/legal.json`, and `data/*.json` (see `CLAUDE.md` for the full schema & file table).
2. Switch colour preset in `content/site.json` (`theme.colorPreset`: `navy` | `teal` | `maroon`) and font pairing in `src/theme/fonts.ts` (`corporate` | `classic`).
3. Replace images in `public/images/` and run `pnpm images` to optimise to WebP.
4. Run `pnpm check && pnpm build`.
