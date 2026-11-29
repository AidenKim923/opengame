---
name: openmotion-decision-picker
description: When the user must pick one of several options (UI mockups, concept art or any image-based game asset), put the options on a local web page (localhost:5090) so the user chooses there, then read the choice back and apply it. Use for "let me pick", "show me several versions", or any comparison and selection of UI or asset concepts.
---

# Decision picker page (localhost:5090)

Scope: UI mockups and every game asset made from images. Small questions without images are asked in the chat instead.

The skill ships its own server, `scripts/decision-server.mjs`. It needs Node.js 18 or newer and no dependencies.

## Inputs

- Candidate images, from an image-generation step, from the user, or from files already in the project. Keep them under `.agent-output/concepts/{date}/{name}.png`.
- A short question, and for each option a label, a one-line summary, pros and cons.

## Steps

1. Write `.agent-output/decisions/{id}.json`. `id` uses only ASCII letters, digits, `_` and `-`.
   ```json
   {
     "id": "lobby-ui-layout",
     "title": "Lobby UI layout",
     "question": "Which direction should we take?",
     "created": "2026-01-01T10:00:00Z",
     "options": [
       {"id": "a", "label": "Option A", "summary": "One-line summary", "pros": ["upside"], "cons": ["downside"],
        "image": "concepts/2026-01-01/lobby-a.png", "recommended": true},
       {"id": "b", "label": "Option B", "summary": "...", "pros": [], "cons": []}
     ]
   }
   ```
   `image` is relative to `.agent-output/`; only images under `concepts/` or `decisions/` are served. Mark the recommendation with `recommended: true`. Write pros and cons in the frame of `openmotion-present-alternatives`.
2. Start the server from the project root with `node <skill folder>/scripts/decision-server.mjs`. It prints the URL (default `http://localhost:5090/`). Tell the user to open it and choose. Never ask them to copy results or paste anything into the chat.
3. When the user says they chose, read `.agent-output/decisions/{id}.choice.json` (`optionId`, `note`, `chosenAt`) and apply it. If the file does not exist, they have not chosen yet. Do not poll in a loop.
4. Record the confirmed result in the project docs as current fact, and note the work in the handoff (see `openmotion-write-handoff`).
5. Stop the server when done (Ctrl+C, or end the process the agent started).

## Rules

- The server listens on `127.0.0.1` only and checks the Host and Origin headers. Set `PORT=5091` to change the port.
- The user can change their mind by choosing another option. Re-read `choice.json` right before applying.
- Never put original purchased-asset files, other people's work or personal information on the page.
- Add `.agent-output/` to `.gitignore` unless the team wants decisions committed.

## Review checks

- The decision JSON parses and every `image` path resolves under `.agent-output/`.
- The page lists the options with the recommended one marked.
- `choice.json` was read after the user said they chose, not assumed.
