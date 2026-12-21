import { useMutation } from "@tanstack/react-query";
import { Chunk, Effect } from "effect";

import { ProjectKey } from "../query-keys/projects";

import type { ProjectDto } from "@/domain/projects/dto/ProjectDto";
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
        onSuccess: (data, _vars, _onMutateResult, context) => {
            // 一覧のリストグループにも影響するため、一覧も更新
            context.client.setQueryData<Chunk.Chunk<ProjectDto>>(
                ProjectKey.list,
                (old) =>
                    old &&
                    Chunk.map(old, (p) =>
                        p.id === data.id ? { ...p, title: data.title } : p,
                    ),
            );
            context.client.setQueryData<ProjectDto>(
                ProjectKey.detail(data.id),
                (old) => old && { ...old, title: data.title },
            );
            context.client.invalidateQueries({ queryKey: ProjectKey.list });
            context.client.invalidateQueries({
                queryKey: ProjectKey.detail(data.id),
            });
        },
    });
};
