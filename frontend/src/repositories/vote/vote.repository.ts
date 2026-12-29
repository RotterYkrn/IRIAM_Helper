import { Context, Effect } from "effect";

import type { ProjectId } from "@/domain/projects/tables/Project";
import type { VoteProjectDto } from "@/domain/vote/dto/VoteProjectDto";
import type {
    CreateVoteProjectArgs,
    CreateVoteProjectReturns,
} from "@/domain/vote/rpcs/CreateVoteProject";
import type {
    CreateVoteUnitArgs,
    CreateVoteUnitReturns,
} from "@/domain/vote/rpcs/CreateVoteUnit";
import type {
    DeleteVoteUnitArgs,
    DeleteVoteUnitReturns,
} from "@/domain/vote/rpcs/DeleteVoteUnit";
import type {
    LogVoteCountArgs,
    LogVoteCountReturns,
} from "@/domain/vote/rpcs/LogVoteCount";
import type {
    MoveVoteUnitPositionArgs,
    MoveVoteUnitPositionReturns,
} from "@/domain/vote/rpcs/MoveVoteUnitPosition";
import type {
    UpdateVoteUnitLabelArgs,
    UpdateVoteUnitLabelReturn,
} from "@/domain/vote/rpcs/UpdateVoteUnitLabel";

export interface VoteRepository {
    readonly getById: (
        projectId: ProjectId,
    ) => Effect.Effect<VoteProjectDto, Error>;
    readonly create: (
        args: CreateVoteProjectArgs,
    ) => Effect.Effect<CreateVoteProjectReturns, Error>;
    readonly createUnit: (
        args: CreateVoteUnitArgs,
    ) => Effect.Effect<CreateVoteUnitReturns, Error>;
    readonly updateUnitLabel: (
        args: UpdateVoteUnitLabelArgs,
    ) => Effect.Effect<UpdateVoteUnitLabelReturn, Error>;
    readonly deleteUnit: (
        args: DeleteVoteUnitArgs,
    ) => Effect.Effect<DeleteVoteUnitReturns, Error>;
    readonly moveUnitPosition: (
        args: MoveVoteUnitPositionArgs,
    ) => Effect.Effect<MoveVoteUnitPositionReturns, Error>;
    // readonly duplicate: (
    //     args: DuplicateVoteProjectArgs,
    // ) => Effect.Effect<DuplicateVoteProjectReturns, Error>;
    readonly logCount: (
        args: LogVoteCountArgs,
    ) => Effect.Effect<LogVoteCountReturns, Error>;
}

export const VoteRepository = Context.GenericTag<VoteRepository>(
    "@repository/VoteRepository",
);
