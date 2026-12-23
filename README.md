# Pradeep KMT Bot — Vercel Edition

Owner / Developer: **Pradeep KMT**

This is a separate working copy for a Vercel-oriented edition.
The original repository is untouched:
https://github.com/Djpradeep123/Pradeep-Kmt-Bot

## Important deployment status

This is an isolated source copy, **not yet production-ready for Vercel**.
The original app uses a persistent Baileys WhatsApp connection, local filesystem data, in-memory state, reconnect loops, and timers. Those require architectural changes and persistent storage before reliable deployment.

## Safety

- No original WhatsApp session files, local database, user data, API keys, or .env file are included.
- Do not connect this project to the original WhatsApp session or production data.
- Do not enter production credentials until the Vercel conversion and security review are complete.
- Keep upstream license and attribution notices intact.

## Next engineering steps

1. Audit filesystem operations, Baileys lifecycle, timers and reconnect logic.
2. Separate dashboard requests from the long-running WhatsApp worker.
3. Design isolated persistent data/session storage and secret management.
4. Convert appropriate request endpoints to Vercel functions.
5. Test authentication, pairing, APIs and storage with non-production credentials.
6. Verify deployment behavior and document any WhatsApp connection continuity limits.
