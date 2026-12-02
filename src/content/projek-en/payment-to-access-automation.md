---
description: Automated class access. As soon as a buyer pays, access to the online class and learning app opens without manual work.
role: Backend & UI
---

A small service that receives payment notifications, checks they're genuine, then grants access to the products that were bought. Each notification is recorded only once. So buyers never get duplicate access, and nobody gets missed.

Account data and message content in the images are blurred on purpose.

## What the images show

### 1. Cover
Two screens from the admin panel the support team uses. The app status page shows the health of each monitored app. The dashboard has four numbers: needs help logging in, expired but still trying to log in, repeat orders, and successful logins. It also lists accounts that failed to log in and why, such as a wrong password or being held by a CAPTCHA.

The goal: from paid order to a working login in minutes, with no one copying passwords by hand.

### 2. Overview
The service turns every payment notification (webhook) into access across several learning apps. Support can also see who slipped through. The category is Backend & Admin Tool, my role was Backend & UI, and the year is 2026. The work had five stages from Empathize to Test, and the next images follow that order.

### 3. Persona
There are two sides. The buyer just paid through a checkout page on a phone. They want to start learning right away, with one login per app. What frustrates them: waiting for access to be set up by hand, a login email that's lost or late, or paying and then not seeing the class.

The CS agent spends the day on a laptop, talking to buyers over WhatsApp. They want to see problems first and fix an account in one place. What frustrates them: checking each app one by one, having no trail of what happened, and only hearing about problems from complaints.

So one side just paid, and the other side has to make sure the access actually works.

### 4. Problem
Three problems. Access was set up by hand after every payment. Webhooks sometimes arrived twice, late, or not at all. There were many apps, so there were many places to check. In short: one checkout, several apps, and nobody watching the gap between them.

The question I worked from: how can every buyer get access within minutes, and how can support see who slipped through before they complain?

### 5. Ideas and principles
The starting rule: assume every step can fail, and make the failure visible.

Three main ideas. Verify first, then store each event once. Put every access delivery in a queue, and retry when it fails. Check again after 5 and 10 minutes, then patch what's missing.

Six extra rules. The service never sends email itself; each app sends its own login email. Which product opens which app is set in the admin, not in code. Every attempt is logged with its response. App API keys are stored encrypted with AES-GCM and never shown again. The last two are for support: the dashboard opens on the people who need help logging in, and WhatsApp replies come with the login info already filled in.

### 6. System flow
The buyer pays, then the webhook arrives and goes through two checks. If the signature is invalid, the request is rejected (401). If the event was already received, it's ignored with a 200 OK. A new event is saved once in the database.

Next, the order and payment are merged, and the product is matched to its apps. Each access delivery goes into a queue with up to 5 retries. It can go to the online course platform, the speaking practice app, or any other app through a JSON API.

There's also a safety net that runs on a schedule. The buyer's accounts are checked at minute 5 and minute 10. Recent orders are pulled every hour to catch missed webhooks. Every day at 03:17, the last 48 hours get swept again. Each app's uptime is checked every 5 minutes, with an alert.

### 7. Support dashboard
Each buyer has one member account page. It shows access status in each app: active or inactive, password still default or changed, last login, and number of classes. There are buttons to log in as the member or revoke access, the order with its paid status, and an event history such as successful or failed logins with details.

On the same page, a WhatsApp reply with the login info is ready to copy or send. There are three follow-ups: 1 hour after the reply, 2 days later if they still haven't logged in, and 7 days before access ends.

The other two screens are the dashboard (who needs help logging in, renewal chances, risky accounts) and app status (uptime, response time, and incidents for each app). The colors are Ink #27243A, Rose #E11D48, Success #15803D, and Danger #B91C1C, with the Plus Jakarta Sans typeface.

### 8. Test
The principle is "Built to Fail Safely". Every access delivery has to meet four rules, all covered by 47 automated test files. One event is stored once even if it's sent twice. Each delivery gets 5 retries before it's flagged. A missing account is patched within 10 minutes. A missed webhook is caught within 1 hour at most.

These numbers tie straight back to the queue and the safety net in the system flow.

### 9. Outcome and closing
This is a snapshot of the admin dashboard on 1 Dec 2026, with the service running in production. There were 281 successful logins in 7 days. That day, 16 paid orders were processed. Uptime over 30 days was 99.3%+ on all 3 monitored apps, and 0 orders were left waiting for manual action.

The same 281 shows up in the successful logins card on the cover. The rest is just the closing, with my name and site.
