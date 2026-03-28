import { getDb } from '$lib/server/db';
import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	return {};
};

export const actions: Actions = {
	default: async ({ request }) => {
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
			'INSERT INTO contacts (name, email, phone, notes) VALUES ($1, $2, $3, $4)',
			[name, email, phone, notes]
		);

		redirect(303, '/?success=created');
	}
};
