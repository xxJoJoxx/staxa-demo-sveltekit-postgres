import { getDb } from '$lib/server/db';
import type { Contact } from '$lib/server/db';
import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, url }) => {
	const result = await getDb().query<Contact>('SELECT * FROM contacts WHERE id = $1', [params.id]);

	if (result.rows.length === 0) {
		error(404, 'Contact not found');
	}

	return {
		contact: result.rows[0],
		success: url.searchParams.get('success')
	};
};
