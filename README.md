# Pradeep KMT Bot — Vercel Edition

Owner / Developer: **Pradeep KMT**

Separate Vercel deployment copy. The original repository remains untouched:
https://github.com/Djpradeep123/Pradeep-Kmt-Bot

## Vercel scaffold

- Express app is exposed through `api/index.js`.
- `vercel.json` routes dashboard and API requests to the function.
- Runtime-created files are directed to `/tmp` when running on Vercel.

## Important limitations

This is a Vercel deployment scaffold, **not a verified 24/7 WhatsApp bot**.

The source still uses Baileys, local files, in-memory socket state, reconnect timers, and scheduled posting. Vercel Functions are request-driven and `/tmp` is temporary and instance-local. The app does not restore saved WhatsApp sessions or start Telegram long-polling automatically on Vercel. A WhatsApp connection, timers, or stored data may be lost between invocations or when an instance is recycled. Pairing and continuous auto-posting therefore cannot be promised to work reliably on Vercel alone.

The original Termux/local version has not been changed.

## Deploy

1. Import this repository into Vercel.
2. Keep the framework preset as **Other** and use the repository root.
3. Let Vercel install dependencies and deploy using `vercel.json`.
4. Test only with a non-production account. Do not upload the original `.env`, WhatsApp session, or data folder.

## Security

- No original WhatsApp session files, local database, user data, API keys, or `.env` file are included.
- Do not connect this project to the original WhatsApp session or production data.
- Add secrets only in Vercel Project Settings → Environment Variables; never commit them.
- Keep upstream license and attribution notices intact.
