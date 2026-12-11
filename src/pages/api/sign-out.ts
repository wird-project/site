import type { APIRoute } from 'astro';
import { auth } from '../../auth';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const lang = (await request.clone().formData()).get('lang') === 'ar' ? 'ar' : 'en';
  const signedOut = await auth.api.signOut({ headers: request.headers, asResponse: true });
  const headers = new Headers({ location: `/${lang}/contribute/sign-in` });
  for (const cookie of signedOut.headers.getSetCookie()) headers.append('set-cookie', cookie);
  return new Response(null, { status: 303, headers });
};
