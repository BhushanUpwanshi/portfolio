// Langfuse tracing for the chat assistant. Off unless LANGFUSE_PUBLIC_KEY and LANGFUSE_SECRET_KEY are set;
// without them every tracing call is a no-op and nothing leaves the server.
import { LangfuseSpanProcessor } from '@langfuse/otel';
import { NodeTracerProvider } from '@opentelemetry/sdk-trace-node';

export const tracingOn = !!(process.env.LANGFUSE_PUBLIC_KEY && process.env.LANGFUSE_SECRET_KEY);

// One processor per server instance, kept on globalThis so dev hot reloads don't stack providers.
const g = globalThis as { __langfuse?: LangfuseSpanProcessor };

export function initTracing() {
  if (!tracingOn || g.__langfuse) return;
  // The default filter only exports Langfuse and LLM spans, so Next.js's own spans stay out.
  g.__langfuse = new LangfuseSpanProcessor({ environment: process.env.VERCEL_ENV ?? 'development' });
  new NodeTracerProvider({ spanProcessors: [g.__langfuse] }).register();
}

// Serverless functions freeze after the response, so send buffered spans before that.
export const flushTracing = () => g.__langfuse?.forceFlush() ?? Promise.resolve();
