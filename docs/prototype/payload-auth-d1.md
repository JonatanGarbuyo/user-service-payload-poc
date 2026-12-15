# Throwaway Stage 1 candidate — NOT VALIDATED
Baseline c66bc7e64c4cd4c7cff29b7c30c1d1084dbf10fe; upstream [cd8439b4](https://github.com/payload-auth/payload-auth/tree/cd8439b4bd7ec672879685fc281c7b2bb441abe0). Candidate pins payload-auth 1.8.0, Better Auth/core/passkey 1.6.25, zod 4.3.6. Registry integrity and transitive resolution unverified; existing lockfile intentionally not regenerated remotely.

From original checkout, using supported Node/pnpm, no copied credentials or env files:
```sh
git fetch origin
git worktree add -b prototype/payload-auth-d1 ../payload-auth-d1 origin/prototype/payload-auth-d1
cd ../payload-auth-d1
node scripts/prototype-local.mjs preflight
npm view payload-auth@1.8.0 version dist.integrity peerDependencies --json
npm view better-auth@1.6.25 version dist.integrity --json
node scripts/prototype-local.mjs setup
node scripts/prototype-local.mjs dev
```
Inspect printed scratch targets and ensure no Cloudflare credentials accessible, preferably clean OS account/container. Guard is static and not proof of all credential sources. Setup generates separate scratch migrations, types/import map and lockfile. Inspect SQL and actual local binding resolution. Stop on errors; CLI flags/persistence alignment unverified. Never deploy.

Open http://localhost:3000/admin and bootstrap via plugin UI with invented credentials, then logout/login/reload; verify admin Media access. Run separately:
```sh
node scripts/prototype-smoke.mjs
```
Stop dev, run `node scripts/prototype-local.mjs preview`, repeat browser and HTTP checks against actual workerd. Reader admin UI denial must be checked in separate browser context. Record sanitized status, timings, schema/indexes, and runtime errors. No raw cookies, invite tokens, hashes or credentials.

## Static findings
- Public plugin and Next handler documented upstream. Native local auth disabled; generated roles user/admin provisional. Adapter uses Payload Local API and numeric/text ID conversion, runtime unverified.
- Transaction callback simply invokes callback(this); no shared request transaction. D1 multi-write rollback not guaranteed. Admin invite consumption and role assignment separate. Inspect row counts and orphan accounts after duplicate signup, concurrent login and injected failure. Upstream development fixture PostgreSQL / Payload 3.79.1.
- Strategy gets session with disableRefresh then reloads user. Cookie cache disabled. Smoke checks old cookie after logout and second session; all-session revocation and concurrent revocation remain pending.
- Generated account access allows self read; hidden password UI is not proof of API secrecy. Inspect REST responses for hash/token disclosure, role mutation via both APIs, admin bootstrap invite replay and race.
- Expected Better Auth default scrypt; exact KDF and parameters, CPU/memory must be verified against installed source and runtime. Payload PBKDF2 retained but not evidence of Better Auth hashing.
- No runtime, lockfile, package integrity, migration SQL, admin UI, full concurrency or all-session revoke evidence yet. No final realm/environment decision. Stage 2 not authorized.
