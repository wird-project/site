import { env } from 'cloudflare:workers';
import { getActionContext } from 'astro:actions';
import { defineMiddleware, sequence } from 'astro:middleware';
import { eq } from 'drizzle-orm';
import { auth, db } from './auth';
import { abilityFor } from './ability';
import { contributorGrant } from './db/grants';
import { langs, type Lang } from './i18n';

const contribute = /^\/([^/]+)\/contribute(?:\/(.*?))?\/?$/;
const contributorOnly = /^\/(api\/|[^/]+\/contribute(\/|$))/;

// The same headers are in public/_headers, for the static pages.
const secure = defineMiddleware(async (_, next) => {
  const original = await next();
  // A copy: some responses' headers can't be changed, such as those of the dev server's pictures.
  const res = new Response(original.body, original);
  res.headers.set('X-Content-Type-Options', 'nosniff');
  res.headers.set('X-Frame-Options', 'DENY');
  res.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  return res;
});

const route = defineMiddleware(async (ctx, next) => {
  const shortcut = ctx.url.pathname.match(/^\/(privacy|terms|contact|imprint|open-source)\/?$/);
  if (shortcut) return ctx.redirect(`/${ctx.preferredLocale ?? 'en'}/${shortcut[1]}/`, 302);
  // One address per page. The other public pages are static, and Cloudflare adds their slash.
  if (/^\/[^/]+\/contact$/.test(ctx.url.pathname)) return ctx.redirect(`${ctx.url.pathname}/${ctx.url.search}`, 308);
  if (env.CONTRIBUTE !== 'on') {
    const { action } = getActionContext(ctx);
    if (contributorOnly.test(ctx.url.pathname) || (action && action.name !== 'contact')) {
      return new Response(null, { status: 404 });
    }
  }
  const match = ctx.url.pathname.match(contribute);
  if (!match) return next();
  const [, lang, page = ''] = match;
  if (!langs.includes(lang as Lang)) return new Response(null, { status: 404 });

  const session = await auth.api.getSession({ headers: ctx.request.headers });
  const home = `/${lang}/contribute/`;
  if (!session) return page === 'sign-in' ? next() : ctx.redirect(`${home}sign-in`);
  if (page === 'sign-in') return ctx.redirect(home);
  if (!session.user.termsAcceptedAt && page !== 'terms') return ctx.redirect(`${home}terms`);

  const grants = await db
    .select({ language: contributorGrant.language, kind: contributorGrant.kind })
    .from(contributorGrant)
    .where(eq(contributorGrant.userId, session.user.id));
  ctx.locals.user = session.user;
  ctx.locals.grants = grants;
  ctx.locals.ability = abilityFor(session.user.email === env.OWNER_EMAIL, grants);
  return next();
});

export const onRequest = sequence(secure, route);
