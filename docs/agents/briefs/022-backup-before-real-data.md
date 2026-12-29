Status: open
For: cursor

# Brief 022: real data needs a backup that has been restored once

The live demo is up on docflow.oryosef.dev (Railway). The owner wants the next step: a first real law office on two real cases. The privacy page says, correctly, that there is no backup today. Before one real file goes in, that has to change. Do not change the privacy text yet: it changes only after the backup runs.

## Ownership for this brief only
- Yours: deployment config, a scheduled job, and `scripts/**` if a backup script is needed. Also `docs/deploy/**`.
- Do not edit: `apps/web/app/(legal)/**` (the wording changes after this works), `apps/api/app/**` unless the job needs one entry point, `docs/agents/site-plan.md`.
- Do not buy anything or change a plan. If something costs money, write what and how much under «Questions» in `status.md`, and stop for the owner.

## What must be true
1. The production database is backed up at least once a day, to a place that is not the same Railway volume.
2. The uploaded files are backed up too, or they live where a copy already exists. Say which one is true.
3. **One restore was actually done:** from the latest backup into a fresh, empty database, followed by a count check (number of cases, documents, users) against production. A backup that was never restored does not count.
4. Who can read the backup, and that it is encrypted at rest. One line each.
5. The region of every place that holds data, written once: database, files, backup.

## Write under «Results»
- Where the backup goes, how often, and how long it is kept.
- The restore you did: date, row counts before and after.
- Anything that costs money, with the price, and that you did not buy it.
- The exact sentence the privacy page should get afterwards. Claude checks it against these results before it goes in.

## Do not
- Do not put real client data in to test. Use the demo office or a test case.
- Do not open the signing link before the pages are in. That stays as it is.

## Results
(Cursor writes here.)
