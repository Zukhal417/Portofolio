---
title: Course Site Lead Tracking
description: Making the lead number on this course site trustworthy. Only forms that were really sent and clicks to chat are counted.
role: SEO & Analytics
---

On this course site, the lead event fired every time the submit button was clicked. That included clicks when the form failed validation, and repeat clicks by the same person. So the lead count went up whenever someone clicked, not when someone actually asked.

First I wrote down the definition: a lead is a form that was really sent, or a click to WhatsApp chat. Any other button click isn't a lead. Then I set up new key events in GA4 that only fire after a form is sent, with no personal data. I kept the old click-based event for comparison.

November 2026: 8 consultation forms, 9 event sign-ups and 41 WhatsApp clicks.

## What the images show

### 1. Cover
A slice of this site's GA4 event table for November 2026. The full table is covered in image 6.

### 2. Overview
The period is September to November 2026, and the data comes from GA4. The work had five steps: Audit, Define, Set up, Verify, Learn.

### 3. The problem
The lead event fired on every click of the submit button. It still fired when the form failed validation. Repeat clicks by the same person were counted too. Because of that, lead numbers couldn't be compared month to month.

The goal: one enquiry counts as one lead, with no personal data sent to analytics.

### 4. What counts as a lead
Three things count: a consultation form that was sent (form_konsultasi_kb), an event sign-up form that was sent (daftar_event_kb), and a click to WhatsApp chat (wa_click).

What doesn't count: other button clicks on the page, the old click-based generate_lead event (kept only for comparison), and test events whose names start with uji_.

### 5. Key events in GA4
The key events list in GA4 admin. form_konsultasi_kb, daftar_event_kb and order_placed are active (I blurred the stream name). The ones marked "No stream data detected" are old or default events that aren't used.

The new events only fire after a form is really sent, and they carry no personal data.

### 6. Leads in November 2026
The GA4 event table for November 1 to 30, 2026. There were 8 consultation forms, 9 event sign-ups and 41 WhatsApp clicks.

generate_lead still shows up in the table, but it's the old click-based event, so it isn't counted. Events starting with uji_ are test events.

### 7. What I learned
I noted three things. Fire the lead event when the form is sent, not when the button is clicked. Write the lead definition down before touching any tags. Keep the old event for a while to compare.

Next: record which page each lead came from, and compare month to month from November 2026 on.

### 8. Closing
Every number here comes from GA4 screenshots, and I hid the site name. Lead events don't send any personal data.
