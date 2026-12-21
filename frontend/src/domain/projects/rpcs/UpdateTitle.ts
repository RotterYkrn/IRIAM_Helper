import { Schema } from "effect";

import { ProjectIdSchema, ProjectTitleSchema } from "../tables/Project";

export const UpdateTitleArgs = Schema.Struct({
    id: ProjectIdSchema,
    title: ProjectTitleSchema,
});
export type UpdateTitleArgs = typeof UpdateTitleArgs.Type;

export const UpdateTitleReturns = Schema.Struct({
    id: ProjectIdSchema,
    title: ProjectTitleSchema,
});
export type UpdateTitleReturns = typeof UpdateTitleReturns.Type;
