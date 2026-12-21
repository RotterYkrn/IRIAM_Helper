import { Context, Effect } from "effect";

import type { ProjectId } from "@/domain/projects/tables/Project";
import type { VoteProjectDto } from "@/domain/vote/dto/VoteProjectDto";
import type {
    CreateVoteProjectArgs,
    CreateVoteProjectReturns,
} from "@/domain/vote/rpcs/CreateVoteProject";

export interface VoteRepository {
    readonly getById: (
        projectId: ProjectId,
    ) => Effect.Effect<VoteProjectDto, Error>;
    readonly create: (
        args: CreateVoteProjectArgs,
    ) => Effect.Effect<CreateVoteProjectReturns, Error>;
    // readonly update: (
    //     args: UpdateVoteProjectArgs,
    // ) => Effect.Effect<UpdateVoteProjectReturns, Error>;
    // readonly duplicate: (
    //     args: DuplicateVoteProjectArgs,
    // ) => Effect.Effect<DuplicateVoteProjectReturns, Error>;
    // readonly logActionHistory: (
    //     args: LogVoteActionHistoryArgs,
    // ) => Effect.Effect<LogVoteActionHistoryReturns, Error>;
}

export const VoteRepository = Context.GenericTag<VoteRepository>(
    "@repository/VoteRepository",
);
