---
description: Making lead numbers on two English course sites trustworthy. Only forms that were really sent and clicks to chat are counted.
role: SEO & Analytics
---

The lead numbers on these two course sites couldn't be trusted, and each site had its own reason. On site A, the lead event fired every time the submit button was clicked, even when the form failed validation. On site B, the form saved the entry and then threw a server error. No lead was recorded, so people sent the form again and again.

So I gave both sites one definition: a lead is a form that was really sent, or a click to chat. Any other button click isn't a lead. Site A got new key events that only fire after a form is sent. On site B, I fixed the server error, and each submission is now recorded once, with no personal data.

November 2026: site A had 8 consultation forms, 9 event sign-ups and 41 WhatsApp clicks. Site B had 7 forms (since the fix on November 26) and 14 WhatsApp clicks.

## What the images show

### 1. Cover
A slice of site A's GA4 event table for November 2026. The full table is covered in image 5.

### 2. Overview
The period is September to November 2026, and the data comes from GA4. The work had four steps: Audit, Define, Rebuild, Verify.

### 3. The problem
There were three problems. On site A, the lead event fired on every submit click, even when the form failed. On site B, the form saved the entry and then threw a server error, so no lead was recorded and people sent it again. Because of that, lead numbers couldn't be compared month to month.

The goal: one enquiry counts as one lead on both sites, with no personal data sent to analytics.

### 4. One definition, both sites
The definition: a lead is a form that was really sent, or a click to chat. Any other button click isn't a lead. This image also lists what I changed on site A and site B.

The screenshot is site A's key events list in GA4 admin. form_konsultasi_kb, daftar_event_kb and order_placed are active (I blurred the stream name). The ones marked "No stream data detected" are old or default events that aren't used.

### 5. Leads in November 2026
GA4 event tables for site A and site B, November 1 to 30, 2026. Only the form and WhatsApp click events count as leads.

Site A had 8 consultation forms (form_konsultasi_kb), 9 event sign-ups (daftar_event_kb) and 41 WhatsApp clicks (wa_click). Site B had 7 forms (form_konsultasi_ge) and 14 WhatsApp clicks (wa_cta_ge). Site B's form event only exists since the fix went live on November 26.

Site A's table still shows generate_lead. That's the old click-based event, and I kept it only for comparison. Events starting with uji_ are test events.

### 6. Closing
Every number here comes from GA4 screenshots, and I hid the site names. Lead events don't send any personal data.
