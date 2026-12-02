---
description: Every URL on an English course site was stuck in "needs improvement" for Core Web Vitals. Now 168 URLs are good on mobile and desktop, and they stayed green after the site was rebuilt.
role: SEO & WordPress
---

Every URL on this course site was stuck in "needs improvement" for Core Web Vitals. The first guess was too much CSS. It wasn't.

There were three real causes. The main image at the top of each page was lazy-loaded, so it loaded last. Some images were huge PNGs with no lighter version. And the styles were split across many files. I fixed those three first.

Then I moved the whole site to a lighter theme built with native blocks. I tested it on a private staging copy before it went live. URLs, forms and popups kept working, and I put back the FAQ structured data that had gone missing.

The result in Search Console: 168 good URLs, 0 need improvement, 0 poor, on mobile and desktop.

## What the images show

### 1. Cover
The mobile Core Web Vitals report from Search Console. The orange line is URLs that "need improvement" and the green line is "good" URLs. Orange sits at around 170 URLs until mid-October, then green takes over.

### 2. Overview
The period is September to November 2026. The work had four steps: Audit, Fix, Rebuild, Verify.

### 3. The problem
The first guess was too much CSS, and it was wrong. The audit found four real causes. The main image at the top of each page was lazy-loaded, so it loaded last. Some images were huge PNGs with no lighter version. Styles were split across many files. And old page-builder blocks shipped CSS that was never used.

The goal: a site that's fast for real visitors on a phone, and stays fast after a redesign.

### 4. Fix first, then rebuild
The speed fixes went live first. Only then did I move to a lighter theme. The site was rebuilt with native blocks and tested on a private staging copy first. URLs, forms and popups kept working, and the FAQ structured data that had gone missing was put back.

The order was on purpose. If the numbers changed, I could tell which step caused it.

### 5. Core Web Vitals
The Search Console Core Web Vitals report for mobile and desktop, September 3 to November 30, 2026. Red is poor, orange is needs improvement, green is good.

Desktop turned green around October 14. Mobile flipped back and forth in mid-October. That's normal: Google uses the last 28 days of real-visitor data, so the numbers wobble near the threshold. From late October mobile stayed green, and it kept green after the theme switch.

The numbers as of November 30: 168 good, 0 need improvement, 0 poor.

### 6. Closing
Every number here comes from Search Console screenshots. I hid the site name on purpose.
