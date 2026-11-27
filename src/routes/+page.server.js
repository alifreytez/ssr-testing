import { env } from '$env/dynamic/private';

/** @type {import('./$types').PageServerLoad} */
export async function load({ request }) {
	const host = request.headers.get('host') || 'unknown';
	const forwardedHost = request.headers.get('x-forwarded-host') || host;

	return {
		host: forwardedHost,
		serverTime: new Date().toISOString(),
		nodeVersion: process.version,
		appMessage: env.APP_MESSAGE || 'Sin variable APP_MESSAGE definida en .env',
		environment: env.NODE_ENV || 'development'
	};
}
