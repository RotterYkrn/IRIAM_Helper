import { useMutation } from "@tanstack/react-query";
import { Effect } from "effect";

import { ProjectKey } from "../query-keys/projects";

import { ProjectTitleSchema } from "@/domain/projects/tables/Project";
import { runEffectWithThrow } from "@/lib/utils";
import { VoteRepository } from "@/repositories/vote/vote.repository";

export const useVoteProjectMutation = () => {
    return {
        create: useMutation({
            mutationFn: async () => {
                const result = await runEffectWithThrow(
                    Effect.gen(function* () {
                        const repository = yield* VoteRepository;
                        return yield* repository.create({
                            title: ProjectTitleSchema.make("○○投票"),
                        });
                    }),
                );
                return result;
            },
            onSuccess: (_data, _vars, _onMutateResult, context) => {
                context.client.invalidateQueries({
                    queryKey: ProjectKey.list,
                });
            },
        }),
        // update: useMutation({
    };
};
