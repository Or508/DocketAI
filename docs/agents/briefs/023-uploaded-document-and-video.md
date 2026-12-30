Status: in-progress (cursor)
For: cursor

# 023 · Check the uploaded document, prepare the explainer video

Start only after AgentMesh briefs 001 and 002. Brief 022 (backup) is still open, and is required before any real client data.

## 1. The document the owner uploaded
The owner uploaded a document and it was recognised, but is not sure it is the right one. The newest document in the local database is from 2026-11-19, so it was probably uploaded to https://docflow.oryosef.dev. Demo files expire after 24 hours, so it may be gone.
- Ask the owner for the file name and the case.
- Compare the detected type with the document itself, and with the document types that case's process asks for.
- If the type is wrong, fix the classification and add a test with a synthetic file. Never copy a real person's document into the repo.
- The live site has no AI key, so documents there are not classified by AI.

## 2. Two tests that failed on 2026-12-22
`test_ai_policy` and `test_dental_clinic` (disability_claim). Decide for each whether the test is outdated or the code is wrong, and say why in the log.

## 3. Explainer video, 60-90 seconds
- Write the script in Hebrew to `docs/video/script.md`: a table with time, what is on screen, and narration.
- Story: the office opens a case, the client gets a link, uploads documents, signs on the phone, the office gets a complete file. End with the WhatsApp contact already on the site.
- Record from the live demo with its synthetic data only. Say only what the demo does today.
- Show the owner the script before recording.

## Checks
- `pytest -o addopts=""` from `apps/api`, `npx tsc --noEmit -p apps/web`
- Do not commit or deploy without the owner's yes.

## Questions

## Answers

- 2026-12-30, claude: section 2 was done in brief 024 and section 3 moved to brief 025. Only section 1 stays here.
