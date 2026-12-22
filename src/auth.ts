import { env } from 'cloudflare:workers';
import { betterAuth } from 'better-auth';
import { drizzleAdapter } from '@better-auth/drizzle-adapter/relations-v2';
import { magicLink } from 'better-auth/plugins/magic-link';
import { drizzle } from 'drizzle-orm/d1';
import { eq } from 'drizzle-orm';
import * as schema from './db/schema';

export const db = drizzle(env.DB, { relations: schema.authRelations });

export const auth = betterAuth({
  database: drizzleAdapter(db, { provider: 'sqlite', schema }),
  user: {
    additionalFields: {
      termsAcceptedAt: { type: 'date', required: false, input: false },
    },
  },
  advanced: { ipAddress: { ipAddressHeaders: ['cf-connecting-ip'] } },
  plugins: [
    magicLink({
      disableSignUp: true,
      sendMagicLink: async ({ email, url }) => {
        const known = await db.select({ id: schema.user.id }).from(schema.user).where(eq(schema.user.email, email)).get();
        if (!known) return;
        if (import.meta.env.DEV) console.log(`magic link for ${email}: ${url}`);
      },
    }),
  ],
});
