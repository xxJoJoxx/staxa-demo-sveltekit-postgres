import { getDb } from '$lib/server/db';
import { redirect } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async ({ params }) => {
	await getDb().query('DELETE FROM contacts WHERE id = $1', [params.id]);
	redirect(303, '/?success=deleted');
};
