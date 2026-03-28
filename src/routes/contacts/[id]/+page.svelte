<script lang="ts">
	let { data } = $props();
</script>

<svelte:head>
	<title>{data.contact.name} — Staxa Demo</title>
</svelte:head>

{#if data.success === 'updated'}
	<div class="alert alert-success">Contact updated successfully.</div>
{/if}

<h1>{data.contact.name}</h1>

<div class="card">
	<div class="detail-row">
		<div class="label">Email</div>
		<div class="value">{data.contact.email}</div>
	</div>

	<div class="detail-row">
		<div class="label">Phone</div>
		<div class="value">{data.contact.phone || '—'}</div>
	</div>

	<div class="detail-row">
		<div class="label">Notes</div>
		<div class="value">{data.contact.notes || '—'}</div>
	</div>

	<div class="detail-row">
		<div class="label">Created</div>
		<div class="value">{new Date(data.contact.created_at).toLocaleString()}</div>
	</div>

	<div class="actions">
		<a href="/contacts/{data.contact.id}/edit" class="btn btn-primary">Edit</a>
		<form method="POST" action="/contacts/{data.contact.id}/delete" style="display:inline;" onsubmit={(e) => { if (!confirm('Delete this contact?')) e.preventDefault(); }}>
			<button type="submit" class="btn btn-danger">Delete</button>
		</form>
		<a href="/" class="btn btn-secondary">Back to List</a>
	</div>
</div>
