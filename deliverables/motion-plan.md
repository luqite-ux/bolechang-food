# Motion Plan — Guangdong Lvye Food Technology Co., Ltd. (BOLECHANG)

## 1. Selected Motion Scenarios (4 Core Roles)
1. **Narrative / Hero Entrance (`original-hero-motion`)**: Staggered above-the-fold typography & CTA reveal on pure first-paint readability (`opacity: 1` fallback, zero blocking preloader), paired with smooth crossfade hero slides with per-slide layout polarity.
2. **Product Discovery Rail (`original-rail-motion`)**: Horizontal stepped product showcase rail on homepage with prev/next controls, pause on hover/focus, and full touch swipe support on 390px mobile.
3. **Capability & Trust Bento (`original-why-us-bento`)**: 5-panel interactive Bento showcase highlighting 30,000 m² facility, 100k cases/month capacity, 15-day lead time, OEM/ODM packaging design, and 7+ export markets with subtle lift & surface transitions.
4. **Certificates & Partner Proof (`original-certificate-motion` + `original-ticker-motion`)**: Vertical certificate stepped carousel keeping full portrait certificate ratios uncropped, plus pausable retail partner ticker (`7-Eleven`, `Big C`, `AEON`, `Yonghui`, etc.).

## 2. External Fresh Candidates Evaluated (2 Candidates)
- **Candidate A (Motion UI — Editorial Reveal with Clip-Path Mask)**: Evaluated for factory gallery; adopted subtle `transform + opacity` (`24px`, `560ms`, `cubic-bezier(0.22, 1, 0.36, 1)`) for GPU stability on mobile; full clip-path mask deferred to avoid low-end mobile jank.
- **Candidate B (Motion Examples — Magnetic Floating CTA)**: Evaluated for RFQ buttons; rejected to keep B2B procurement controls grounded, predictable, and WCAG-friendly; replaced with crisp directional arrow nudge (`4px` horizontal shift, `180ms`).

## 3. Viewport Lifecycle & Accessibility Contract (`VIS-MOTION-NO-PREMATURE-COMPLETION`)
- Every major section and repeated card collection triggers on true IntersectionObserver viewport entry (`once: true` locked only after real entry).
- Strictly zero global timeout fallback that prematurely marks below-the-fold sections as `revealed`/`completed`.
- All transitions specify explicit properties (`transform`, `opacity`, `border-color`, `box-shadow`); never `transition: all`.
- Full `@media (prefers-reduced-motion: reduce)` support: instant static visibility, paused tickers/carousels, zero parallax.
- Desktop (1440×900) & Mobile (390×844): verified per-route scroll lifecycle.
