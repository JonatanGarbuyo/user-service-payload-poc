# Claude Code

This project uses the Payload CMS skill at `.claude/skills/payload/`.
Start with `.claude/skills/payload/SKILL.md` for a quick reference, then see `.claude/skills/payload/reference/` for detailed docs.

## Engineering agent contract

This repository is an **evidence-gathering Payload proof of concept**, not the implementation of the existing User Service. Read the live GitHub issues and source before choosing work. The [Wayfinder map](https://github.com/JonatanGarbuyo/user-service-payload-poc/issues/1) defines the destination and boundaries; the [reference service](https://github.com/ingalatech/user-service-platform) is read-only comparative evidence, not a code or architecture template.

ChatGPT plans, coordinates, and reviews; delegated agents implement bounded assigned tasks. The human runs local CI and approves decisions when needed. A task agent must not claim a second Wayfinder ticket or merge/close their own work.

## Agent skills

### Issue tracker

Specs, Wayfinder maps, decisions, research, and implementation tickets live in **GitHub Issues for this repository**. See `docs/agents/issue-tracker.md`.

### Triage labels

Use the default Matt Pocock vocabulary: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, and `wontfix`. Do **not** apply triage labels to Wayfinder tickets, which use `wayfinder:*` labels. See `docs/agents/triage-labels.md`.

### Domain docs

Use a **single-context** layout. Read `GLOSSARY.md` if it exists and relevant ADRs under `docs/adr/` before proposing domain changes. Create them lazily when a domain decision is made. See `docs/agents/domain.md`.

### Installed skills

The pinned Matt Pocock skills are under `.agents/skills/`; `.claude/skills/` links to the same copies. Inspect their actual `SKILL.md` and referenced companion files, never reconstruct skill instructions from memory. Pin and integrity instructions: `docs/agents/skills.md` and `skills-lock.json`. The existing Payload skill is independent and must be preserved.

## Required workflow

1. For substantial decisions use `wayfinder` on [the map](https://github.com/JonatanGarbuyo/user-service-payload-poc/issues/1). Claim a single available ticket by assignment **before** work. Resolve HITL tickets with the human; do not answer on their behalf.
2. For a bounded research or bootstrap task, record evidence in its issue. Use a task branch, and a PR when the ticket explicitly requests code/document changes; otherwise follow the ticket's research handoff.
3. Once the route is clear, use `to-spec`, then `to-tickets`, then `implement`/TDD where applicable, and independent `code-review`. The coordinator owns merging and ticket closure.
4. Keep blockers as **native GitHub dependencies** and tickets as sub-issues when available. Follow `docs/agents/issue-tracker.md` for fallback rules and the bootstrap procedure.
5. Before finishing, verify relevant behavior/contracts, record commands/results and limitations, update issue/PR, and stop at the assigned ticket boundary.

## Guardrails

- Do not implement product functionality as part of decision research or bootstrap work.
- **Do not write tautological tests.** Prefer public behavior and repository contracts over implementation details.
- Do not infer the architecture of this Payload PoC from the reference service. Its Worker/Hono/Better Auth/Drizzle structure is not adopted here.
- Keep Payload-specific guidance in `.claude/skills/payload/` intact. Follow actual Payload/Next/Cloudflare configuration and the repo's own tooling.
- Canonical environments are `local`, `sandbox`, and `production`; isolation is by **deployment**, never application multitenancy. Treat current environment wiring as **under investigation**, not production-safe.
- No production mutation, remote database reset/migration, or secrets disclosure without explicit authorization. Do not assume local preview bindings are local-only.
- Public Astro content must remain CDN-cacheable; cookies are permitted if authentication/cache boundaries are correct.
- Only reference issues/PRs, ADRs, and observed tests for claims of completion. Record open questions instead of inventing decisions.
- Use isolated branches for tasks, do not modify the reference repository, and do not merge/close tickets without the coordinator's approval.
