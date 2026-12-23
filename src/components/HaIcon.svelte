<script lang="ts">
	let {
		icon,
		size = '1rem',
		style = ''
	}: {
		icon: string;
		size?: string;
		style?: string;
	} = $props();
</script>

<ha-icon
	{icon}
	style="--mdc-icon-size: {size}; width: {size}; height: {size}; {style}"
></ha-icon>

<style>
	ha-icon {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		line-height: 1;
	}
</style>
