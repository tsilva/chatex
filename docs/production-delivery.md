# Production delivery

Successful push CI on `main` triggers `.github/workflows/production-delivery.yml`.
The release checks the commit and scans for secrets. It uses pinned workflows
from `tsilva/.github` to publish the room Worker, update its runtime key and
deliver the prebuilt frontend. Keep automatic Vercel Git deployments disabled.

Automatic delivery accepts only successful main-push CI from this repository,
for the same SHA as the delivery run and the current head of `main`. The CI
workflow path, immutable repository IDs, run ID and rerun attempt are checked
again against GitHub before secret access. Failed, cancelled, forked, stale or
superseded runs cannot deploy. Manual and secret-change relay dispatches remain
available, but fail immediately if the latest exact-commit CI is not already
successful. CI artifacts and caches are not imported into the trusted sync job.

## Credential boundaries

Infisical holds the application keys and separate Cloudflare and Vercel
deployment credentials. The shared GitHub OIDC reader has Viewer access to
its assigned vaults. Its policy restricts repository and owner IDs, Production
context, main-branch callers and pinned reusable workflows. Inside the trusted
job the reader can reach multiple projects. The shared registry and exact
caller checks limit which keys each operation may use.

Only the trusted Chatex Worker job reads `CLOUDFLARE_API_TOKEN` from
`chatex-cloudflare-broker` at Production `/`. The frontend broker uses its
own Vercel vault. Neither application build receives deployment credentials
or an Infisical token. No GitHub Actions secret is needed for either provider.

The shared [trust contract](https://github.com/tsilva/.github/blob/main/.github/actions/production-delivery/README.md)
defines the mappings and tests. When changing the delivery workflow or Worker
configuration, update the corresponding shared registration before adoption.

## Release order and recovery

1. A job without deployment credentials builds a single Worker module using
   locked dependencies. The pinned `chatex-worker.yml` job verifies the artifact
   against its run, commit, file name, size and digest before sending it to
   Cloudflare. It never executes the module.
2. The job publishes only to `chatex-rooms`, preserving existing variables,
   Durable Object namespaces, rate limiting and secret bindings. It checks
   the previous version and the new deployment, then writes only
   `OPENAI_API_KEY` from `chatex-production` at Production `/`. It verifies
   the binding metadata and Worker health without starting a transcription.
3. `vercel-fleet.yml` syncs the public analytics setting. The separate
   `broker-sentry.yml` workflow publishes and verifies the frontend assets
   before staging the sealed build. It verifies the deployment before
   promotion. Staging alone skips both Worker operations and the analytics sync.

A failed check stops subsequent release steps. The Worker can already be live
when a later step fails. Check its active version, health and previous bindings
before retrying. For an authorized rollback, select the last verified compatible
Worker version and the previous ready Vercel deployment independently. Recheck
Worker health and the protected domain after recovery. Keep the two Cloudflare
accounts separate. The room Worker credential must never manage the relay.

Automatic secret-change delivery uses a standalone Cloudflare Worker with a private GitHub App, independent of application deployments. Each registered application vault's signed General webhook is restricted to `prod`, `/`, and `secrets.modified`. The relay receives event metadata and never fetches application secrets. It verifies raw-body HMACs and timestamps, stores pending routing metadata durably, coalesces bursts and retries dispatches during GitHub outages. A per-repository installation token starts only the fixed entry workflow on `main`. The relay endpoint is `https://production-deployment-relay.tsilva-production-delivery.workers.dev/infisical`. Webhook activation and per-app live verification are required before calling the automatic path operational.

Use **Actions → Production delivery → Run workflow → main** to recover after fixing a failed workflow. A relay acknowledgement confirms durable acceptance, and a GitHub dispatch acknowledgement confirms only that the run was accepted. Neither confirms deployment success. There is no polling schedule. Check issuer expiry dates and rotate deployment credentials before expiry.

Keep native Infisical syncs disabled for these bindings. Rotate deployment
credentials in their respective Infisical projects and verify a full release.

## Staging a prebuilt deployment

Use **Actions → Production delivery → Run workflow → main** with **stage_prebuilt** selected to build and verify a Vercel deployment while production domains keep serving the live release. Leave the option clear for a production delivery.

## Sentry release monitoring

The Production build supplies `PUBLIC_SENTRY_DSN` from public Config. The shared workflow seals browser source maps, then uploads them to `tsilva/chatex` under the exact deployment commit using the trusted Production job. Promotion requires Sentry to confirm the upload. The app build and Vercel runtime never receive the upload key.

## Production analytics

A separate trusted sync copies `PUBLIC_GA_MEASUREMENT_ID` from the Chatex
Production vault root to Vercel as public Config. The browser loads GA4 only
after a visitor opts in on `chatex.tsilva.eu`. The page-view event uses the site
root and hostname, with no room URL, invitation parameters, or referrer.

## Protected delivery through Cloudflare

Keep Vercel Authentication enabled on `chatex.tsilva.eu`.
The repository is public, but the deployed app requires Vercel sign-in.
Set both `Cloudflare-CDN-Cache-Control` and `CDN-Cache-Control` to
`no-store` on every path in `vercel.json`, including static files.

After deployment or rollback, request `/` and a same-origin path twice without
cookies or redirect following. Both must redirect to Vercel SSO with
`Cache-Control: no-store`. Reject a cache hit, a challenge or public content.
The separate room Worker keeps its existing access controls.

## Public assets behind a protected application

Keep Vercel Authentication enabled on all deployments. The shared release
workflow publishes the following files to `assets-chatex.tsilva.eu`
using immutable release URLs. Browser code, QR module and stylesheet are public.
Keep the audio worklet and runtime configuration on the application origin.

The frontend build appends the QR module’s SHA-256 in `?v=` to its import.
The publisher checks the exact import and a Cloudflare cache hit for that
version before staging.

Require matching hashes, CORS and cache headers before staging. A staged
deployment can trigger a stylesheet request that caches a missing file.
After deployment or rollback, verify signed-in rendering and CDN cache hits.
Signed-out visits to the app must still redirect to Vercel SSO with
`no-store` and no shared cache hit. Retain prior assets for rollback.
