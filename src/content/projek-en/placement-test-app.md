---
description: An English placement test for new students. Admins can set up the test sections themselves without touching code.
role: Fullstack
---

It started as an IELTS-style test. Then I made it more general, so admins just choose which sections each exam uses.

Candidates register, take the test, and their results are recorded right away. Names and emails in the images are sample data.

## What the images show

### 1. Cover
The app's two main screens. The first is a question page from the "Pronunciation & Vocabulary" section: a multiple-choice question with audio that can only be played 3 times, plus a timer. The second is the result report: the score (92 out of 100 in this example), the recommended class, and a short assessment summary.

### 2. Overview
Sales staff used to guess which class fit each candidate. The answer was a placement test that gives every candidate an objective level. There's also an exam builder, so admins can change the test without code. The work had five stages, from Empathize to Test.

### 3. Persona
I designed for two people. The candidate doesn't want to pay for a class that's too easy or too hard. They also don't want to lose progress or get confused by the timer. They take the test on a phone or a lab computer.

The sales agent needs a score they can trust, a list of candidates with their levels, and a PDF report to send. They work in the admin panel and on WhatsApp.

### 4. Problem
Three problems. Classes were recommended by gut feeling. Test sections were fixed in code, and the first version only worked for one kind of test. Candidates could also lose their progress mid-test.

The question: how can every candidate get an objective level in one sitting, and how can admins reshape the test without touching code?

### 5. Candidate flow
The candidate opens the link from sales, registers with a learning profile, then works through timed sections. The score runs from 0 to 100 and maps to 1 of 5 levels. The PDF report goes out through sales. If they stop halfway, they can pick up again with a 6-character code.

Three key decisions. The test is structured as Section, Topic, Question, set by admins. The timer lives on the server, with a break between sections. Each sales agent has their own link, so it's clear who owns each candidate.

### 6. Before and after
The old version put every question on one long page. The new one shows one question per screen, with a timer and question numbers you can click to jump.

The sign-up form has only three fields and needs no account. The result page gives the score, the level, and the class that fits.

Admins get their own exam builder. It has the list of sections (Listening, Reading, Grammar & Structure), topics and questions you can reorder, and a question editor with one correct answer key. The colors are blue, yellow, pink, and dark ink, plus a font pairing.

### 7. Load and security audit
The target was 50 to 100 candidates taking the test at once on shared hosting. Every fix came with a test that fails if the fix is undone.

The results: 243 automated tests passing (up from 150). The database write ceiling went up 6 times, from about 35 to about 210 per second. Queries to score one attempt dropped from 86 to 46.

There was also a hole that let a score reach 440. It's closed now, so the maximum stays at 100. That one is a security finding, not a speed one.

### 8. Closing
The closing slide with my name and site. Names and emails on all the screens are sample data, not real candidates.
