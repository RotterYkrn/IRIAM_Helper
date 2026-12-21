import { Option } from "effect";
import { useAtom, useAtomValue } from "jotai";
import { Pencil } from "lucide-react";
import { useState } from "react";

import InputField from "./InputField";

import {
    editTitleAtom,
    validEditTitleAtom,
} from "@/atoms/projects/EditTitleAtom";
import { Button } from "@/components/ui/button";
import type { ProjectId, ProjectTitle } from "@/domain/projects/tables/Project";
import { useUpdateTitle } from "@/hooks/projects/useUpdateTitle";
import { errorToast } from "@/utils/toast";

type Props = {
    id: ProjectId;
    title: ProjectTitle;
};

const Title = ({ id, title }: Props) => {
    const [isEdit, setIsEdit] = useState(false);
    const [titleState, setTitleState] = useAtom(editTitleAtom);
    const validEditTitle = useAtomValue(validEditTitleAtom);

    const updateTitle = useUpdateTitle();

    const handleUpdateTitle = () => {
        if (Option.isNone(validEditTitle)) {
            return;
        }

        if (validEditTitle.value == title) {
            setIsEdit(false);
            return;
        }

        updateTitle.mutate(
            { id, title: validEditTitle.value },
            {
                onSuccess: () => {
                    setIsEdit(false);
                },
                onError: () => {
                    errorToast("企画タイトルの更新に失敗しました");
                },
            },
        );
    };

    if (isEdit) {
        return (
            <InputField
                label="企画タイトル"
                error={titleState.error}
                setValue={setTitleState}
                value={titleState.input}
                disabled={updateTitle.isPending}
                onBlur={handleUpdateTitle}
                className={`text-3xl font-bold w-120
                    ${updateTitle.isPending ? "cursor-wait" : ""}`}
            />
        );
    }

    return (
        <div className="group inline-flex items-end">
            <h1 className="text-3xl font-bold">{title}</h1>
            <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => setIsEdit(true)}
                className="opacity-0 text-muted-foreground hover:bg-transparent
                    group-hover:opacity-100 transition-opacity duration-200"
            >
                <Pencil />
            </Button>
        </div>
    );
};

export default Title;
