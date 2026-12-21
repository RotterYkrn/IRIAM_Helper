import type { UseMutationResult } from "@tanstack/react-query";

import { useVoteProjectMutation } from "../votes/useVoteProjectMutation";

import type { ProjectId, ProjectType } from "@/domain/projects/tables/Project";

export const useCreateProject = () => {
    const { create: createVoteProject } = useVoteProjectMutation();

    return {
        "enter-endurance": createVoteProject,
        endurance: createVoteProject,
        "multi-endurance": createVoteProject,
        "gift-category-endurance": createVoteProject,
        vote: createVoteProject,
        panel_open: createVoteProject,
    } satisfies Partial<
        Record<ProjectType, UseMutationResult<ProjectId, Error, any, unknown>>
    >;
};
