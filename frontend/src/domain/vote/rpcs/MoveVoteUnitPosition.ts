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

type MoveVoteUnitPositionArgsUnitEncoded = Readonly<
    Database["public"]["CompositeTypes"]["move_vote_unit_position_args_unit"]
>;
export type MoveVoteUnitPositionArgsUnit = Readonly<{
    id: EnduranceUnitId;
    position: EnduranceUnitPosition;
}>;
export const MoveVoteUnitPositionArgsUnit: Schema.Schema<
    MoveVoteUnitPositionArgsUnit,
    MoveVoteUnitPositionArgsUnitEncoded
> = Schema.Struct({
    id: withStrictNullCheck(EnduranceUnitIdSchema),
    position: withStrictNullCheck(EnduranceUnitPositionSchema),
});

export const MoveVoteUnitPositionArgsUnitChunk = Schema.Chunk(
    MoveVoteUnitPositionArgsUnit,
);
export type MoveVoteUnitPositionArgsUnitChunk =
    typeof MoveVoteUnitPositionArgsUnitChunk.Type;

type MoveVoteUnitPositionArgsEncoded = RecursiveReadonly<
    Database["public"]["Functions"]["move_vote_unit_position"]["Args"]
>;
export type MoveVoteUnitPositionArgs = Readonly<{
    project_id: ProjectId;
    units: MoveVoteUnitPositionArgsUnitChunk;
}>;
export const MoveVoteUnitPositionArgs: Schema.Schema<
    MoveVoteUnitPositionArgs,
    MoveVoteUnitPositionArgsEncoded
> = Schema.Struct({
    project_id: ProjectIdSchema.pipe(mapFrom("p_project_id")),
    units: MoveVoteUnitPositionArgsUnitChunk.pipe(mapFrom("p_units")),
});

type MoveVoteUnitPositionReturnsEncoded = Readonly<
    Database["public"]["Functions"]["move_vote_unit_position"]["Returns"]
>;
export type MoveVoteUnitPositionReturns = ProjectId;
export const MoveVoteUnitPositionReturns: Schema.Schema<
    MoveVoteUnitPositionReturns,
    MoveVoteUnitPositionReturnsEncoded
> = ProjectIdSchema;
