---
description: A short-video workspace on one canvas. From brief, storyboard, AI clips and motion to a ready timeline in CapCut, without switching apps.
role: Product Design & Fullstack
---

Making one 15-second short used to take 4 to 6 apps: one for the storyboard, one for AI clips, one for motion, one for voice, then everything assembled in CapCut. Files ended up everywhere, and every new video started from scratch.

VidOps puts all of those steps on one canvas. Each step is a box (a node) connected with cables. An AI agent does the steps, and I direct and approve. I handled the design and the code myself.

## What the images show

### 1. Cover
The two main screens: importing a storyboard from an image, and the production canvas for the "Bored vs boring" video.

### 2. Overview
An internal tool that runs on my own laptop, not in the cloud. The work followed four stages: Empathize, Define, Ideate, Prototype.

### 3. Persona
The user is me, a creator of 15 to 60 second English-learning shorts. I work alone on a 2020 Intel MacBook Air.

What I want: every step in one place, a clear view of what's done or failed, and formats I can reuse. What wears me out: 4 to 6 apps per video, files everywhere, and timing and style matched by hand.

### 4. Problem
AI can already make each piece. Nothing makes the pieces fit together. Clips, motion and voice don't line up, and there's no single screen showing progress.

The question: how can one person take a video from brief to export in one place, with AI doing the repetitive parts but never spending credits without asking first?

### 5. Design rules
Four rules. Everything runs on the laptop, and account logins stay with the user. AI does the work, but the storyboard has to be approved before production. Anything that uses credits, downloads or deletes files waits on a permission button. Originals are never overwritten, and every edit becomes a new file.

Because the main target is an old Intel laptop, heavy jobs run one at a time, with a time estimate and a cancel button.

### 6. Canvas
Each node is one step: brief, storyboard, AI clip, motion graphic, subtitles, then CapCut and export. Cables are colored by data type (text, video, audio, timeline) and only connect to the same type, so nothing gets wired wrong. The agent panel sits on the right, including the permission card before credits are used.

### 7. Storyboard and blocks
A storyboard can start from a sketch image. Panels are read and turned into scenes, and unclear panels are flagged for a check. Blocks are grouped by stage (input, audio, generate, motion, edit, assemble) and dragged onto the canvas like a page builder. Each node has its own settings panel, with a confirm step before generating.

### 8. Result
Designed and built from 6 to 12 December 2026: 24 screens designed before writing code, 102 commits in the first week, and 50 automated test files. It now holds 81 video projects, and I use it for my own English-learning content.
