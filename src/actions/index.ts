import { env } from 'cloudflare:workers';
import { ActionError, defineAction } from 'astro:actions';
import { z } from 'astro/zod';
import { eq } from 'drizzle-orm';
import { auth, db } from '../auth';
import { user } from '../db/schema';
import { langs } from '../i18n';

const oneLine = /^[^\r\n]+$/;

async function passedTurnstile(token: string, ip: string | null) {
  const body = new FormData();
  body.append('secret', env.TURNSTILE_SECRET_KEY);
  body.append('response', token);
  if (ip) body.append('remoteip', ip);
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
  const outcome: { success: boolean } = await res.json();
  return outcome.success;
}

export const server = {
  contact: defineAction({
    accept: 'form',
    input: z.object({
      name: z.string().trim().min(1).max(100).regex(oneLine),
      email: z.email(),
      message: z.string().trim().min(1).max(5000),
      'cf-turnstile-response': z.string().min(1),
    }),
    handler: async ({ name, email, message, 'cf-turnstile-response': token }, ctx) => {
      if (!(await passedTurnstile(token, ctx.request.headers.get('CF-Connecting-IP')))) {
        throw new ActionError({ code: 'FORBIDDEN' });
      }
      await env.CONTACT_EMAIL.send({
        from: { name: 'Wird', email: 'noreply@wird-project.com' },
        to: env.OWNER_EMAIL,
        replyTo: { name, email },
        subject: `Wird contact: ${name}`,
        text: `${name} <${email}> wrote:\n\n${message}`,
      });
      return { sent: true };
    },
  }),
  signIn: defineAction({
    accept: 'form',
    input: z.object({ email: z.email(), lang: z.enum(langs) }),
    handler: async ({ email, lang }, ctx) => {
      await auth.api.signInMagicLink({
        body: { email, callbackURL: `/${lang}/contribute/`, errorCallbackURL: `/${lang}/contribute/sign-in?expired` },
        headers: ctx.request.headers,
      });
      return { sent: true };
    },
  }),
  acceptTerms: defineAction({
    accept: 'form',
    handler: async (_, ctx) => {
      if (!ctx.locals.user) throw new ActionError({ code: 'UNAUTHORIZED' });
      await db.update(user).set({ termsAcceptedAt: new Date() }).where(eq(user.id, ctx.locals.user.id));
      return { accepted: true };
    },
  }),
};
