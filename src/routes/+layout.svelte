<script>
	import '../app.css';

	let { children } = $props();
</script>

<div class="container">
	<nav style="margin-bottom: 1.5rem;">
		<a href="/" style="font-weight: 600; font-size: 1.1rem;">Contact Manager</a>
		<span style="color: #9ca3af; margin-left: 0.5rem; font-size: 0.85rem;">Staxa Demo</span>
	</nav>
	{@render children()}
</div>
