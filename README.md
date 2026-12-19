# Remove Quick

Next.js App Router version of the Remove Quick website.

## Run locally

Install Node.js 20.9 or newer, then run:

```sh
npm install
npm run dev
```

Open http://localhost:3000.

## Production

```sh
npm run build
npm start
```

Audit requests are stored in `data/audit-requests.jsonl` on the server. The public API returns only the request count. This local file storage requires a writable persistent disk and a single server instance. For serverless or multi-instance deployment, replace it with a shared database and configure data retention before collecting real contact details.
