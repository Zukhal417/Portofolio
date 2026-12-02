---
description: Automated class access. As soon as a buyer pays, access to the online class and learning app opens without manual work.
role: Backend & UI
---

A small service that receives payment notifications, checks they are genuine, and grants access to the purchased products. Each notification is recorded only once, so buyers never get duplicate access or get missed.

## What the images show

### 1. Cover
Two screens from the admin panel the support team uses. The back window is the app status page, showing the health of each monitored app, and the front window is the dashboard with four number cards (needs help logging in, expired but still trying to log in, repeat orders, successful logins) plus a list of accounts that failed to log in and why, such as a wrong password or being held by a CAPTCHA. The line on the left sums up the goal: from paid order to working login in minutes, with no one copying passwords by hand. Account and app names on the screens are blurred on purpose.

### 2. Overview
The big sentence explains the project: a small service that turns every payment notification (webhook) into access across several learning apps, and shows support exactly who slipped through. Below it are the category (Backend & Admin Tool), my role (Backend & UI), and the year, 2026. The five dark pills at the bottom are the order of work, from Empathize to Test, and the next images follow that order.

### 3. User persona
There are two sides here. The pink card is the buyer who just paid through a checkout page on a phone: they want to start learning right away with one login per app, and get frustrated by waiting for a manual setup, a login email that's lost or late, or paying and then finding a class missing. The purple card is the CS agent, on a laptop all day and talking to buyers over WhatsApp: they want to see problems first and fix an account in one place, and get frustrated by checking each app by hand, having no trail of what happened, and finding out about problems from complaints. The line at the top right sums it up: one side just paid, the other side has to make sure it worked.

### 4. Problem statement
The left box lists three problems: access was set up by hand after each payment, webhooks arrived twice, late, or not at all, and with several apps there were several places to check. The dark box on the right is the "How might we" question I worked from: give every buyer access within minutes, and let support see who slipped through before they complain. In short, one checkout, several apps, and nobody watching the gap between them.

### 5. Ideas and principles
The starting rule is to assume every step can fail and make the failure visible. The red box holds three key ideas: verify first and store each event once, queue every delivery and retry on failure, and check again after 5 and 10 minutes, then patch what's missing. The six cards below add more rules: the service never sends email itself (each app sends its own login email), which product opens which app is edited in the admin and not in code, every attempt is logged with its response, and app API keys are stored encrypted with AES-GCM and never shown again. The last two are for support: the dashboard opens on who needs help logging in, and WhatsApp replies come with the login info already filled in.

### 6. System flow
Read the top row left to right: the buyer pays, the webhook arrives, and it goes through two checks in the dashed red boxes. An invalid signature is rejected (401), an event that was already received is ignored with a 200 OK, and a new event is saved once in the database. Then order and payment are merged, the product is matched to its apps, and each delivery is queued with up to 5 retries to the online course platform, the speaking practice app, or any other app through a JSON API. The gray box at the bottom is the safety net that runs on a schedule: check the buyer's accounts at +5 and +10 minutes, pull recent orders every hour to catch missed webhooks, sweep the last 48 hours daily at 03:17, and run an uptime check on each app every 5 minutes with an alert.

### 7. Support dashboard
The large screenshot at the top is the member account page, one page per buyer. It shows access status in each app (active or inactive, password still default or changed, last login, number of classes) with buttons to log in as the member or revoke access, the order with its paid status, and an event history such as successful or failed logins with details, while the right panel prepares a WhatsApp reply with the login info ready to copy or send, plus three follow-ups (1 hour after the reply, 2 days later if they still haven't logged in, 7 days before access ends). The two smaller screens below are the dashboard (who needs help logging in, renewal chances, risky accounts) and app status (uptime, response time, and incidents for each app). The bottom row is the color palette (Ink #27243A, Rose #E11D48, Success #15803D, Danger #B91C1C) and the Plus Jakarta Sans typeface, and account data and message content are blurred on every screen.

### 8. Test
The title is "Built to Fail Safely", and the four cards are the rules each delivery is held to, covered by 47 automated test files. One event is stored once even if it's sent twice, there are 5 retries per delivery before it's flagged, 10 minutes until a missing account is patched, and at most 1 hour until a missed webhook is caught. These numbers tie straight back to the queue and the safety net in the system flow.

### 9. Outcome and closing
This is a snapshot from the admin dashboard on 1 Dec 2026, with the service running in production. The numbers are 281 successful logins in 7 days, 16 paid orders processed that day, 99.3%+ uptime over 30 days on all 3 monitored apps, and 0 orders left needing manual action. The same 281 also shows up in the successful logins card on the dashboard screen in the cover. The bottom is just the closing, with my name and site address.
