---
description: A boarding house management app for 4 buildings and 42 rooms. Check empty rooms, bills, and payments right from a phone.
role: UI Design & Fullstack
---

Built for a boarding house owner who used to track everything in a notebook. The home screen shows this month's income, occupied rooms, and who hasn't paid yet.

I designed it first, then built it as a lightweight web app for phones. The data in the screenshots is sample data.

## What the images show

### 1. Cover
Three app screens side by side: the room list by floor on the left, the summary screen in the middle, and the record payment form on the right. The middle screen is the first thing the owner sees. The green card at the top shows money received this month and what share of the bills has been collected, and below it are occupied rooms (36/42), unpaid bills, a "to collect" list, and shortcuts to Rooms, Tenants, Bills, and Repairs. All names and numbers on these screens are sample data.

### 2. Overview
The project in one sentence: an app that answers two questions in seconds, who hasn't paid and how much came in this month. Below it are the category (Mobile Web App), my role (UI Design & Fullstack), and the year, 2026. The five green pills at the bottom are the order of work: Empathize, Define, Ideate, Prototype, Test. The next images follow that order.

### 3. User persona
Only two people use this app, and there's no admin. The blue card is the boarding house owner, the main user: the goal is to open a phone and see who's late, know the monthly profit, and pay nothing to run it, while the frustrations are notes scattered on paper and market apps that only handle monthly rent. The pink card is the mother, who runs it every day on her phone and is the least comfortable with apps: she's afraid of pressing the wrong button, struggles with small text and complicated menus, and wants to record payments without asking anyone. I designed for her, since she's the one who finds apps hardest.

### 4. Problem statement
The left box lists three problems before the app existed: who paid was checked from memory, profit was counted by hand on paper, and rent cycles were a mix of 2-week and monthly. The dark box on the right is the "How might we" question that guided the design: help a family see who hasn't paid in seconds, without making an elderly operator afraid of the app. That mix of rent cycles is also why market apps built only for monthly rent didn't fit.

### 5. Ideas and principles
The big green box holds three key ideas: the overdue list on the home screen, a monthly money report that calculates itself, and billing anchored to each tenant's lease start date. The six cards below are design rules for aging eyes and nervous thumbs: 7:1 contrast and 44px tap targets (stricter than the usual 4.5:1), color always paired with words like "Telat 5 hari", plain everyday wording ("Record payment", not "Input transaction"), and no bottom navigation so there are fewer accidental taps at the edge. The last two are full Rupiah amounts (Rp 1.250.000, never "1.25M") and nothing running silently, so WhatsApp reminders are sent by hand.

### 6. Information architecture and user flow
The top half maps eight areas around one Home screen: Home, Rooms, Tenants, Bills, Payments, Daily guesthouse, Money report, and Settings, each with its main contents under the title (for example Rooms: 4 buildings, floors, status). The boarding house name in the center is blurred on purpose. The bottom half is the flow from reminder to receipt, done by one person on one phone: open the app, see the overdue list on Home, tap a tenant, send a WhatsApp reminder, and once they've paid, record the payment with amount, date, and method. The dashed yellow boxes are decisions: paid in full marks the bill as Lunas, a partial payment keeps the balance tracked, and then a receipt goes out over WhatsApp and the money report updates itself.

### 7. Typography and colors
The app uses one typeface, Inter, in three weights: Bold 24px for page headings, Semi Bold 17px for card titles, and Regular 16px for form inputs. Below that is the palette: teal #107D71 as the primary color, yellow #F6D365 as the accent, navy #173A4A, and six pastels. The pastels are only for grouping, as the label says, while meanings like late or paid are always written in words.

### 8. Components
These are the pieces reused on every screen. Top left are three pill button styles: green for "Catat bayar" (record payment), yellow for "Kirim lewat WhatsApp" (send via WhatsApp), and white with an outline and red text for "Penghuni keluar" (tenant moves out). Top middle are status badges that always carry text (Lunas, Telat 5 hari, Sebagian, Perlu dicek, 3 hari lagi), top right is the big-number card for money received, and bottom left are room tiles colored by status (pink for late, green for paid, dashed gray for empty). The last two cards show the spacing scale in steps of 4 (4 to 32) and the corner radius options from 4 up to pill.

### 9. Mobile app design
Six main screens, each with one job, and navigation through a top bar and tabs with no bottom menu. Home shows the money summary, rooms, and who needs to be billed, Rooms shows rooms by building and floor, and Bills separates overdue bills from the ones due this week. Tenant holds the profile, lease details, and bill history, Record payment offers "pay in full" or "pay part" plus cash or transfer, and Payment proof is where an incoming transfer receipt gets checked and then rejected or accepted and recorded. All names, numbers, and amounts on these screens are sample data.

### 10. Success criteria
These four targets are what every screen is checked against. Under 5 seconds to see who hasn't paid, zero help needed for the mother to record a payment, zero math to get the monthly profit report, and one job per screen with no double decisions. These are design targets, not measured results.

### 11. Outcome and closing
The three cards at the top are the technical results: Rp0 per month because it runs on the hosting provider's free tier, a page size target under 50 KB, and 16 features in version one. Pages are rendered on the server with almost no JavaScript, so they still load on a weak signal and on old phones. The bottom is just the closing, with my name and site address.
