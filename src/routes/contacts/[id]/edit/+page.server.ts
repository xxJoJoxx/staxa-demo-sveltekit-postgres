import { getDb } from '$lib/server/db';
import type { Contact } from '$lib/server/db';
import { error, fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const result = await getDb().query<Contact>('SELECT * FROM contacts WHERE id = $1', [params.id]);

	if (result.rows.length === 0) {
		error(404, 'Contact not found');
	}

	return { contact: result.rows[0] };
};

export const actions: Actions = {
	default: async ({ request, params }) => {
		const form = await request.formData();
		const name = form.get('name')?.toString().trim() ?? '';
		const email = form.get('email')?.toString().trim() ?? '';
		const phone = form.get('phone')?.toString().trim() || null;
		const notes = form.get('notes')?.toString().trim() || null;

		const errors: Record<string, string> = {};
		if (!name) errors.name = 'Name is required';
		if (!email) errors.email = 'Email is required';
		else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Invalid email format';

		if (Object.keys(errors).length > 0) {
			return fail(400, { errors, name, email, phone, notes });
		}

		await getDb().query(
			'UPDATE contacts SET name = $1, email = $2, phone = $3, notes = $4, updated_at = NOW() WHERE id = $5',
			[name, email, phone, notes, params.id]
		);

		redirect(303, `/contacts/${params.id}?success=updated`);
	}
};
