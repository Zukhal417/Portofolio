---
description: Every URL on an English course site was stuck in "needs improvement" for Core Web Vitals. Now 168 URLs are good on mobile and desktop, and they stayed green after the site was rebuilt.
role: SEO & WordPress
---

The first guess, "too much CSS", was wrong. The real causes: the main image at the top of each page was lazy-loaded so it loaded last, some images were huge PNGs with no lighter version, and styles were split across many files. I fixed those first.

Then I moved the whole site to a lighter theme with native blocks. It was tested on a private staging copy before it went live. URLs, forms and popups kept working, and the FAQ structured data the new layout had dropped was put back. The result in Search Console: 0 poor URLs, 0 need improvement, 168 good, on mobile and desktop.
