# Chatex development and deployment

## Install

For local development, use Node.js 22 or newer and pnpm 10.33.0. Clone the repository and preview the frontend:

```bash
git clone https://github.com/tsilva/chatex.git
cd chatex
pnpm install --frozen-lockfile
pnpm build
node scripts/serve.mjs --port auto
```

Open the URL printed by the server. To enable local rooms and transcription, follow the [local backend setup](room-deployment.md#local-development); it connects the frontend to a local Worker with an OpenAI API key and the correct allowed origin.

## Commands

```bash
pnpm typecheck    # check the Worker’s TypeScript
pnpm test:rooms   # test rooms and audio with an isolated mock provider
pnpm build        # build the frontend into dist/
```

## Room infrastructure

Keep the page visible. Microphone capture requires HTTPS or localhost. Overlapping speech can affect captions and speaker names. Voice profiles and single-phone diarization are deferred. A real multi-phone trial remains necessary. The canonical homepage is [Chatex](https://chatex.tsilva.eu/).

- The frontend runs on Vercel, with Cloudflare Workers coordinating rooms and forwarding audio to OpenAI. `CHATEX_API_URL` selects the backend at build time; `ALLOWED_ORIGINS` must include the frontend’s exact origin. Defaults, limits, provider adapters, and deployment commands are in the [deployment guide](room-deployment.md).
- The Python/Nemotron GPU experiment is retired from the active setup. Its server entry point blocks launches before loading dependencies, models or credentials; the source remains in [the recovery archive](../archive/diarization-spike/README.md), whose dependency-free manifest replaces the retired environment. The original dependency snapshot remains recoverable from Git history. Current development and deployments use the OpenAI-backed Worker.

Production delivery runs on pushes to `main` and supports manual secret rotations. See [production delivery](production-delivery.md) for destinations, access boundaries and failure behavior.
