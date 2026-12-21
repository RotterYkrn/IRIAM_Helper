import { useMutation } from "@tanstack/react-query";
import { Effect } from "effect";

import { ProjectKey } from "../query-keys/projects";

import type { UpdateTitleArgs } from "@/domain/projects/rpcs/UpdateTitle";
import { runEffectWithThrow } from "@/lib/utils";
import { ProjectRepository } from "@/repositories/projects/project.repository";

export const useUpdateTitle = () => {
    return useMutation({
        mutationFn: async (args: UpdateTitleArgs) => {
            const result = await runEffectWithThrow(
                Effect.gen(function* () {
                    const repository = yield* ProjectRepository;
                    return yield* repository.updateTitle(args);
                }),
            );
            return result;
        },
        onSuccess: (_data, _vars, _onMutateResult, context) => {
            context.client.invalidateQueries({
                queryKey: ProjectKey.detail(_vars.id),
            });
        },
    });
};
