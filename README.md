# Website QA, Mobile Overflow & Console Error Auditor

Catch broken layouts, JavaScript console exceptions, missing images, and mobile horizontal overflow across dozens of landing pages automatically in **real Chromium** (`1280px` desktop + `390px` mobile) — built for web agencies, CI/CD release checks, and AI coding agents.

## What each audit checks
- **Desktop (`1280px`) & Mobile (`390px`) horizontal overflow** in pixels
- **Uncaught JavaScript exceptions & console errors**
- **Broken images (`naturalWidth === 0`) & failed network assets**
- **SEO & Accessibility signals:** missing titles, meta descriptions, alt attributes, heading hierarchy & WCAG checks

## Example Input
```json
{
  "urls": [
    "https://example.com",
    "https://example.com/pricing"
  ]
}
```

Runs on the Shotmint web audit API, by Creasework. Questions: open an issue on the Issues tab.
