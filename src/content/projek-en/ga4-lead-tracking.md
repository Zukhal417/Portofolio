---
description: Making lead numbers on two English course sites trustworthy. Only forms that were really sent and clicks to chat are counted.
role: SEO & Analytics
---

On site A, the lead event fired every time the submit button was clicked, even when the form failed validation. On site B, the form saved the entry and then threw a server error, so no lead was recorded and people sent it again and again.

I gave both sites one definition: a lead is a form that was really sent or a click to chat, and any other button click is not a lead. Site A got new key events that fire only after a form is sent. On site B I fixed the server error, and each submission is now recorded once, with no personal data. November 2026: site A had 8 consultation forms, 9 event sign-ups and 41 WhatsApp clicks; site B had 7 forms (since the fix on Nov 26) and 14 WhatsApp clicks.

## What the images show

### 1. Cover
The project title with a slice of site A's GA4 event table for November 2026. The same table is explained in full in image 5.

### 2. Overview
The project in one sentence, the category, my role, the period (Sep – Nov 2026) and the data source (GA4). The four steps are Audit, Define, Rebuild, Verify.

### 3. Problem statement
The left card lists three problems: on site A the lead event fired on every submit click even when the form failed, on site B the form saved the entry and then threw a server error so no lead was recorded and people sent it again, and as a result lead numbers couldn't be compared month to month. The dark card is the goal: one enquiry counted as one lead on both sites, with no personal data sent to analytics.

### 4. One definition, both sites
The note on the top right is the definition: a lead is a form that was really sent or a click to chat, and any other button click is not a lead. The two cards below list what I changed on site A and site B. The screenshot at the bottom is site A's key events list in GA4 admin: form_konsultasi_kb, daftar_event_kb and order_placed are active (they show a stream icon; the stream name is blurred), and the ones marked "No stream data detected" are old or default events that aren't used.

### 5. Leads in November 2026
Two GA4 event tables for November 1 to 30, 2026: site A on the left, site B on the right. The cards on top only take the events that count as leads: site A had 8 consultation forms (form_konsultasi_kb), 9 event sign-ups (daftar_event_kb) and 41 WhatsApp clicks (wa_click); site B had 7 forms (form_konsultasi_ge) and 14 WhatsApp clicks (wa_cta_ge). Site A's table still shows generate_lead, the old click-based event kept only for comparison, and events starting with uji_ are test events. Site B's form event only exists since the fix went live on November 26.

### 6. Closing
A note that the numbers are GA4 screenshots, the site names are hidden, and no personal data is sent with any lead event.
