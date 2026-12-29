import { Schema } from "effect";

import {
    EnduranceActionHistoryActionCountSchema,
    type EnduranceActionHistoryActionCount,
} from "@/domain/endurances/tables/EnduranceActionHistories";
import {
    EnduranceUnitIdSchema,
    type EnduranceUnitId,
} from "@/domain/endurances/tables/EnduranceUnits";
import {
    ProjectIdSchema,
    type ProjectId,
} from "@/domain/projects/tables/Project";
import type { Database } from "@/lib/database.types";
import { mapFrom } from "@/utils/schema";

type LogVoteCountArgsEncoded = Readonly<
    Database["public"]["Functions"]["log_vote_count"]["Args"]
>;
export type LogVoteCountArgs = Readonly<{
    project_id: ProjectId;
    unit_id: EnduranceUnitId;
    count: EnduranceActionHistoryActionCount;
}>;
export const LogVoteCountArgs: Schema.Schema<
    LogVoteCountArgs,
    LogVoteCountArgsEncoded
> = Schema.Struct({
    project_id: ProjectIdSchema.pipe(mapFrom("p_project_id")),
    unit_id: EnduranceUnitIdSchema.pipe(mapFrom("p_unit_id")),
    count: EnduranceActionHistoryActionCountSchema.pipe(mapFrom("p_count")),
});

type LogVoteCountReturnsEncoded = Readonly<
    Database["public"]["Functions"]["log_vote_count"]["Returns"]
>;
export type LogVoteCountReturns = ProjectId;
export const LogVoteCountReturns: Schema.Schema<
    LogVoteCountReturns,
    LogVoteCountReturnsEncoded
> = ProjectIdSchema;
