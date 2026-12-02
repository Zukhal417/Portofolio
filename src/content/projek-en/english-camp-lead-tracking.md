---
title: English Camp Lead Tracking
description: The consultation form on this English camp site saved each entry and then crashed, so no lead was ever recorded. I fixed the error, and now each submission counts once.
role: SEO & Analytics
---

The consultation form on this English camp site saved the entry and then showed a server error. Visitors thought the form had failed, so they sent it again. In GA4, the lead event never fired.

The cause: the site couldn't send its notification email, and that failure crashed the form after the entry was saved. I added a guard so a failed email no longer breaks the form. Then each submission is recorded as one event, counted once even if it's sent twice, with no name, phone number or email.

The fix went live on November 26, 2026. Since then, 7 consultation forms have been recorded. There were also 14 WhatsApp clicks in November.

## What the images show

### 1. Cover
The daily chart of the consultation form event in GA4, November 2026. It sits at zero for almost the whole month, then only starts rising at the very end.

### 2. Overview
The period is November 2026, and the data comes from GA4. The work had four steps: Audit, Fix, Verify, Learn.

### 3. The problem
The form saved the entry, then showed a server error. Because of the error, the lead event never fired. Visitors who saw the error sent the form again. The root cause: the site couldn't send its notification email, and that crashed the form.

The goal: stop the error, and record exactly one lead per enquiry, with no personal data.

### 4. Fix the form, then count it
I fixed the form first. There's now a guard, so a failed email no longer breaks it. The entry is still saved, and the page doesn't error anymore. I emptied the old tracking snippet so nothing counts twice.

After that, each submission sends one event (form_konsultasi_ge). A double send still counts once, and no name, phone number or email goes to analytics.

### 5. Key events in GA4
The key events list in GA4 admin (I blurred the stream name). Of the active ones, the lead count only uses two: form_konsultasi_ge and wa_cta_ge.

### 6. Leads in November 2026
Two GA4 screenshots, November 1 to 30, 2026. The first is the daily chart for form_konsultasi_ge. It stays at zero until the end of the month, then starts rising after the fix went live on November 26. The total is 7 forms.

The second is the event table for the same month. It shows 14 WhatsApp clicks (wa_cta_ge) and 7 forms (form_konsultasi_ge).

### 7. What I learned
A zero in a report can mean the tracking is broken, not that nobody came. A broken form has to be fixed first, because tracking a broken form tells you nothing. Count submissions, not clicks, and count a double send once.

Next: get the team's notification email working again, and compare month to month from December 2026 on.

### 8. Closing
Every number here comes from GA4 screenshots, and I hid the site name. Lead events don't send any personal data.
