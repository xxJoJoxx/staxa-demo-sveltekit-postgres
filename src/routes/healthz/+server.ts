import { getDb } from '$lib/server/db';
import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async () => {
	try {
		await getDb().query('SELECT 1');
		return json({ status: 'ok' });
	} catch {
		return json({ status: 'error', message: 'Database unreachable' }, { status: 503 });
	}
};
