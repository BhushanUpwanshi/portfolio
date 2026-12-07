// POST /api/chat  { message, history?, sessionId? }  ->  { reply } | { error }
import { after } from 'next/server';
import { propagateAttributes, startActiveObservation } from '@langfuse/tracing';
import { allowedOrigin, answer, buildContents, MAX_MSG, rateLimited } from '@/lib/chat';
import { flushTracing, initTracing } from '@/lib/langfuse';

export const maxDuration = 30; // room to fall back through several busy models

initTracing();

const json = (body: object, status: number) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

export async function POST(req: Request) {
  if (!allowedOrigin(req.headers.get('origin') ?? req.headers.get('referer'))) return json({ error: 'Forbidden' }, 403);

  const ip = (req.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'unknown';
  if (rateLimited(ip)) return json({ error: 'Too many questions. Please try again in a few minutes.' }, 429);

  const body = await req.json().catch(() => ({}));
  const message = typeof body?.message === 'string' ? body.message.trim() : '';
  if (!message) return json({ error: 'Missing message' }, 400);
  if (message.length > MAX_MSG) return json({ error: `Please keep questions under ${MAX_MSG} characters.` }, 400);

  if (!process.env.GEMINI_API_KEY) return json({ error: 'Chat is not configured' }, 500);

  // Random id the widget makes per page load. Groups one visitor's questions in Langfuse; the IP is never sent.
  const sessionId = typeof body?.sessionId === 'string' && /^[\w-]{8,64}$/.test(body.sessionId) ? body.sessionId : undefined;
  after(flushTracing);

  return propagateAttributes({ sessionId, traceName: 'chat', tags: ['portfolio-chat'] }, () =>
    startActiveObservation('chat', async span => {
      span.update({ input: message });
      try {
        const { status, body: out } = await answer(buildContents(message, body.history));
        span.update({ output: out.reply ?? out.error, metadata: { httpStatus: status }, ...(status === 200 ? {} : { level: 'ERROR', statusMessage: out.detail ?? out.error }) });
        return json(out, status);
      } catch (e) {
        console.error('chat', (e as Error).name, (e as Error).message);
        span.update({ level: 'ERROR', statusMessage: (e as Error).message });
        return json({ error: 'The assistant took too long. Please try again.' }, 504);
      }
    }));
}
