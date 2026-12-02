---
title: English Camp Technical SEO
description: Redirects, structured data and page speed on a large English camp site. Desktop Core Web Vitals now show 550 good URLs; mobile is still in progress.
role: SEO & WordPress
---

This English camp site is big, and its technical problems were small but spread everywhere. There was a redirect loop, redirect chains, duplicate posts still live, structured data missing on key pages, and slow desktop pages.

I fixed them one by one. I broke the redirect loop and cut redirect chains down to one hop. I merged 11 duplicate posts into their originals with 301 redirects. I put structured data back and sped the pages up.

The result in Search Console: all 550 desktop URLs are good now. Mobile hasn't followed yet, because its 550 URLs are still "needs improvement". That's the next job.

## What the images show

### 1. Cover
The desktop Core Web Vitals report from Search Console. In late September, desktop URLs moved from "needs improvement" to "good".

### 2. Overview
The period is September to November 2026, and the data comes from Search Console. The work had four steps: Audit, Fix, Verify, Next.

### 3. The problem
The audit found five problems. There was a redirect loop and some redirect chains. Duplicate posts were still live next to their originals. Most posts used an old structured data setting that left out the organization. The about, contact and program pages had no structured data at all. And desktop pages failed Core Web Vitals, with the first image lazy-loaded.

The goal: every URL resolves in one hop, describes itself clearly to Google, and loads fast.

### 4. Redirects and URLs
I broke the redirect loop and cut redirect chains down to one hop. I tested every redirect rule after saving it, and each one can be undone if needed.

I merged 11 duplicate posts into their originals with 301 redirects. The duplicates went to draft instead of being deleted. I also fixed internal links that still pointed at old URLs.

### 5. Structured data and speed
I moved the posts off the old setting, so their organization data shows up again. The about and contact pages got structured data, and I started adding course data to the program pages.

For speed, the first image is no longer lazy-loaded, styles were combined into a few files, and images got a WebP version.

### 6. Core Web Vitals
The Search Console Core Web Vitals report for desktop and mobile, September 3 to November 30, 2026.

Desktop moved to good in late September, and 550 URLs are good now. Mobile hasn't moved. Its 550 URLs are still "needs improvement", and I show that as it is. No URLs are poor, on desktop or on mobile.

### 7. Next
What I learned: desktop and mobile can fail for different reasons, redirect rules need a test after every save, and an old setting can quietly switch structured data off.

Next, I'll find what keeps mobile pages in "needs improvement" and fix it. Then I'll wait for 28 days of real-visitor data to confirm the result.

### 8. Closing
Every number here comes from Search Console screenshots. I hid the site name on purpose.
