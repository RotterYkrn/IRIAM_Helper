import { pipe, Schema } from "effect";

import { EnduranceUnitsSchema } from "@/domain/endurances/tables/EnduranceUnits";
import { ProjectDtoSchema } from "@/domain/projects/dto/ProjectDto";

export const VoteUnitDto = pipe(
    EnduranceUnitsSchema,
    Schema.pick("id", "position", "label", "current_count"),
);
export type VoteUnitDto = typeof VoteUnitDto.Type;
export type VoteUnitDtoEncoded = typeof VoteUnitDto.Encoded;

export const VoteUnitDtoChunk = Schema.Chunk(VoteUnitDto);
export type VoteUnitDtoChunk = typeof VoteUnitDtoChunk.Type;

export const VoteProjectDto = pipe(
    ProjectDtoSchema,
    Schema.extend(
        Schema.Struct({
            units: Schema.Chunk(VoteUnitDto),
        }),
    ),
);
export type VoteProjectDto = typeof VoteProjectDto.Type;
export type VoteProjectDtoEncoded = typeof VoteProjectDto.Encoded;
