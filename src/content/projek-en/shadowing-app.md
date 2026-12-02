---
description: English intonation practice from YouTube videos. Repeat a short clip, record yourself, then compare with a native speaker.
role: Product, Frontend & Backend
---

It started as an app for learning English from YouTube videos: paste a link, then study pronunciation, vocabulary, grammar, and reading straight from the transcript, with quizzes and progress tracking.

Shadowing turned out to be the most used feature, so I split it into its own simpler app for beginners. Pick a video from the catalog, watch a short clip, copy the intonation while recording, then compare your waveform with the native speaker's. You get a score and short feedback at the end.

## What the images show

### 1. Cover
Three phone screens from the new version. On the left is the home screen with a "continue" card for the last class, today's review, and a weekly target. In the middle is the practice screen: a video clip, the sentence "I'll get the bill." where you can tap each word for its meaning, your best voice score (64, six points short of 70), and a big "hold to record" button. On the right is the class catalog grouped by theme, with the frog mascot, and the user name on screen is sample data.

### 2. Overview
The problem: many learners can read English but freeze when they have to speak. So I took the most used feature of a bigger learning app, shadowing, and rebuilt it as a simple app for beginners. Below that are the category (mobile web app), role, year, and the five stages of the process.

### 3. User persona
The purple card is the shy beginner: they can read the sentence but don't know how it's supposed to sound. They want to sound natural, practice alone without pressure, and see that they're getting better, and what frustrates them is textbook audio that sounds fake, apps that only say right or wrong, and real videos that are too long. The yellow card is a tutor who teaches small groups with a laptop and projector: they want the whole class speaking, to start a session with a code, to see who practiced, and to stop cutting clips by hand.

### 4. Problem statement
The white box lists three problems: textbook audio doesn't sound like real people, feedback stops at right or wrong, and videos are too long to imitate. The dark box is the "How might we" question behind the design: let beginners copy real English one sentence at a time, and show exactly how close they got. The note above sums it up: there's plenty of English on YouTube, but none of it is cut to a size you can copy.

### 5. Practice loop
The purple box has three key ideas: short clips cut from real videos, hold to record then compare the two waveforms, and a score per word in three simple colors. The row below is the loop itself: pick a class, watch a short clip, hold to record, compare waveforms, then check whether the score is 70 or more. The dashed yellow box is the decision point: pass and move to the next clip, or try again, and at the end you get a grade plus XP.

### 6. Prototype, before and after
The grey panel at the top is the old live app: a home screen with four equal stat boxes and a field for the tutor's live session code, a practice screen with the video and the native waveform, and a chapter list. The purple panel below is the redesign with the same features and a clearer hierarchy: the home screen has one "continue" card, the sentence and its meaning stay in view while practicing, and the class page shows each word's score in color. At the bottom are the main purple, the lavender background, the score colors (green at 70 and up, yellow at 40 and up, red below 40) for grades S/A/B/C, and the font.

### 7. Usability review
The app was tested on a real Android phone, then reviewed from five angles: a UX expert, QA, and three learner types. The four cards are the findings, three marked red as "Critical": the video ran past the screen edge on phones, hold-to-record had no visual cue, and text on top of the video was hard to read. One is yellow "Medium": there was no feedback while the voice was being scored. All of these went straight into the redesign in the previous image.

### 8. What's inside and closing
The top half shows what the content pipeline produced by cutting real videos into practice sentences: 166 videos, 9,744 sentences cut from them, 6,207 of those ready for practice, and 34 beginner phrase lessons with 326 clips. The gap between 9,744 and 6,207 is the sentences that aren't ready for practice yet. The bottom half is the closing slide with my name and site.
