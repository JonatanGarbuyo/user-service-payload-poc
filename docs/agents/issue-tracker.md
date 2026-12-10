# Issue tracker: GitHub

The canonical tracker is **[JonatanGarbuyo/user-service-payload-poc](https://github.com/JonatanGarbuyo/user-service-payload-poc/issues)**, not the reference service or Matt Pocock's upstream repository. GitHub issue/PR state is authoritative; documents in this branch are workflow configuration, not a second tracker.

Use `gh` CLI (authenticated to this repo) for native relations and ordinary issue operations, or the connected GitHub API for supported mutations. Validate the target with `gh repo view JonatanGarbuyo/user-service-payload-poc --json nameWithOwner` before writing.

## Conventions

- Read: `gh issue view <number> --repo JonatanGarbuyo/user-service-payload-poc --json number,title,body,labels,assignees,comments`.
- Claim **first**, before work: `gh issue edit <number> -R JonatanGarbuyo/user-service-payload-poc --add-assignee @me`. Skip claimed tickets.
- Research/decision tickets: record findings in the ticket; leave closure to the coordinator. A ticket's resolution stays in its issue comments. The map contains short linked summaries, not duplicated reasoning.
- Specs and implementation tasks also live in GitHub Issues. `to-tickets` creates verifiable tracer-bullet vertical slices with explicit blockers.
- PRs are **not** a feature-request/triage surface. Create PRs only when the ticket requests an artifact/implementation or when explicitly instructed.
- Issue labels: `wayfinder:map` for the map; `wayfinder:research`, `wayfinder:prototype`, `wayfinder:grilling`, `wayfinder:task` for child tickets. Do **not** add ordinary triage labels to Wayfinder tickets.

## Wayfinding operations

- **Map:** [Wayfinder — Payload as a reusable User Service](https://github.com/JonatanGarbuyo/user-service-payload-poc/issues/1) is the canonical parent; issue titles are the human-readable ticket names.
- **Children:** issues #2–#9 are native sub-issues of #1 when links are materialized. Until then, use the map's temporary child index and `Part of #1` in the child bodies.
- **Blocking:** use GitHub's native issue dependencies; a ticket is ready when all its blockers are closed and it has no assignee. Until native links are materialized, respect `Blocked by: #<number>` in the issue body. Do **not** ignore the fallback just because a dependency lookup returns no edges.
- **Native setup:** run `bash scripts/bootstrap-wayfinder-tracker.sh` with authenticated `gh` on the branch or after merge. It verifies the repository, creates missing default triage labels, materializes existing child/dependency references, and checks them. **This setup is pending until that script successfully runs**.
- **Frontier:** query open, unassigned native child issues with zero open blockers, ordered by the map. When native links are not yet present, use the temporary child index and resolve `Blocked by` against the states of the referenced tickets.
- **Resolve (coordinator only):** comment with evidence/decision, close the ticket, then add a linked one-line outcome to the map's `Decisions so far` section. Remove the temporary child index only after native relationships have been verified.

## Native REST API operations

With a modern `gh` (`2.94+`), `gh issue edit --add-sub-issue` and `--add-blocked-by` can create edges. Otherwise use `gh api --method POST repos/<owner>/<repo>/issues/<parent>/sub_issues -F sub_issue_id=<database-id>` and `gh api --method POST repos/<owner>/<repo>/issues/<child>/dependencies/blocked_by -F issue_id=<blocker-database-id>`. IDs are GitHub issue database `id`, **not** the visible issue number.

This repository's initial setup uses the idempotent script above; never create replacement issues for the existing #2–#9.
