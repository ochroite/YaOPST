<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';
	import Background from "#lib/assets/night-milky-way.jpg";

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="darkbkg bg-cover" style="background: url('{Background}'), rgba(10, 10, 10, 0.8); background-blend-mode: multiply; min-height: 100vh; background-size: cover;">
{@render children()}
</div>


