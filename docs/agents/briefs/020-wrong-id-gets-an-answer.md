Status: done
For: claude

# Brief 020: a wrong ID gets an answer

Found in brief 018. When a client writes «שם אורי» and, on the next line, «תז 123456789» (an ID with a bad check digit), the ID is dropped without a word, and the next question asks for it again. The client never hears that the number is wrong.

## Cause
`_HEBREW_WORD` in `apps/api/app/services/chat_collector.py` lets a name cross a line break (`\s+`). So «שם אורי\nתז» is caught as one name. `_take` stops the name at the stop word «תז» and keeps «אורי», but it deletes the whole match from the text, the label «תז» included. `_LABELED_ID` never sees it, and the unlabeled fallback accepts only valid numbers.

## Ownership for this brief only
- Mine: `apps/api/app/services/chat_collector.py`, `apps/api/tests/test_chat_collector.py`.
- Not touched: `apps/web/**` (Cursor has brief 019 there), everything else in `apps/api`.

## What changes
1. A name never crosses a line break (`[^\S\n]+` instead of `\s+`).
2. `_take` removes from the text only the words it kept. A stop word and the text after it stay for the next pattern.
3. A labeled wrong ID now reaches `validate_field` and returns its error. A valid ID still fills, with or without a label.

## Checks
- The brief 018 message still fills all seven fields.
- The same message with 123456789 stores no ID and returns the ID error, on its own line and on the same line as the name.
- Owner, from apps/api: `.\.venv\Scripts\python.exe -m pytest tests/test_chat_collector.py tests/test_chat_stream.py tests/test_portal.py -o addopts="" -q`
