import { NextResponse } from 'next/server';
import { mkdir, readFile, appendFile } from 'node:fs/promises';
import path from 'node:path';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

type Entry = { key: string; value: Record<string, unknown> };
const directory = path.join(process.cwd(), 'data');
const file = path.join(directory, 'audit-requests.jsonl');
let queue: Promise<unknown> = Promise.resolve();

async function entries(): Promise<Entry[]> {
  try {
    const content = await readFile(file, 'utf8');
    return content.split('\n').filter(Boolean).map((line) => JSON.parse(line) as Entry);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return [];
    throw error;
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (body?.args?.collection !== 'audit_requests') {
      return NextResponse.json({ error: 'Unknown collection.' }, { status: 400 });
    }
    if (body.action === 'records.list') {
      return NextResponse.json({ data: { count: (await entries()).length } });
    }
    if (body.action === 'records.create') {
      const value = body.args.value;
      const key = body.args.idempotency_key;
      if (!value || typeof value !== 'object' || typeof key !== 'string' ||
          !['business_name', 'business_link', 'contact_name', 'contact'].every(
            (field) => typeof value[field] === 'string' && value[field].trim().length > 0
          )) {
        return NextResponse.json({ error: 'Missing required details.' }, { status: 400 });
      }
      const operation = queue.then(async () => {
        if ((await entries()).some((entry) => entry.key === key)) return;
        await mkdir(directory, { recursive: true });
        await appendFile(file, JSON.stringify({ key, value }) + '\n', 'utf8');
      });
      queue = operation.catch(() => {});
      await operation;
      return NextResponse.json({ data: { created: true } });
    }
    return NextResponse.json({ error: 'Unknown action.' }, { status: 400 });
  } catch {
    return NextResponse.json({ error: 'Unable to process request.' }, { status: 500 });
  }
}
