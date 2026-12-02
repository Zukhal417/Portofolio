---
description: Getting a placement test app ready for 50 to 100 candidates at once on shared hosting. Every fix is guarded by an automated test.
role: Backend
---

This placement test app runs on shared hosting. The target was 50 to 100 candidates taking the test at the same time without it choking.

So I audited load and security. One rule: every fix needs an automated test that fails if the fix is undone. The database write ceiling went up 6 times, the queries to score one attempt dropped by almost half, and a score exploit got closed.

It follows on from the Placement Test App project. Names and emails in the images are sample data.

## What the images show

### 1. Cover
Two screens from the test app: a question page and the result page. This is the app I audited.

### 2. Overview
The category is Performance & Security, my role was Backend, and the year is 2026. The work had two stages: Define, then Test.

### 3. Problem
Three problems. The database write ceiling was only about 35 per second. Scoring one attempt took 86 queries. And there was a hole that let a score reach 440, when the maximum is 100.

The question: how can 50 to 100 candidates take the test at once on shared hosting, without the fixes breaking again later?

### 4. Results
243 automated tests passing, up from 150. The database write ceiling went up 6 times, from about 35 to about 210 per second. Queries to score one attempt dropped from 86 to 46.

The 440 score exploit is closed, so the maximum stays at 100. That one is a security finding, not a speed one.

### 5. Closing
The closing slide with my name and site.
