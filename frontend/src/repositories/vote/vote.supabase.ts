import { Layer, Schema } from "effect";

import { VoteRepository } from "./vote.repository";

import { VoteProjectDto } from "@/domain/vote/dto/VoteProjectDto";
import {
    CreateVoteProjectArgs,
    CreateVoteProjectReturns,
} from "@/domain/vote/rpcs/CreateVoteProject";
import { CreateVoteUnitReturns } from "@/domain/vote/rpcs/CreateVoteUnit";
import {
    DeleteVoteUnitArgs,
    DeleteVoteUnitReturns,
} from "@/domain/vote/rpcs/DeleteVoteUnit";
import {
    LogVoteCountArgs,
    LogVoteCountReturns,
} from "@/domain/vote/rpcs/LogVoteCount";
import {
    MoveVoteUnitPositionArgs,
    MoveVoteUnitPositionReturns,
} from "@/domain/vote/rpcs/MoveVoteUnitPosition";
import { UpdateVoteUnitLabelReturn } from "@/domain/vote/rpcs/UpdateVoteUnitLabel";
import { supabase } from "@/lib/supabase";
import { queryAndDecode } from "@/utils/api";

export const VoteSupabase = Layer.succeed(
    VoteRepository,
    VoteRepository.of({
        getById: (projectId) =>
            queryAndDecode(
                () =>
                    supabase
                        .from("projects")
                        .select(
                            `
                                id,
                                type,
                                status,
                                title,
                                units:endurance_units(
                                    id,
                                    position,
                                    label,
                                    current_count
                                )
                            `,
                        )
                        .eq("id", projectId)
                        .eq("type", "vote")
                        .order("position", {
                            referencedTable: "endurance_units",
                            ascending: true,
                        })
                        .single(),
                VoteProjectDto,
            ),
        create: (args) =>
            queryAndDecode(
                () =>
                    supabase.rpc(
                        "create_vote_project",
                        // 要求される型に readonly がついておらず渡すことができないため、
                        // encodeSync を通したうえで any を使っています。
                        Schema.encodeSync(
                            CreateVoteProjectArgs,
                            // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        )(args) as any,
                    ),
                CreateVoteProjectReturns,
            ),
        createUnit: (args) =>
            queryAndDecode(
                () =>
                    supabase
                        .from("endurance_units")
                        .insert({
                            project_id: args.project_id,
                            position: args.position,
                            label: args.label,
                            target_count: 0,
                        })
                        .select(
                            "id, project_id, position, label, current_count",
                        )
                        .single(),
                CreateVoteUnitReturns,
            ),
        updateUnitLabel: (args) =>
            queryAndDecode(
                () =>
                    supabase
                        .from("endurance_units")
                        .update({ label: args.label })
                        .eq("id", args.id)
                        .select("id, project_id, label")
                        .single(),
                UpdateVoteUnitLabelReturn,
            ),
        deleteUnit: (args) =>
            queryAndDecode(
                () =>
                    supabase.rpc(
                        "delete_vote_unit",
                        // 要求される型に readonly がついておらず渡すことができないため、
                        // encodeSync を通したうえで any を使っています。
                        Schema.encodeSync(
                            DeleteVoteUnitArgs,
                            // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        )(args) as any,
                    ),
                DeleteVoteUnitReturns,
            ),
        moveUnitPosition: (args) =>
            queryAndDecode(
                () =>
                    supabase.rpc(
                        "move_vote_unit_position",
                        // 要求される型に readonly がついておらず渡すことができないため、
                        // encodeSync を通したうえで any を使っています。
                        Schema.encodeSync(
                            MoveVoteUnitPositionArgs,
                            // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        )(args) as any,
                    ),
                MoveVoteUnitPositionReturns,
            ),
        // duplicate: (args) =>
        //     queryAndDecode(
        //         () =>
        //             supabase.rpc(
        //                 "duplicate_vote_project",
        //                 Schema.encodeSync(DuplicateVoteProjectArgsSchema)(args),
        //             ),
        //         DuplicateVoteProjectReturnsSchema,
        //     ),
        logCount: (args) =>
            queryAndDecode(
                () =>
                    supabase.rpc(
                        "log_vote_count",
                        Schema.encodeSync(LogVoteCountArgs)(args),
                    ),
                LogVoteCountReturns,
            ),
    }),
);
