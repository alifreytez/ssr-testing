<script>
	let { data } = $props();
</script>

<main style="font-family: system-ui, sans-serif; max-width: 680px; margin: 3rem auto; padding: 1.5rem; border: 1px solid #e2e8f0; border-radius: 10px;">
	<h1 style="margin-top: 0;">SvelteKit SSR en Node.js</h1>
	<p>Renderizado en el servidor con <code>@sveltejs/adapter-node</code>.</p>

	<ul style="line-height: 1.8;">
		<li><strong>Host detectado:</strong> <code>{data.host}</code></li>
		<li><strong>Hora del servidor (SSR):</strong> <code>{data.serverTime}</code></li>
		<li><strong>Node.js runtime:</strong> <code>{data.nodeVersion}</code></li>
		<li><strong>NODE_ENV:</strong> <code>{data.environment}</code></li>
		<li><strong>APP_MESSAGE (.env):</strong> <code>{data.appMessage}</code></li>
	</ul>

	<p style="font-size: 0.9rem; color: #475569;">
		Endpoint de salud: <a href="/health">/health</a>
	</p>
</main>
