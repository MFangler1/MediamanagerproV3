# AI campaign funnels — 30 December 2026

Approved Cloudflare custom domains:
- https://aivisibility.aiconsultancy.org.uk/
- https://aireadiness.aiconsultancy.org.uk/

Cloudflare Worker `mediamanagerpro-funnels`, active version e81420d6, routes the two exact hosts to approved GitHub-backed staging pages `ai-visibility-snapshot.html` and `ai-readiness-snapshot.html`. Worker source is versioned in `campaigns/cloudflare-worker.js` (dashboard deployment; no automatic worker-code deployment configured). Editing the two staging HTML pages updates campaign content without redeploying the Worker. Do not redirect those source paths to the custom domains.

Verified: both branded HTTPS pages loaded anonymously; logos/photos loaded; GROW and THRIVE links opened the appropriate V3 staging anchors; trial URL displayed for the software platform only. Existing assessment tools, production MediaManagerPro and AgencyPRO unchanged. No registration, purchase or email sent. Both pages are noindex with review notices.

Pending before marketing: confirm £99/£199 managed scope and actual 14-day platform trial duration, test full customer journey safely, approve V3 production deployment, update the Worker origin and verify all links, remove review-only warnings and noindex when authorised, and add the relevant campaign link to each report delivery workflow only after approval. Do not expose assessment/report on campaign pages.
