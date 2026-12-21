import { Layer, Schema } from "effect";

import { VoteRepository } from "./vote.repository";

import { VoteProjectDto } from "@/domain/vote/dto/VoteProjectDto";
import {
    CreateVoteProjectArgs,
    CreateVoteProjectReturns,
} from "@/domain/vote/rpcs/CreateVoteProject";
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
        // update: (args) =>
        //     queryAndDecode(
        //         () =>
        //             supabase.rpc(
        //                 "update_vote_project",
        //                 // 要求される型に readonly がついておらず渡すことができないため、
        //                 // encodeSync を通したうえで any を使っています。
        //                 Schema.encodeSync(
        //                     UpdateVoteProjectArgsSchema,
        //                     // eslint-disable-next-line @typescript-eslint/no-explicit-any
        //                 )(args) as any,
        //             ),
        //         UpdateVoteProjectReturnsSchema,
        //     ),
        // duplicate: (args) =>
        //     queryAndDecode(
        //         () =>
        //             supabase.rpc(
        //                 "duplicate_vote_project",
        //                 Schema.encodeSync(DuplicateVoteProjectArgsSchema)(args),
        //             ),
        //         DuplicateVoteProjectReturnsSchema,
        //     ),
        // logActionHistory: (args) =>
        //     queryAndDecode(
        //         () =>
        //             supabase.rpc(
        //                 "log_vote_action_history",
        //                 Schema.encodeSync(LogVoteActionHistoryArgsSchema)(args),
        //             ),
        //         LogVoteActionHistoryReturnsSchema,
        //     ),
    }),
);
