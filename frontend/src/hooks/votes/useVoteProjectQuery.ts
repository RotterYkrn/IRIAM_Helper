import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { Effect } from "effect";

import { ProjectKey } from "../query-keys/projects";

import type { ProjectId } from "@/domain/projects/tables/Project";
import { runEffectWithThrow } from "@/lib/utils";
import { VoteRepository } from "@/repositories/vote/vote.repository";

export const useVoteProjectQuery = (projectId: ProjectId) => {
    return useQuery({
        queryKey: ProjectKey.detail(projectId),
        queryFn: async () => {
            const result = await runEffectWithThrow(
                Effect.gen(function* () {
                    const repository = yield* VoteRepository;
                    return yield* repository.getById(projectId);
                }),
            );
            return result;
        },
        staleTime: 5 * 60 * 1000,
        placeholderData: keepPreviousData,
    });
};
