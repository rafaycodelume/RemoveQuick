import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.AUDIT_EMAIL_FROM;
  const to = process.env.AUDIT_EMAIL_TO;
  if (!apiKey || !from || !to) {
    return NextResponse.json({ error: 'Email delivery is not configured yet.' }, { status: 503 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }

  const value = body?.args?.value;
  const key = body?.args?.idempotency_key;
  const fields = ['business_name', 'business_link', 'contact_name', 'contact', 'review_text', 'requested_at'];
  if (body?.action !== 'records.create' || body?.args?.collection !== 'audit_requests' ||
      !value || typeof value !== 'object' || typeof key !== 'string' ||
      !/^audit-[a-zA-Z0-9-]{1,100}$/.test(key) ||
      !['business_name', 'business_link', 'contact_name', 'contact'].every(
        (field) => typeof value[field] === 'string' && value[field].trim().length > 0
      ) || fields.some((field) => value[field] != null && (typeof value[field] !== 'string' || value[field].length > 10000))) {
    return NextResponse.json({ error: 'Please check your form details.' }, { status: 400 });
  }

  const text = [
    'New Remove Quick audit request',
    '',
    'Business: ' + value.business_name,
    'Google Maps link: ' + value.business_link,
    'Contact name: ' + value.contact_name,
    'Contact: ' + value.contact,
    'Urgent: ' + (value.urgent === true ? 'Yes' : 'No'),
    'Review: ' + (value.review_text || 'Not provided'),
    'Requested at: ' + (value.requested_at || 'Not provided'),
  ].join('\n');

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + apiKey,
        'Content-Type': 'application/json',
        'Idempotency-Key': key,
      },
      body: JSON.stringify({ from, to: [to], subject: 'New Remove Quick audit request', text }),
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) {
      return NextResponse.json({ error: 'Email could not be sent. Please try again.' }, { status: 502 });
    }
    return NextResponse.json({ data: { created: true } });
  } catch {
    return NextResponse.json({ error: 'Email could not be sent. Please try again.' }, { status: 502 });
  }
}
