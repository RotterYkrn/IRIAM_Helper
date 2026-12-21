import { Provider } from "jotai";

import VoteProjectLayout from "../components/votes/VoteProjectLayout";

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
                <VoteProjectLayout
                    key={data.id}
                    data={data}
                />
            </ProjectProvider>
        </Provider>
    );
};

export default VoteProjectPage;
