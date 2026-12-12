# PE-MEDIA-01 — Media Architecture (V1.10.0)
- Approved public website images only. Blob store public, not a confidential document repository. Never upload private records here.
- Source bytes remain intact and available locally; no destructive migration.
- Build prepares PNG originals from legacy source segments, generates responsive WebP derivatives (640/1280/1920 maximum, no upscaling), and uploads content-addressed files to the connected Blob store using server-only credentials.
- Stable hash paths and existing-object lookup avoid duplicate uploads; never log credentials. On CDN failure keep local assets and record the fallback.
- Hero loads first scene with high priority and subsequent scenes progressively. Explorer displays previews; opening original preserves full resolution. Existing editorial and navigation design unchanged.
- Verify deployment logs for MEDIA REPORT, then test visual fidelity and actual performance on desktop/mobile. Billing and quotas are account-specific; dashboard verification required. No production release without preview validation.
- No administrative upload endpoint exposed. Media Manager is a separate optional scope.
