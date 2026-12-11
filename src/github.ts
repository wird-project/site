import { env } from 'cloudflare:workers';
import { App } from 'octokit';

export const github = new App({
  appId: env.GITHUB_APP_ID,
  privateKey: env.GITHUB_APP_PRIVATE_KEY,
  webhooks: { secret: env.GITHUB_WEBHOOK_SECRET },
});

const [owner, repo] = env.CORPUS_REPO.split('/');
export const corpus = { owner, repo };

const install = () => github.octokit.rest.apps.getRepoInstallation(corpus).then(({ data }) => github.getInstallationOctokit(data.id));
let installed: ReturnType<typeof install> | undefined;

/** The App acting on the corpus repository; it refreshes its own token. */
export function corpusOctokit() {
  installed ??= install();
  installed.catch(() => (installed = undefined));
  return installed;
}
