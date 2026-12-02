---
description: An English placement test for new students. Admins can set up the test sections themselves without touching code.
role: Fullstack
---

It started as an IELTS-style test, then I made it more general: admins choose which sections each exam uses. Candidates register, take the test, and their results are recorded right away.

## What the images show

### 1. Cover
Two of the app's main screens, stacked. The one at the back is a question page: the "Pronunciation & Vocabulary" section, a multiple-choice question with audio that can only be played 3 times, and a timer in the top right. The one in front is the result report: a score in a ring (92 out of 100 in this example), a label for the recommended class, and a short assessment summary. The name and email on screen are sample data.

### 2. Overview
The problem in one sentence: sales staff used to guess which class to recommend. The answer was a placement test that gives every candidate an objective level, plus an exam builder so admins can change the test without code. Below that are the category, role, year, and the five stages of the process from Empathize to Test.

### 3. User persona
There are two people I designed for. The blue card is the candidate: they don't want to pay for a class that's too easy or too hard, they hate losing progress or unclear timers, and they take the test on a phone or a shared lab computer. The yellow card is the sales agent: they want a score they can trust, a list of leads with a level attached, a PDF report to send, and they work in the admin panel plus WhatsApp.

### 4. Problem statement
The white box lists three problems: classes recommended by gut feeling, test sections fixed in code, and candidates losing progress mid-test. The dark box on the right is the "How might we" question that set the direction: give every candidate an objective level in one sitting, and let admins reshape the test without touching code. The note above it points out that the first version only worked for one test.

### 5. Candidate flow
The top row is the candidate's path: open the sales link, register with a learning profile, go through timed sections, get a score from 0 to 100 mapped to 1 of 5 levels, then receive a PDF report through sales. The dashed yellow box is the fallback: if they stop halfway, they can resume with a 6-character code. The blue box below holds three key decisions: an exam builder structured as Section, Topic, Question and set by admins, a timer kept on the server with a break between sections, and one personal link per sales agent so every lead has an owner.

### 6. Prototype, before and after
The top row compares the old version, with every question on one long page, against the new one: one question per screen, a visible timer, and a number pad to jump between questions. The second row shows the sign-up form with only three fields and no account needed, and the result page with the score, level, and the class that fits. The large screen below is the admin exam builder: sections on the left (Listening, Reading, Grammar & Structure), topics and questions you can reorder in the middle, and the question editor with one correct answer key on the right. At the bottom are the color palette (blue, yellow, pink, dark ink) and the font pairing.

### 7. Load and security audit
The target was 50 to 100 candidates taking the test at once on shared hosting, and every fix came with a test that fails if the fix is undone. The four cards are the results: 243 automated tests passing (up from 150), a database write ceiling 6 times higher, from about 35 to about 210 per second, queries to score one attempt down from 86 to 46, and a score exploit that allowed 440 closed so the maximum stays at 100. The last number is pink on purpose because it is a security finding, not a speed one.

### 8. Closing
The closing slide with my name and site. The small note at the top says the names and emails in all the screens are sample data, not real candidates.
