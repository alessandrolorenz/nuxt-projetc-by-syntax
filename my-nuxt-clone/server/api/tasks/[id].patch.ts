import { eq } from "drizzle-orm";
import { z } from "zod";
import db from "~/lib/db";
import { PatchTasksSchema, tasks } from "~/lib/db/schema";

const IdParamsSchema = z.object({
	id: z.coerce.number(),
});

export default defineEventHandler(async (event) => {
	const paramsResult = await getValidatedRouterParams(event, IdParamsSchema.safeParse);

	if (!paramsResult.success) {
		return sendError(event, createError({
			statusCode: 422,
			statusMessage: "Invalid id",
		}));
	}

	const bodyResult = await readValidatedBody(event, PatchTasksSchema.safeParse);

	if (!bodyResult.success) {
		return sendError(event, createError({
			statusCode: 422,
			statusMessage: "Invalid task",
		}));
	}

	const [updated] = await db.update(tasks)
		.set(bodyResult.data)
		.where(eq(tasks.id, paramsResult.data.id))
		.returning();

	if (!updated) {
		return sendError(event, createError({
			statusCode: 404,
			statusMessage: "Task not found",
		}));
	}

	return updated;
});
