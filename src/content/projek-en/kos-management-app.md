---
description: A boarding house management app for 4 buildings and 42 rooms. Check empty rooms, bills, and payments right from a phone.
role: UI Design & Fullstack
---

Built for a boarding house owner who used to track everything in a notebook. The home screen shows this month's income, occupied rooms, and who hasn't paid yet.

I designed it first, then built it as a lightweight web app for phones. The data in the screenshots is sample data.

## What the images show

### 1. Cover
The three main screens: the room list, the summary, and the record payment form. The summary is the first screen the owner opens. It shows money received this month, occupied rooms, unpaid bills, and who needs a reminder.

### 2. Overview
The app only has to answer two questions: who hasn't paid, and how much came in this month. Both answers should take seconds. I handled the design and the code myself. The next images follow the order I worked in, from Empathize to Test.

### 3. Persona
Only two people use it. The owner wants to open the app and see who's late and how much profit the month made, without paying for a subscription.

The one who uses it every day is the owner's mother. She's afraid of tapping the wrong thing, struggles with small text, and gets lost when there are too many menus. So I measured every design decision against her needs.

### 4. Problem
Who had paid was checked from memory. Profit was worked out by hand on paper. Rent cycles were mixed too: some tenants pay every two weeks, others monthly. The boarding house apps on the market only handle monthly rent, so none of them fit.

### 5. Ideas and design rules
Three main ideas. Late tenants show up right on the home screen, the monthly money report adds itself up, and each tenant's due date follows the day their lease started.

The design rules were written for her. Text contrast of at least 7:1, touch targets of at least 44px, and color always paired with words, like "5 days late". Amounts are written in full (Rp 1.250.000, not 1.25M). There's no bottom menu, so nothing gets tapped by accident. WhatsApp reminders are sent by hand, so nothing happens without her knowing.

### 6. Structure and flow
Everything connects to one home screen: rooms, tenants, bills, payments, daily stays, money report, and settings.

The most common flow: check the late list, pick the tenant, send a WhatsApp reminder, then record the payment. A full payment marks the bill as paid. A partial payment keeps the rest on record. The receipt goes out over WhatsApp, and the money report updates itself.

### 7. Type and color
One typeface, Inter, in three sizes: 24px for page titles, 17px for card titles, and 16px for form fields. Teal is the main color, yellow is the accent, and six pastels group the content. Status like "late" or "paid" is always written out, not shown by color alone.

### 8. Components
The pieces reused on every screen: buttons, status labels, number cards, and room tiles. A room tile's color follows its status: pink when late, green when paid, gray when empty. Spacing uses steps of 4, from 4 to 32px.

### 9. App screens
Six main screens, each with one job. Home is the summary. Rooms lists rooms by building and floor. Bills separates overdue bills from the ones due this week. Tenant holds the profile and payment history. Record payment handles full or partial payments. Payment proof is where incoming transfers get accepted or rejected.

### 10. Targets
Four checks for every screen. Who hasn't paid is visible in under 5 seconds. The owner's mother can record a payment without help. The profit report needs no manual math. One screen, one job. These are design targets, not measured results.

### 11. Result
Server cost is Rp0 a month because the app runs on a free plan. Pages are targeted at under 50 KB, and the first version already has 16 features. Pages are built on the server with almost no JavaScript, so they still load on a weak signal and an old phone.
