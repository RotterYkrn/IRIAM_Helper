import { Schema } from "effect";

import {
    EnduranceUnitIdSchema,
    EnduranceUnitPositionSchema,
    type EnduranceUnitId,
    type EnduranceUnitPosition,
} from "@/domain/endurances/tables/EnduranceUnits";
import {
    ProjectIdSchema,
    type ProjectId,
} from "@/domain/projects/tables/Project";
import type { Database } from "@/lib/database.types";
import {
    mapFrom,
    withStrictNullCheck,
    type RecursiveReadonly,
} from "@/utils/schema";

type DeleteVoteUnitArgsUnitEncoded = Readonly<
    Database["public"]["CompositeTypes"]["delete_vote_unit_args_unit"]
>;
export type DeleteVoteUnitArgsUnit = Readonly<{
    id: EnduranceUnitId;
    position: EnduranceUnitPosition;
}>;
export const DeleteVoteUnitArgsUnit: Schema.Schema<
    DeleteVoteUnitArgsUnit,
    DeleteVoteUnitArgsUnitEncoded
> = Schema.Struct({
    id: withStrictNullCheck(EnduranceUnitIdSchema),
    position: withStrictNullCheck(EnduranceUnitPositionSchema),
});

export const DeleteVoteUnitArgsUnitChunk = Schema.Chunk(DeleteVoteUnitArgsUnit);
export type DeleteVoteUnitArgsUnitChunk =
    typeof DeleteVoteUnitArgsUnitChunk.Type;

type DeleteVoteUnitArgsEncoded = RecursiveReadonly<
    Database["public"]["Functions"]["delete_vote_unit"]["Args"]
>;
export type DeleteVoteUnitArgs = Readonly<{
    project_id: ProjectId;
    units: DeleteVoteUnitArgsUnitChunk;
}>;
export const DeleteVoteUnitArgs: Schema.Schema<
    DeleteVoteUnitArgs,
    DeleteVoteUnitArgsEncoded
> = Schema.Struct({
    project_id: ProjectIdSchema.pipe(mapFrom("p_project_id")),
    units: DeleteVoteUnitArgsUnitChunk.pipe(mapFrom("p_units")),
});

type DeleteVoteUnitReturnsEncoded = Readonly<
    Database["public"]["Functions"]["delete_vote_unit"]["Returns"]
>;
export type DeleteVoteUnitReturns = ProjectId;
export const DeleteVoteUnitReturns: Schema.Schema<
    DeleteVoteUnitReturns,
    DeleteVoteUnitReturnsEncoded
> = ProjectIdSchema;
