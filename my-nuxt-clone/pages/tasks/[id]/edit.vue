<script lang="ts" setup>
import type { FetchError } from "ofetch";

const route = useRoute();
const taskId = route.params.id;

// Fetch current task data
const { data: task, error: fetchError, status } = await useFetch(`/api/tasks/${taskId}`, {
	lazy: true,
});

const errorMessage = ref("");
const loading = ref(false);
const taskTitle = ref("");
const taskDone = ref(false);

// Pre-fill form when task data is loaded
watch(task, (newTask) => {
	if (newTask) {
		taskTitle.value = newTask.title;
		taskDone.value = newTask.done;
	}
}, { immediate: true });

async function onSubmit() {
	if (!taskTitle.value.trim()) {
		errorMessage.value = "Task title is required.";
		return;
	}
	try {
		loading.value = true;
		errorMessage.value = "";
		await $fetch(`/api/tasks/${taskId}`, {
			method: "PATCH",
			body: {
				title: taskTitle.value,
				done: taskDone.value,
			},
		});
		navigateTo({
			name: "tasks-id",
			params: {
				id: taskId,
			},
		});
	}
	catch (e) {
		const error = e as FetchError;
		errorMessage.value = error.statusMessage || "Unknown error occurred";
	}
	loading.value = false;
}

function onCancel() {
	navigateTo({
		name: "tasks-id",
		params: {
			id: taskId,
		},
	});
}
</script>

<template>
	<div>
		<article
			v-if="status === 'pending'"
			aria-busy="true"
		/>
		<article
			v-else-if="fetchError"
			class="error"
		>
			{{ fetchError.statusMessage }}
		</article>
		<div v-else-if="task">
			<article
				v-if="loading"
				aria-busy
			/>
			<article
				v-else-if="errorMessage"
				class="error"
			>
				{{ errorMessage }}
			</article>
			<form @submit.prevent="onSubmit">
				<label>
					Task Title
					<input
						v-model="taskTitle"
						name="title"
						type="text"
					>
				</label>
				<label>
					<input
						v-model="taskDone"
						name="done"
						type="checkbox"
					>
					Mark as done
				</label>
				<div class="button-container">
					<button type="submit">
						Save
					</button>
					<button
						type="button"
						class="secondary"
						@click="onCancel"
					>
						Cancel
					</button>
				</div>
			</form>
		</div>
	</div>
</template>
