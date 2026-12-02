---
description: An internal system for cashier, payment checks, invoices, and product data. I handled the UI and features, alongside a separate database team.
role: UI & Features
---

An internal app for daily operations: cashier, checking payments from the website, recording transactions, invoices, products, and users. I built the screens and features while another team owned the database. To stay in sync, every change went into one shared brief, flagged "touches the database: yes/no".

## What the images show

### 1. Cover
The app's cashier screen. On the left is the sidebar (Dashboard, POS cashier, transaction data, products/services, web payments, user management), at the top is the transaction type picker, and below it the "member data" and "transaction details" cards sit side by side. The line on the cover sums up the scope: cashier, web payment checks, invoices, and the daily cash handover in one internal app. Names, emails, and numbers on screen are sample data.

### 2. Overview
The starting problem: payments came in from the website, the front desk, and bank transfers, and were matched by hand. I designed and built the cashier screens and features while working alongside a separate database team. Below that are the category, role (UI & features), year, and the five stages of the process.

### 3. User persona
The blue card is the front desk cashier working on a desktop: they want to record any payment fast and send the invoice right away, and what slows them down is checking web orders by hand, split payments, and refunds. The green card is the finance staff member who closes the books: they want one handover per cashier each day and reports by period, hate paper handovers and numbers that change after the fact, and need edit rights ordinary staff don't have. The quote on each card shows their point of view, from "half by transfer, half in cash, where do I put that?" to "the cash in the drawer should match the report".

### 4. Problem statement
The white box lists three problems: web orders matched to transfers by hand, one payment split across several methods, and the end-of-day cash handover done on paper. The dark blue box is the "How might we" question that set the direction: let a cashier record any payment on one screen, and let finance close the day without paper. The note above it says money came in through many doors that didn't talk to each other.

### 5. Payment flow
The top row is the path of one transaction: the web order syncs in, the cashier finds it, the "Validate web" button fills in the product, the payment can be split across methods, the invoice goes out as a PDF or email, and at the end the daily handover is locked (the green box). The blue box holds three key ideas: four transaction types as tabs (validate web, settle, extra, refund), one payment split across 8 methods with overpayment refunded automatically, and a confirmed daily handover saved as a snapshot that can't change. The bottom box explains how I worked with the database team: one shared brief, where every change is flagged "touches the database: yes/no" with the exact tables and the action the database team needs to take.

### 6. Cashier screen prototype
The main screen is split in two: member data on the left (search web payments, name, order number, email, date, payment proof) and transaction details on the right (web payment data with a "settlement" status, product, notes, payment status), with one submit button. The bottom left card shows split payment: add a method with the "+ Split" button and the remaining balance updates live, down to Rp 0 in this example. The bottom right card lists three roles: Admin can do everything including users, Finance can edit and delete transactions, CS handles the cashier, invoices, and handover. At the very bottom is the palette: dark blue for the sidebar, blue for action buttons, green for paid status, and light grey for the page background.

### 7. Black-box testing
Every cashier path was written down as a test case and checked by hand before release. The four cards sum it up: 33 black-box test cases for the cashier, 8 payment methods including 3 QRIS types, 3 roles with different access, and a 7-day refund deadline built into the rules. The 7 days is in green, the same color the palette uses for paid status.

### 8. Closing
The closing slide with my name and site. The note at the top says the names and numbers in all the screens are sample data.
