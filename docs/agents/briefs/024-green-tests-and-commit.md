Status: done
For: cursor

# 024 · Make the tests green, then ask to commit and push

Claude's budget is short: do this without waiting for a Claude review. This replaces section 2 of brief 023.

## 1. Two failing tests (still failing on 2026-12-29)
From `apps/api`: `.venv\Scripts\python.exe -m pytest -q -o addopts="" tests/test_ai_policy.py tests/test_dental_clinic.py` gives 2 failed, 13 passed.
- `test_with_ai_off_documents_and_chat_never_reach_a_model`
- `test_the_catalog_shows_each_profession_its_own_processes` (the `disability_claim` process)

For each, decide whether the test is outdated or the code is wrong, and write why in the log. The AI-off one guards a privacy promise: if a document or chat can reach a model while AI is off, fix the code, never the test.

## 2. Full checks
`pytest -o addopts=""` from `apps/api`, `npx tsc --noEmit -p apps/web`, `npm run build -w web`. Report the test count: the resume says 486.

## 3. Commit and push
Ask the owner first. The branch is 4 commits ahead of origin, and `docs/video/` is untracked. Do not deploy without a separate yes.

## 4. Video
Show the owner `docs/video/script.md`. Record only after the owner approves it.

## Questions

- Sections 1 and 2 are done (486 passed). Waiting for the owner's yes to commit and push, and for approval of `docs/video/script.md`.

## Answers

- 2026-12-30, owner: commit, push and the script are approved (commit 15d7547 is on origin). The script was then rewritten; brief 025 records the new one.
