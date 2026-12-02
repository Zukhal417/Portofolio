---
description: Every URL on an English course site was stuck in "needs improvement" for Core Web Vitals. Now 168 URLs are good on mobile and desktop, and they stayed green after the site was rebuilt.
role: SEO & WordPress
---

The first guess, "too much CSS", was wrong. The real causes: the main image at the top of each page was lazy-loaded so it loaded last, some images were huge PNGs with no lighter version, and styles were split across many files. I fixed those first.

Then I moved the whole site to a lighter theme with native blocks. It was tested on a private staging copy before it went live. URLs, forms and popups kept working, and the FAQ structured data the new layout had dropped was put back. The result in Search Console: 0 poor URLs, 0 need improvement, 168 good, on mobile and desktop.

## What the images show

### 1. Cover
The project title next to a slice of the Core Web Vitals report (mobile) from Search Console. The orange line is URLs that "need improvement" and the green line is "good" URLs. Orange sits at around 170 URLs until mid-October, then green takes over.

### 2. Overview
The project in one sentence, the category, my role, the period (Sep – Nov 2026) and the data source. The four steps are Audit, Fix, Rebuild, Verify.

### 3. Problem statement
The note on the top right says the first guess, "too much CSS", was wrong. The left card lists the real causes found in the audit: the main image at the top of each page was lazy-loaded so it loaded last, some images were huge PNGs with no lighter version, styles were split across many files, and old page-builder blocks shipped CSS that was never used. The dark card is the goal: fast for real visitors on a phone, and still fast after a redesign.

### 4. Fix first, then rebuild
Left is the list of speed fixes that went live first. Right is the move to a lighter theme: rebuilt with native blocks, tested on a private staging copy first, URLs, forms and popups kept working, and the FAQ structured data that had gone missing put back. The order was on purpose, so any change in the numbers could be traced to one step.

### 5. Core Web Vitals
Two Search Console Core Web Vitals screenshots, Sep 3 to Nov 30, 2026: mobile on the left, desktop on the right. Red is poor, orange is needs improvement, green is good. Desktop turned green around October 14. Mobile flipped back and forth in mid-October (Google uses the last 28 days of real-visitor data, so it wobbles near the threshold), then stayed green from late October and kept green after the theme switch. The three cards on top are the numbers as of November 30: 168 good, 0 need improvement, 0 poor.

### 6. Closing
A note that the numbers are Search Console screenshots and the site name is hidden.
