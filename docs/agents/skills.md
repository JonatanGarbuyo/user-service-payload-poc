# Pinned agent skills

Vendor source: [mattpocock/skills](https://github.com/mattpocock/skills), pinned to commit `de544d8daf3a6da0c6e55fee8b0c136bef0b1b8e` (snapshot consulted on 2026-12-10).

- Actual source files, including companion instructions and agent metadata, are vendored in `.agents/skills/<name>/`.
- `.claude/skills/<name>` points to `../../.agents/skills/<name>` for single-copy installation; Payload's existing `.claude/skills/payload/` stays separate and unchanged.
- `skills-lock.json` lists every vendored upstream file and its immutable upstream **Git blob SHA-1**. This is a repository-owned pin manifest, **not** the `skills.sh` computed-hash format. No npm or application dependencies were installed.
- Verify the pinned files and symlink targets using `node scripts/verify-vendored-skills.mjs`. This checks actual bytes against Git object IDs, not merely manifest presence.
- Refresh intentionally, not automatically: inspect upstream changes; select a new commit; replace the vendored files; regenerate the lock manifest; run verification; independently review changes in a PR. Do not mix an upstream upgrade with a product feature.
- Available skills cover Wayfinder/triage, research/grilling/prototyping, to-spec/to-tickets, implement/TDD and code review/PR, plus handoff and domain modeling.

**Harness note:** OpenCode/agent tools that discover `.agents/skills` see the vendored copies. Claude Code sees the same set under `.claude/skills`. Symlink support is required; if your local environment does not materialize symlinks, fix checkout support rather than copying divergent skill versions.
