<script lang="ts">
	let { data } = $props();
</script>

<svelte:head>
	<title>Contacts — Staxa Demo</title>
</svelte:head>

{#if data.success === 'created'}
	<div class="alert alert-success">Contact created successfully.</div>
{:else if data.success === 'deleted'}
	<div class="alert alert-success">Contact deleted successfully.</div>
{/if}

<div class="header-row">
	<h1>Contacts</h1>
	<a href="/contacts/new" class="btn btn-primary">Add Contact</a>
</div>

{#if data.contacts.length === 0}
	<div class="empty-state">
		<p>No contacts yet.</p>
		<p style="margin-top: 0.5rem;"><a href="/contacts/new">Create your first contact</a></p>
	</div>
{:else}
	<table>
		<thead>
			<tr>
				<th>Name</th>
				<th>Email</th>
				<th>Phone</th>
				<th></th>
			</tr>
		</thead>
		<tbody>
			{#each data.contacts as contact}
				<tr>
					<td><a href="/contacts/{contact.id}">{contact.name}</a></td>
					<td>{contact.email}</td>
					<td>{contact.phone || '—'}</td>
					<td>
						<a href="/contacts/{contact.id}/edit" class="btn btn-secondary" style="font-size: 0.8rem; padding: 0.25rem 0.5rem;">Edit</a>
					</td>
				</tr>
			{/each}
		</tbody>
	</table>
{/if}
