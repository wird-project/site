type Runtime = import('@astrojs/cloudflare').Runtime<Env>;

declare namespace App {
	interface Locals extends Runtime {
		user?: typeof import('./auth').auth.$Infer.Session.user;
		grants?: import('./ability').Entry[];
		ability?: import('./ability').Ability;
	}
}
