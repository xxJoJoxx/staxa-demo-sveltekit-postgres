import { getDb } from '$lib/server/db';
import type { Contact } from '$lib/server/db';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ url }) => {
	const result = await getDb().query<Contact>('SELECT * FROM contacts ORDER BY created_at DESC');
	return {
		contacts: result.rows,
		success: url.searchParams.get('success')
	};
};
