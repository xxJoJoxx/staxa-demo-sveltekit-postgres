<script lang="ts">
	import type { ActionData } from './$types';

	let { form }: { form: ActionData } = $props();
</script>

<svelte:head>
	<title>New Contact — Staxa Demo</title>
</svelte:head>

<h1>New Contact</h1>

<div class="card">
	<form method="POST">
		<div class="form-group">
			<label for="name">Name *</label>
			<input type="text" id="name" name="name" value={form?.name ?? ''} required />
			{#if form?.errors?.name}<span class="alert-error" style="font-size:0.85rem;padding:0.25rem 0.5rem;display:inline-block;margin-top:0.25rem;border-radius:4px;">{form.errors.name}</span>{/if}
		</div>

		<div class="form-group">
			<label for="email">Email *</label>
			<input type="email" id="email" name="email" value={form?.email ?? ''} required />
			{#if form?.errors?.email}<span class="alert-error" style="font-size:0.85rem;padding:0.25rem 0.5rem;display:inline-block;margin-top:0.25rem;border-radius:4px;">{form.errors.email}</span>{/if}
		</div>

		<div class="form-group">
			<label for="phone">Phone</label>
			<input type="text" id="phone" name="phone" value={form?.phone ?? ''} />
		</div>

		<div class="form-group">
			<label for="notes">Notes</label>
			<textarea id="notes" name="notes">{form?.notes ?? ''}</textarea>
		</div>

		<div class="actions">
			<button type="submit" class="btn btn-primary">Create Contact</button>
			<a href="/" class="btn btn-secondary">Cancel</a>
		</div>
	</form>
</div>
