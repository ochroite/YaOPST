<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';
	import Background from "#lib/assets/night-milky-way.jpg";
	import Header from '#lib/components/Header/Header.svelte'

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>YaOPST - Yet Another Orbital Predicition Tool</title>
</svelte:head>

<div class="text-orange-50 darkbkg bg-cover flex justify-center" style="background: url('{Background}'), rgba(10, 10, 10, 0.8); background-blend-mode: multiply; min-height: 100vh; background-size: cover;">
<div class="container-lg insider">
	<Header />

	{@render children()}
	</div>
</div>

<style>
</style>