import { useMutation } from "@tanstack/react-query";
import { Chunk, Effect } from "effect";

import { ProjectKey } from "../query-keys/projects";

import {
    ProjectTitleSchema,
    type ProjectId,
} from "@/domain/projects/tables/Project";
import type {
    VoteProjectDto,
    VoteUnitDtoChunk,
} from "@/domain/vote/dto/VoteProjectDto";
import type { CreateVoteUnitArgs } from "@/domain/vote/rpcs/CreateVoteUnit";
import type { LogVoteCountArgs } from "@/domain/vote/rpcs/LogVoteCount";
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
                    queryKey: ProjectKey.detail(data.project_id),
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
                    queryKey: ProjectKey.detail(data.project_id),
                });
            },
        }),
        deleteUnit: useMutation({
            mutationFn: async (args: {
                project_id: ProjectId;
                units: VoteUnitDtoChunk;
            }) => {
                const result = await runEffectWithThrow(
                    Effect.gen(function* () {
                        const repository = yield* VoteRepository;
                        return yield* repository.deleteUnit(args);
                    }),
                );
                return result;
            },
            onMutate: (vars, context) => {
                context.client.setQueryData<VoteProjectDto>(
                    ProjectKey.detail(vars.project_id),
                    (old) =>
                        old && {
                            ...old,
                            units: vars.units,
                        },
                );
            },
            onSettled: (data, _err, vars, _onMutateResult, context) => {
                context.client.invalidateQueries({
                    queryKey: ProjectKey.detail(data || vars.project_id),
                });
            },
        }),
        moveUnitPosition: useMutation({
            mutationFn: async (args: {
                project_id: ProjectId;
                units: VoteUnitDtoChunk;
            }) => {
                const result = await runEffectWithThrow(
                    Effect.gen(function* () {
                        const repository = yield* VoteRepository;
                        return yield* repository.moveUnitPosition(args);
                    }),
                );
                return result;
            },
            onMutate: (vars, context) => {
                context.client.setQueryData<VoteProjectDto>(
                    ProjectKey.detail(vars.project_id),
                    (old) =>
                        old && {
                            ...old,
                            units: vars.units,
                        },
                );
            },
            onSettled: (data, _err, vars, _onMutateResult, context) => {
                context.client.invalidateQueries({
                    queryKey: ProjectKey.detail(data || vars.project_id),
                });
            },
        }),
        logCount: useMutation({
            mutationFn: async (args: LogVoteCountArgs) => {
                const result = await runEffectWithThrow(
                    Effect.gen(function* () {
                        const repository = yield* VoteRepository;
                        return yield* repository.logCount(args);
                    }),
                );
                return result;
            },
            onMutate: (vars, context) => {
                context.client.setQueryData<VoteProjectDto>(
                    ProjectKey.detail(vars.project_id),
                    (old) =>
                        old && {
                            ...old,
                            units: Chunk.map(old.units, (u) =>
                                u.id === vars.unit_id
                                    ? {
                                          ...u,
                                          current_count:
                                              u.current_count + vars.count,
                                      }
                                    : u,
                            ),
                        },
                );
            },
            onSuccess: (data, _vars, _onMutateResult, context) => {
                context.client.invalidateQueries({
                    queryKey: ProjectKey.detail(data),
                });
            },
        }),
    };
};
