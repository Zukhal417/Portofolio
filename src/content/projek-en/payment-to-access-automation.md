---
description: A safety check for class access. Every paid order is checked, missing accounts or classes are repaired automatically, and support sees who still can't log in.
role: Backend
---

A small service that makes sure people who paid can actually get into their learning apps. It receives payment notifications, checks they're genuine, then looks at the buyer's accounts. If something is missing, it repairs it.

The first version created accounts straight from the payment notification. Since November 2026, another system creates them, and this service does the checking and the repairs.

Account data and message content in the images are blurred on purpose.

## What the images show

### 1. Cover
Two screens from the admin panel the support team uses. The app status page shows the health of each monitored app. The dashboard has four numbers: needs help logging in, expired but still trying to log in, repeat orders, and successful logins. It also lists accounts that failed to log in and why, such as a wrong password or being held by a CAPTCHA.

The goal: from paid order to a working login in minutes, with no one copying passwords by hand.

### 2. Overview
The service checks that every paid order really opened the learning apps that were bought, then repairs what's missing. Support can also see who still can't log in. The category is Backend & Admin Tool, and the year is 2026. The work had four stages: Empathize, Define, Ideate, Test. The dashboard for the support team is its own case study, Support Dashboard.

### 3. Persona
There are two sides. The buyer just paid through a checkout page on a phone. They want to start learning right away, with one login per app. What frustrates them: waiting for access to be set up by hand, a login email that's lost or late, or paying and then not seeing the class.

The CS agent spends the day on a laptop, talking to buyers over WhatsApp. They want to see problems first and fix an account in one place. What frustrates them: checking each app one by one, having no trail of what happened, and only hearing about problems from complaints.

So one side just paid, and the other side has to make sure the access actually works.

### 4. Problem
Three problems. Access was set up by hand after every payment. Webhooks sometimes arrived twice, late, or not at all. There were many apps, so there were many places to check. In short: one checkout, several apps, and nobody watching the gap between them.

The question I worked from: how can every buyer get access within minutes, and how can support see who slipped through before they complain?

### 5. Ideas and principles
The starting rule: assume every step can fail, and make the failure visible.

Three main ideas. Verify first, then store each event once. Put every check and access delivery in a queue, and retry when it fails. Check the buyer's accounts at minute 5 and minute 10, then patch what's missing.

Six extra rules. The service never sends email itself; each app sends its own login email. Which product opens which app is set in the admin, not in code. Every attempt is logged with its response. App API keys are stored encrypted with AES-GCM and never shown again. The last two are for support: the dashboard opens on the people who need help logging in, and WhatsApp replies come with the login info already filled in.

### 6. System flow
The buyer pays, then the webhook arrives and goes through two checks. If the signature is invalid, the request is rejected (401). If the event was already received, it's ignored with a 200 OK. A new event is saved once in the database.

The accounts themselves are created by another system. Five minutes after payment, this service checks that the buyer has an account on the online course platform and the speaking practice app, with the right classes. If not, it checks again at minute 10 and patches the gap. All of this runs through a queue with up to 5 retries.

There's also a safety net. If something is still missing at minute 15, support gets a Telegram alert. Recent orders are pulled every hour to catch missed webhooks. Every day at 03:17, the last 48 hours get swept again. Each app's uptime is checked every 5 minutes, with an alert.

### 7. Test
The principle is "Built to Fail Safely". Four rules guide it, and the logic behind them is covered by 47 automated test files. One event is stored once even if it's sent twice. Each delivery gets 5 retries before it's flagged. A missing account is patched at around minute 10. A missed webhook is caught within 1 hour at most.

These numbers tie straight back to the queue and the safety net in the system flow.

### 8. Outcome and closing
This is a snapshot of the admin dashboard on 1 Dec 2026, with the service running in production. There were 281 successful logins in 7 days. That day, 16 paid orders were processed. Uptime over 30 days was 99.3%+ on all 3 monitored apps, and 0 orders were left waiting for manual action.

The same 281 shows up in the successful logins card on the cover. The rest is just the closing, with my name and site.
