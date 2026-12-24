import { useMutation } from "@tanstack/react-query";
import { Chunk, Effect } from "effect";

import { ProjectKey } from "../query-keys/projects";

import { ProjectTitleSchema } from "@/domain/projects/tables/Project";
import type { VoteProjectDto } from "@/domain/vote/dto/VoteProjectDto";
import type { CreateVoteUnitArgs } from "@/domain/vote/rpcs/CreateVoteUnit";
import type { UpdateVoteUnitLabelArgs } from "@/domain/vote/rpcs/UpdateVoteUnitLabel";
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
        createUnit: useMutation({
            mutationFn: async (args: CreateVoteUnitArgs) => {
                const result = await runEffectWithThrow(
                    Effect.gen(function* () {
                        const repository = yield* VoteRepository;
                        return yield* repository.createUnit(args);
                    }),
                );
                return result;
            },
            onSuccess: (data, _vars, _onMutateResult, context) => {
                context.client.setQueryData<VoteProjectDto>(
                    ProjectKey.detail(data.project_id),
                    (old) =>
                        old && {
                            ...old,
                            units: Chunk.append(old.units, data),
                        },
                );
                context.client.invalidateQueries({
                    queryKey: ProjectKey.detail(data.id),
                });
            },
        }),
        updateUnitLabel: useMutation({
            mutationFn: async (args: UpdateVoteUnitLabelArgs) => {
                const result = await runEffectWithThrow(
                    Effect.gen(function* () {
                        const repository = yield* VoteRepository;
                        return yield* repository.updateUnitLabel(args);
                    }),
                );
                return result;
            },
            onSuccess: (data, _vars, _onMutateResult, context) => {
                context.client.setQueryData<VoteProjectDto>(
                    ProjectKey.detail(data.project_id),
                    (old) =>
                        old && {
                            ...old,
                            units: Chunk.map(old.units, (u) =>
                                u.id === data.id
                                    ? { ...u, label: data.label }
                                    : u,
                            ),
                        },
                );
                context.client.invalidateQueries({
                    queryKey: ProjectKey.detail(data.id),
                });
            },
        }),
    };
};
