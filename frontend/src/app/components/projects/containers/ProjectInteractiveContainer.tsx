import { useAtom } from "jotai";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import ProjectView from "../../ui/ProjectView";
import TitleInput from "../../ui/TitleInput";

import Title from "@/app/components/ui/Title";
import { editTitleAtom } from "@/atoms/projects/EditTitleAtom";
import { useProjectContext } from "@/contexts/projects/useProjectContext";
import { useActivateProject } from "@/hooks/projects/useActivateProject";
import { useDeleteProject } from "@/hooks/projects/useDeleteProject";
import { useFinishProject } from "@/hooks/projects/useFinishProject";
import { useUpdateTitle } from "@/hooks/projects/useUpdateTitle";
import { errorToast, successToast } from "@/utils/toast";

type Props = {
    /** 各企画固有のコンテンツ */
    children: React.ReactNode;
    isPendingAction: boolean;
    onDuplicate: () => void;
};

/** 企画の共通レイアウト */
const ProjectInteractiveContainer = ({
    children,
    isPendingAction,
    onDuplicate,
}: Props) => {
    const navigate = useNavigate();

    const { project } = useProjectContext();
    const { activate, isActivating } = useActivateProject();
    const { finish, isFinishing } = useFinishProject();
    const updateTitle = useUpdateTitle();
    const { delete: deleteProject, isDeleting } = useDeleteProject();

    const [isEditTitle, setIsEditTitle] = useState(false);
    const [titleState, setTitleState] = useAtom(editTitleAtom);

    const onActivate = () => {
        if (
            !confirm(
                "企画を開催しますか？（開催すると、開催前に戻せなくなります。）",
            )
        ) {
            return;
        }

        activate(
            { project_id: project.id },
            {
                onSuccess: () => {
                    successToast("企画が開催されました");
                },
                onError: (error) => {
                    console.error(error);
                    errorToast("企画の開催に失敗しました");
                },
            },
        );
    };

    const onFinish = () => {
        if (
            !confirm(
                "企画を終了しますか？（終了すると、終了前に戻せなくなります。）",
            )
        ) {
            return;
        }

        finish(
            { project_id: project.id },
            {
                onSuccess: () => {
                    successToast("企画が終了しました");
                },
                onError: (error) => {
                    console.error(error);
                    errorToast("企画の終了に失敗しました");
                },
            },
        );
    };

    const onDelete = () => {
        if (!confirm("この企画を削除しますか？")) {
            return;
        }
        // 開催済みの場合は 2 重で確認します。
        if (
            project.status === "finished" &&
            !confirm("開催済みの企画です。本当に削除しますか？")
        ) {
            return;
        }

        deleteProject(
            { project_id: project.id },
            {
                onSuccess: () => {
                    successToast(`「${project.title}」が削除されました`);
                    navigate("/");
                },
                onError: (error) => {
                    console.error(error);
                    errorToast(`「${project.title}」の削除に失敗しました`);
                },
            },
        );
    };

    const isPending =
        isPendingAction || isActivating || isFinishing || isDeleting;

    return (
        <ProjectView
            type={"content"}
            project={project}
            isEdit={false}
            setIsEdit={() => {}}
        >
            <ProjectView.Action>
                <ProjectView.DuplicateButton
                    disabled={isPending}
                    onDuplicate={onDuplicate}
                />
                <ProjectView.DeleteButton
                    disabled={isPending}
                    onClick={onDelete}
                />

                <ProjectView.ActivateButton
                    disabled={isPending}
                    onClick={onActivate}
                />
                <ProjectView.FinishButton
                    disabled={isPending}
                    onClick={onFinish}
                />
            </ProjectView.Action>

            <ProjectView.Body>
                {isEditTitle ? (
                    <TitleInput
                        titleState={titleState}
                        setTitle={setTitleState}
                    />
                ) : (
                    <Title
                        id={project.id}
                        title={project.title}
                    />
                )}
                {children}
            </ProjectView.Body>
        </ProjectView>
    );
};

export default ProjectInteractiveContainer;
