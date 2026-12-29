import { Match } from "effect";
import { Provider } from "jotai";

import VoteProjectLayoutActive from "../components/votes/active/VoteProjectLayoutActive";
import VoteProjectLayoutScheduled from "../components/votes/scheduled/VoteProjectLayoutScheduled";

import { ProjectProvider } from "@/contexts/projects/ProjectProvider";
import { useProjectId } from "@/hooks/projects/useProjectId";
import { useVoteProjectQuery } from "@/hooks/votes/useVoteProjectQuery";

const VoteProjectPage = () => {
    const projectId = useProjectId();
    const { data, isLoading } = useVoteProjectQuery(projectId);

    if (isLoading) {
        return <div className="flex justify-center">読み込み中...</div>;
    }

    if (!data) {
        return (
            <div className="flex justify-center">企画の取得に失敗しました</div>
        );
    }

    return (
        <Provider>
            <ProjectProvider projectId={projectId}>
                {Match.value(data.status).pipe(
                    Match.when("scheduled", () => (
                        <VoteProjectLayoutScheduled
                            key={data.id}
                            data={data}
                        />
                    )),
                    Match.when("active", () => (
                        <VoteProjectLayoutActive
                            key={data.id}
                            data={data}
                        />
                    )),
                    Match.when("finished", () => (
                        <VoteProjectLayoutScheduled
                            key={data.id}
                            data={data}
                        />
                    )),
                    Match.exhaustive,
                )}
            </ProjectProvider>
        </Provider>
    );
};

export default VoteProjectPage;
