import { Schema } from "effect";

import {
    ProjectIdSchema,
    ProjectTitleSchema,
    type ProjectId,
    type ProjectTitle,
} from "@/domain/projects/tables/Project";
import type { Database } from "@/lib/database.types";
import { mapFrom, type RecursiveReadonly } from "@/utils/schema";

// type CreateUnitArgsEncoded = RecursiveReadonly<
//     Database["public"]["CompositeTypes"]["create_vote_unit_args"]
// >;
// type CreateUnitArgs = Readonly<{
//     position: typeof EnduranceUnitsSchema.Type.position;
//     label: typeof EnduranceUnitsSchema.Type.label;
// }>;
// const CreateUnitArgsSchema: Schema.Schema<
//     CreateUnitArgs,
//     CreateUnitArgsEncoded
// > = Schema.Struct({
//     position: withStrictNullCheck(EnduranceUnitPositionSchema),
//     label: withStrictNullCheck(EnduranceUnitLabelSchema),
// });
// const CreateUnitArgsChunkSchema = Schema.Chunk(CreateUnitArgsSchema);

type CreateVoteProjectArgsEncoded = RecursiveReadonly<
    Database["public"]["Functions"]["create_vote_project"]["Args"]
>;
export type CreateVoteProjectArgs = Readonly<{
    title: ProjectTitle;
    // units: typeof CreateUnitArgsChunkSchema.Type;
}>;
export const CreateVoteProjectArgs: Schema.Schema<
    CreateVoteProjectArgs,
    CreateVoteProjectArgsEncoded
> = Schema.Struct({
    title: ProjectTitleSchema.pipe(mapFrom("p_title")),
    // units: CreateUnitArgsChunkSchema.pipe(mapFrom("p_units")),
});

type CreateVoteProjectReturnsEncoded = RecursiveReadonly<
    Database["public"]["Functions"]["create_vote_project"]["Returns"]
>;
export type CreateVoteProjectReturns = ProjectId;
export const CreateVoteProjectReturns: Schema.Schema<
    CreateVoteProjectReturns,
    CreateVoteProjectReturnsEncoded
> = ProjectIdSchema;
