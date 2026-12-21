import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, ExternalLink, Plus } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { useAppContext } from "@/contexts/apps/useAppContext";
import type { ProjectType } from "@/domain/projects/tables/Project";
import { useCreateProject } from "@/hooks/projects/useCreateProject";
import { cn } from "@/lib/utils";
import { errorToast, successToast } from "@/utils/toast";

/** Dialog.Root に渡すプロパティ */
type Props = {
    variant?:
        | "outline"
        | "default"
        | "link"
        | "secondary"
        | "ghost"
        | "destructive"
        | null;
    className?: string;
};

const DisplayProjectType: Record<ProjectType, string> = {
    endurance: "耐久企画",
    "enter-endurance": "入室耐久",
    "multi-endurance": "耐久企画（複数）",
    "gift-category-endurance": "ラブカテ耐久",
    vote: "投票系企画",
    panel_open: "パネル開け",
};

/**
 * 企画の種類を選択するダイアログ
 *
 * @description
 * 企画新規作成時に、作成する企画の種類を選択するために使用します。
 */
const SelectProjectTypeDialog = ({ variant, className }: Props) => {
    const { setIsOpenSideBar } = useAppContext();
    const [open, setOpen] = useState(false);
    const [step, setStep] = useState<"main" | "endurance-detail">("main");
    const navigate = useNavigate();
    const create = useCreateProject();

    const handleTriggerClick = () => {
        setStep("main");
        setOpen(true);
    };

    const handleCreate = (type: ProjectType) => {
        create[type].mutate(undefined, {
            onSuccess: (projectId) => {
                successToast(`${DisplayProjectType[type]}を作成しました`);
                setOpen(false);
                setIsOpenSideBar(false);
                navigate(`/projects/${type}/${projectId}`);
            },
            onError: () => {
                errorToast(
                    "企画の作成に失敗しました。時間をおいて再度お試しください",
                );
            },
        });
    };

    const handleSelect = (type: string) => {
        setOpen(false);
        setIsOpenSideBar(false);
        navigate(`/projects/create/${type}`);
    };

    return (
        <Dialog.Root
            open={open}
            onOpenChange={setOpen}
        >
            <Dialog.Trigger asChild>
                <Button
                    variant={variant || "outline"}
                    className={cn("", className)}
                    onClick={handleTriggerClick}
                >
                    <Plus />
                    企画新規作成
                </Button>
            </Dialog.Trigger>
            <Dialog.Portal>
                <Dialog.Overlay className="fixed z-45 inset-0 bg-black/50" />

                <Dialog.Content
                    className="fixed z-50 left-1/2 top-1/2 w-[90vw] max-w-md
                        -translate-x-1/2 -translate-y-1/2 rounded-lg bg-white
                        p-6 shadow-lg"
                >
                    <Dialog.Title className="text-lg font-bold mb-4">
                        企画の種類を選択
                    </Dialog.Title>
                    <Dialog.DialogDescription>
                        新しく作成する企画の種類を選択してください。
                    </Dialog.DialogDescription>

                    <div className="flex flex-col gap-3 mt-4">
                        {step === "main" ? (
                            <>
                                <Button
                                    variant={"outline"}
                                    size={"lg"}
                                    className="relative border-black"
                                    onClick={() => setStep("endurance-detail")}
                                >
                                    耐久企画
                                    <ChevronRight className="absolute right-2" />
                                </Button>

                                <Button
                                    variant={"outline"}
                                    size={"lg"}
                                    className="relative border-black"
                                    onClick={() => handleCreate("vote")}
                                >
                                    投票系
                                </Button>

                                <Button
                                    variant={"outline"}
                                    size={"lg"}
                                    className="border-black"
                                    disabled={true}
                                    onClick={() => handleSelect("panel-open")}
                                >
                                    パネル開け（準備中）
                                </Button>

                                <Button
                                    variant={"outline"}
                                    size={"lg"}
                                    asChild
                                    className="border-black text-blue-600
                                        hover:text-blue-800 hover:underline"
                                >
                                    <a
                                        href="https://namazu-tools.net/super-gacha/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <span>
                                            スーパーガチャツール（なまづつーるず）
                                        </span>
                                        <ExternalLink size={16} />
                                    </a>
                                </Button>
                            </>
                        ) : (
                            <div className="flex flex-col gap-3">
                                <Button
                                    variant={"outline"}
                                    size={"lg"}
                                    className="border-black"
                                    onClick={() => handleSelect("endurance")}
                                >
                                    カウント型耐久（単体）
                                </Button>

                                <Button
                                    variant={"outline"}
                                    size={"lg"}
                                    className="border-black"
                                    onClick={() =>
                                        handleSelect("multi-endurance")
                                    }
                                >
                                    カウント型耐久（複数）
                                </Button>

                                <Button
                                    variant={"outline"}
                                    size={"lg"}
                                    className="border-black"
                                    onClick={() =>
                                        handleSelect("/gift-category-endurance")
                                    }
                                >
                                    ラブカテ耐久
                                </Button>

                                <Button
                                    variant={"outline"}
                                    size={"lg"}
                                    className="relative border-black"
                                    onClick={() => setStep("main")}
                                >
                                    <ChevronLeft className="absolute left-2" />
                                    戻る
                                </Button>
                            </div>
                        )}
                    </div>

                    <Dialog.Close
                        className="absolute right-3 top-3 text-gray-400
                            hover:text-black"
                    >
                        ✕
                    </Dialog.Close>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
};

export default SelectProjectTypeDialog;
