import type { APIRoute } from 'astro';
import { github } from '../../../github';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const payload = await request.text();
  const signature = request.headers.get('x-hub-signature-256');
  if (!signature || !(await github.webhooks.verify(payload, signature))) {
    return new Response(null, { status: 401 });
  }
  await github.webhooks.receive({
    id: request.headers.get('x-github-delivery'),
    name: request.headers.get('x-github-event'),
    payload: JSON.parse(payload),
  } as Parameters<typeof github.webhooks.receive>[0]);
  return new Response(null, { status: 204 });
};
