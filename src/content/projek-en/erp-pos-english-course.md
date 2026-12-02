---
description: An internal system for the cashier, payment checks, invoices, and product data. I built the UI and features, and a separate team owned the database.
role: UI & Features
---

An internal app for daily operations: cashier, checking payments from the website, transaction records, invoices, products, and users. I handled the screens and features. Another team owned the database.

To keep the two teams from clashing, every change went into one shared brief, flagged "touches the database: yes/no". Names, emails, and numbers in the images are sample data.

## What the images show

### 1. Cover
The app's cashier screen. The menu has Dashboard, POS cashier, transaction data, products/services, web payments, and user management. Cashier, web payment checks, invoices, and the daily cash handover all live in one internal app.

### 2. Overview
Payments used to come in from three places: the website, the front desk, and bank transfers. Each one was matched by hand. I designed and built the cashier screens and features while working with a separate database team. The work had five stages, and the next images follow that order.

### 3. Persona
There are two users. The front desk cashier works on a desktop. They want to record any payment fast and send the invoice right away. What slows them down: checking web orders by hand, split payments, and refunds. A payment that's half transfer, half cash leaves them unsure how to record it.

The finance staff member closes the books. They want one handover per cashier each day, plus reports by period. They hate paper handovers and numbers that change after the fact. They also need edit rights ordinary staff don't have. For them, the cash in the drawer has to match the report.

### 4. Problem
Three problems. Web orders were matched to transfers by hand. One payment could be split across several methods. The end-of-day cash handover was done on paper. In short, money came in through many doors that didn't talk to each other.

So the question was: how can a cashier record any payment on one screen, and how can finance close the day without paper?

### 5. Payment flow
Here's how one transaction moves. The web order syncs in, the cashier finds it, and the "Validate web" button fills in the product. The payment can be split across methods, the invoice goes out as a PDF or email, and at the end the daily handover gets locked.

Three main ideas. The four transaction types became tabs: validate web, settle, extra, and refund. One payment can be split across 8 methods, and any overpayment is refunded automatically. A confirmed handover is saved as a snapshot that can't be changed.

Working with the database team ran through one shared brief. Every change was flagged "touches the database: yes/no", with the tables it affects and what the database team needs to do.

### 6. Cashier screen
The main screen has two halves. One is member data: search web payments, name, order number, email, date, and payment proof. The other is transaction details: web payment data with a "settlement" status, product, notes, and payment status. One button saves it all.

For a split payment, the cashier adds a method with the "+ Split" button and the remaining balance updates right away. In this example it goes down to Rp 0.

There are three roles. Admin can do everything, including managing users. Finance can edit and delete transactions. CS handles the cashier, invoices, and handover. The colors: dark blue for the sidebar, blue for action buttons, green for paid status, and light grey for the page background.

### 7. Black-box testing
Every cashier path was written as a test case and checked by hand before release. The key numbers: 33 black-box test cases for the cashier, 8 payment methods including 3 QRIS types, 3 roles with different access, and a 7-day refund limit built right into the system rules.

### 8. Closing
The closing slide with my name and site. All names and numbers on the screens are sample data.
