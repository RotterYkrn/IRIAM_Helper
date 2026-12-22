import { pipe, Schema } from "effect";

import { VoteUnitDto } from "../dto/VoteProjectDto";

import {
    EnduranceUnitLabelSchema,
    EnduranceUnitPositionSchema,
} from "@/domain/endurances/tables/EnduranceUnits";
import { ProjectIdSchema } from "@/domain/projects/tables/Project";

export const CreateVoteUnitArgs = Schema.Struct({
    project_id: ProjectIdSchema,
    position: EnduranceUnitPositionSchema,
    label: EnduranceUnitLabelSchema,
});
export type CreateVoteUnitArgs = typeof CreateVoteUnitArgs.Type;

export const CreateVoteUnitReturns = pipe(
    VoteUnitDto,
    Schema.extend(
        Schema.Struct({
            project_id: ProjectIdSchema,
        }),
    ),
);
export type CreateVoteUnitReturns = typeof CreateVoteUnitReturns.Type;
