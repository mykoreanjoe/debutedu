import { createHash, timingSafeEqual } from 'node:crypto';

const destination = 'https://debut-learning-hub.dmanger.chatgpt.site';
const formPath = '/study-room#learning-map-title';

function redirectTo(location: string) {
  return new Response(null, {
    status: 303,
    headers: { Location: location, 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer' },
  });
}

export async function POST(request: Request) {
  const configured = process.env.DEBUT_LEARNING_ENTRY_DIGEST;
  if (!configured || !/^[0-9a-f]{64}$/.test(configured)) {
    return redirectTo('/study-room?entry=unavailable#learning-map-title');
  }

  const contentType = request.headers.get('content-type') ?? '';
  if (!contentType.startsWith('application/x-www-form-urlencoded')) {
    return redirectTo(formPath);
  }

  try {
    const reader = request.body?.getReader();
    if (!reader) return redirectTo(formPath);
    const decoder = new TextDecoder();
    let body = '', bytes = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > 512) {
        await reader.cancel();
        return redirectTo(formPath);
      }
      body += decoder.decode(value, { stream: true });
    }
    body += decoder.decode();
    const code = (new URLSearchParams(body).get('code') ?? '').trim().toLowerCase();
    if (/^[a-z0-9]{1,32}$/.test(code)) {
      const received = createHash('sha256').update(code).digest();
      if (timingSafeEqual(received, Buffer.from(configured, 'hex'))) return redirectTo(destination);
    }
  } catch {
    // Treat malformed submissions the same as an incorrect code.
  }
  return redirectTo('/study-room?entry=invalid#learning-map-title');
}
