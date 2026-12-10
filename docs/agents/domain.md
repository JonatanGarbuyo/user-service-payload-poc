# Domain docs: single-context

Use the **single-context** layout described by `setup-matt-pocock-skills`.

## Before working on domain decisions

- Read root `GLOSSARY.md`, **if present**, for ubiquitous language.
- Read relevant ADRs under `docs/adr/`, **if present**, before proposing or implementing decisions.
- Read the active [Wayfinder map](https://github.com/JonatanGarbuyo/user-service-payload-poc/issues/1) and the individual decision ticket. Their unresolved questions are **not** established domain facts.

`GLOSSARY.md` and `docs/adr/` do not need to exist during initial bootstrap. Create/update the glossary through `domain-modeling` as terms become agreed; write an ADR only after a material architectural decision is reached. Do not populate either from speculation.

## Layout

```text
/
├── GLOSSARY.md              # created lazily
├── docs/
│   └── adr/                 # created lazily
└── src/
```

Keep one source of truth per term and decision. In tickets and tests use exact glossary vocabulary instead of accidental synonyms. Surface conflicts with an existing ADR explicitly rather than quietly overriding it.

This PoC is evaluating Payload as an alternative identity platform; do not transplant the reference service's domain boundaries before viability and identity-realm decisions are completed.
