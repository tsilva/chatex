<p align="center">
  <img src="logo.png" alt="Chatex logo" width="220" />
  <br />
  <!-- repo-tagline:start -->
  <strong>💬 Follow conversations with live captions 👥</strong>
  <!-- repo-tagline:end -->
</p>

<p align="center">
  <a href="https://github.com/tsilva/chatex/actions/workflows/ci.yml?query=branch%3Amain"><img src="https://img.shields.io/github/actions/workflow/status/tsilva/chatex/ci.yml?branch=main&amp;label=CI" alt="CI workflow status on main" /></a>
  <a href="https://github.com/tsilva/chatex/actions/workflows/production-delivery.yml?query=branch%3Amain"><img src="https://img.shields.io/github/actions/workflow/status/tsilva/chatex/production-delivery.yml?branch=main&amp;label=Deploy" alt="Production delivery workflow status on main" /></a>
  <a href="https://github.com/tsilva/chatex/blob/main/docs/development.md"><img src="https://img.shields.io/badge/Node.js-22%2B-blue" alt="Node.js 22+" /></a>
  <a href="https://github.com/tsilva/chatex/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue" alt="MIT license" /></a>
</p>

Chatex helps deaf people and their friends follow a conversation on their phones. Each speaker gets named live captions. Anyone can type a reply. Supported languages include European Portuguese.

## Start a conversation

1. [Open Chatex](https://chatex.tsilva.eu) on each phone. Enter your name, create a room and share its QR code or invitation link.
2. Once a second person joins, the host can start the conversation. Keep the page visible. Only speakers need microphone permission.
3. Speak on one phone and look for the caption on the other. Names identify phones. Nearby voices or overlapping speech can cause mistakes.

Rooms hold two to six people and expire after an hour. Ending a room or letting it expire deletes its captions. The service allows ten new rooms per UTC day.

The room app streams audio to OpenAI for transcription without storing it. Provider charges apply. Participants need no API key. After a reload, reactivate the microphone.

[Local preview, backend setup and deployment](docs/development.md)

## License

[MIT License](LICENSE).
