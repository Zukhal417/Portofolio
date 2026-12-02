---
title: Course Site Technical SEO
description: Every URL on this course site was stuck in "needs improvement" for Core Web Vitals. Now 168 URLs are good on mobile and desktop, and they stayed green after the site was rebuilt.
role: SEO & WordPress
---

Every URL on this course site was stuck in "needs improvement" for Core Web Vitals. The first guess was too much CSS. That was wrong.

There were three real causes. The main image at the top of each page was lazy-loaded, so it loaded last. Some images were huge PNGs with no lighter version. And the styles were split across many files. I fixed those three first.

Then I moved the whole site to a lighter theme with native blocks. I tested it on a private staging copy before it went live. URLs, forms and popups kept working, and I put back the FAQ structured data that had gone missing.

The result in Search Console: 168 good URLs, 0 need improvement, 0 poor, on mobile and desktop.

## What the images show

### 1. Cover
The mobile Core Web Vitals report from Search Console. Until mid-October, about 170 URLs were still "needs improvement". After that, all of them moved to "good".

### 2. Overview
The period is September to November 2026, and the data comes from Search Console. The work had five steps: Audit, Fix, Rebuild, Verify, Learn.

### 3. The problem
The first guess was too much CSS, and it was wrong. The audit found four real causes. The main image at the top of each page was lazy-loaded, so it loaded last. Some images were huge PNGs with no lighter version. Styles were split across many files. And old page-builder blocks shipped CSS that was never used.

The goal: a site that's fast for real visitors on a phone, and stays fast after a redesign.

### 4. Speed fixes first
These three fixes went live before the redesign, so their effect could be read on its own. The first image is no longer lazy-loaded. Images got a WebP version, and older browsers still get the original file. Styles were combined into just a few files.

After each change, I checked the key pages one by one so nothing broke. Then I waited for real-visitor data to show up in Search Console.

### 5. Rebuild, same URLs
I moved the site to a lighter theme with native blocks. Everything was tested on a private staging copy first, then moved to production.

After the switch, every old URL still opens, the forms still save every entry, and I put back the FAQ structured data that had gone missing.

### 6. Core Web Vitals
The Search Console Core Web Vitals report for mobile and desktop, September 3 to November 30, 2026.

Desktop turned good around October 14. Mobile flipped back and forth in mid-October. That's normal: Google uses the last 28 days of real-visitor data, so the numbers wobble near the threshold. From late October, mobile stayed good, and it stayed good after the theme switch.

As of November 30: 168 good, 0 need improvement, 0 poor.

### 7. What I learned
I noted three things for the next site. Find the real cause before fixing the obvious one. Ship speed fixes before a redesign, so each change can be measured. Core Web Vitals use 28 days of real visits, so results show up late.

What I still watch: new images stay light, and the report gets checked again after every big batch of new content.

### 8. Closing
Every number here comes from Search Console screenshots. I hid the site name on purpose.
