import { json } from '@sveltejs/kit';

export function GET() {
	return json({
		ok: true,
		runtime: 'node-ssr',
		node: process.version,
		timestamp: new Date().toISOString()
	});
}
