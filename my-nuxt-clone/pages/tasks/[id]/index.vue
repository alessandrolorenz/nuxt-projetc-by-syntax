<script lang="ts" setup>
const route = useRoute();
const { data: task, error, status } = await useFetch(`/api/tasks/${route.params.id}`, {
	lazy: true,
});
</script>

<template>
	<div>
		<article
			v-if="status === 'pending'"
			aria-busy="true"
		/>
		<article
			v-else-if="error"
			class="error"
		>
			{{ error.statusMessage }}
		</article>
		<div v-else-if="task">
			<article>
				<header>
					<h2>{{ task.title }}</h2>
				</header>
				<footer>
					<NuxtLink
						:to="`/tasks/${route.params.id}/edit`"
						role="button"
					>
						Edit Task
					</NuxtLink>
				</footer>
			</article>
		</div>
	</div>
</template>

