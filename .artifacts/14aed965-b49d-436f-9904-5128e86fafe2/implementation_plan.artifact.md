# Implementation Plan - AI Male Voice Narration & Button Fix

The goal is to fix the "Play Reel" button functionality and implement a professional **AI Male Voice** to narrate your introduction when clicked.

## User Review Required

> [!IMPORTANT]
> - I will switch the AI voice from female/default to a **Male voice** as requested.
> - The narration will be updated to be a personal introduction of you (Sheik Jaith).
> - I will fix any technical issues preventing the button from opening the video/modal.

## Proposed Changes

### 1. Update AI Voice Logic in JavaScript
I will refine the voice selection to prioritize male-sounding voices and ensure the speech engine is ready.

#### [MODIFY] [script.js](file:///C:/Users/sheik/OneDrive/Documents/resume/script.js)
- Update `speakIntroduction()` to find a male voice (e.g., "Google US English Male", "Microsoft David", or similar).
- Adjust pitch and rate for a professional masculine tone.
- Add robust `getVoices()` handling for different browsers.

### 2. Narration Script Update
I will use a script that introduces you personally:
*"Hi there! I am Sheik Jaith, a Full Stack Developer and AI enthusiast from India. I specialize in building fast, scalable web applications using Python, JavaScript, and modern frameworks. I love turning complex ideas into intuitive user experiences. Welcome to my portfolio!"*

### 3. Debug Button Interaction
Ensure the event listener is correctly attached and doesn't conflict with other scripts.

## Verification Plan

### Manual Verification
- Click the "Play Reel" button.
- Confirm the video modal opens instantly.
- Confirm a **Male AI voice** starts speaking the introduction.
- Ensure the voice stops immediately when the modal is closed.
