# Scope for issue triage

The active scope is defined by the [Wayfinder — Payload as a reusable User Service map](https://github.com/JonatanGarbuyo/user-service-payload-poc/issues/1). GitHub is the source of truth if this summary differs from the map.

**In scope:** Evaluate whether Payload on Cloudflare Workers can be a reusable identity/user service, including operational constraints, environment isolation, provider auth, admin/reader boundaries, Astro integration and CDN-safe personalization, extensibility, costs, and reproducible deployed smoke evidence. If viable, prepare an implementation-ready spec after the decision tickets.

**Out of scope now:** Product feature implementation, editorial CMS/workflow, application-level multitenancy, paywall enforcement, analytics storage, modifying the existing User Service, and production deployment before an approved viability decision.

Issues requiring human architectural decisions are not implicitly suitable for AFK implementation. Follow `docs/agents/triage-labels.md`, but never apply triage labels to Wayfinder map/decision tickets.
