## Product Specifications

When specifications exist, use `$private-skills_specs-author` for substantive work and
specification changes. Follow its shared read/reuse cadence, provisional-scenario
guidance, proportional detail, decision-based approval, and closing intent check.
The maintained procedure is `/Users/tsilva/.agents/skills/private-skills_specs-author/SKILL.md`.

## Secrets

Local Worker development uses explicitly configured server environment values. Keep provider credentials out of the static
frontend. Production synchronization remains a separately authorized trusted
operation against its pinned existing Worker and Production source. Test it with
`pnpm test:production-sync`; never run the real synchronization for local checks.
Use `pnpm test:rooms` with its mock provider; do not start paid microphone or
transcription sessions for migration verification. Preserve existing dependency,
CI and license work.
