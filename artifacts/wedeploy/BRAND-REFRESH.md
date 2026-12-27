# Wedeploy shared brand design

Approved direction (23 December 2026): use the mockup's bold geometric type and asymmetrical photography, and prioritize employer enquiries and candidate registration. The public website uses the same brand system regardless of page type.

- Logo update (27 December 2026): use the approved shared Wedeploy/Werecruit family artwork (lowercase cream `we`, blue `deploy`). The transparent wordmark is extracted from the approved horizontal banner. Use the cream W / blue D monogram for browser and touch icons. The existing 27 December social preview already uses the new wordmark and remains unchanged.
- `src/brand-system.css` is the authoritative brand layer: frame, spacing, color, typography, button, card, vacancy and contact tokens. Legacy page CSS is retained for existing structural layouts during the transition; the old homepage-specific stylesheet is no longer imported.
- Homepage hero and vision keep their signature shapes. Content pages use a shared right-hand image and light intro, with compact reading and direct layouts. All photos are context-led, existing documented stock illustrations; the consultant portrait is real and is used in contact rather than the homepage hero.
- One primary and one secondary action per page intro. Existing routes, form submission, CV handling, privacy consent, opportunity publication gates and private work-profile test remain intact. Profiles shown on home are limited to three; no fabricated placeholder profiles. Vacancies are only shown if open; otherwise use open registration.
- Before production release, test real preview at 360, 390, 768, 1024 and 1440px, both contact roles and valid file uploads (using authorized test submissions), all opportunities and SEO route preservation. Confirm visual direction with Nicky first. No production deployment by this branch.

Design review: Wedeploy schrijfstyle and Unslop by Damir Sokolovsky (@heydamir), CC BY 4.0.
