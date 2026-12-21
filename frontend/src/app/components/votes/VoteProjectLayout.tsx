import { Chunk } from "effect";
import { useAtom, useAtomValue, useSetAtom } from "jotai";
import { ArrowDown, ArrowUp, Plus, Trash } from "lucide-react";
import { useEffectEvent, useLayoutEffect } from "react";

import ProjectInteractiveContainer from "../projects/containers/ProjectInteractiveContainer";
import InputField from "../ui/InputField";

import {
    initEditVoteAtom,
    isValidEditVoteAtom,
    validEditVoteAtom,
} from "@/atoms/votes/EditVoteAtom";
import {
    createVoteUnitAtom,
    deleteVoteUnitAtom,
    editVoteLabelAtom,
    editVoteUnitsAtom,
    initNewLabelAtom,
    isValidNewLabelAtom,
    moveVoteUnitPositionAtom,
    newLabelAtom,
} from "@/atoms/votes/EditVoteUnitsAtom";
import { Button } from "@/components/ui/button";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import type { EnduranceUnitId } from "@/domain/endurances/tables/EnduranceUnits";
import type { VoteProjectDto } from "@/domain/vote/dto/VoteProjectDto";
import { errorToast } from "@/utils/toast";

type Props = {
    data: VoteProjectDto;
};

const VoteProjectLayout = ({ data }: Props) => {
    const editUnits = useAtomValue(editVoteUnitsAtom);
    const validEditState = useAtomValue(validEditVoteAtom);
    const initEditUnits = useSetAtom(initEditVoteAtom);
    const [newLabel, setNewLabel] = useAtom(newLabelAtom);
    const initNewLabel = useSetAtom(initNewLabelAtom);
    const isValidNewLabel = useAtomValue(isValidNewLabelAtom);
    const createUnit = useSetAtom(createVoteUnitAtom);
    const editLabel = useSetAtom(editVoteLabelAtom);
    const deleteUnit = useSetAtom(deleteVoteUnitAtom);
    const moveUnit = useSetAtom(moveVoteUnitPositionAtom);
    const isValidState = useAtomValue(isValidEditVoteAtom);

    const initEvent = useEffectEvent(() =>
        initEditUnits({
            title: data.title,
            units: data.units,
        }),
    );

    useLayoutEffect(() => {
        initEvent();
    }, [data]);

    const onSave = async () => {
        if (!validEditState) {
            errorToast(`無効なフィールドがあります`);
            return;
        }
    };

    const handleAddUnit = () => {
        if (isValidNewLabel) {
            createUnit(newLabel.input);
            initNewLabel();
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if ((e.ctrlKey || e.metaKey) && e.key === "Enter" && isValidNewLabel) {
            e.preventDefault();
            handleAddUnit();
        }
    };

    const handleEditLabel = (id: EnduranceUnitId, input: string) => {
        editLabel(id, input);
    };

    const handleDeleteUnit = (id: EnduranceUnitId) => {
        deleteUnit(id);
    };

    const handleMoveUnit = (id: EnduranceUnitId, newPosition: number) => {
        moveUnit(id, newPosition);
    };

    return (
        <ProjectInteractiveContainer
            isPendingAction={false}
            onDuplicate={() => {}}
        >
            <div className="flex items-center justify-center gap-6">
                <InputField
                    label="投票候補"
                    className="w-50 text-lg px-1"
                    value={newLabel.input}
                    error={newLabel.error}
                    placeholder="候補を追加..."
                    setValue={(value) => setNewLabel(value)}
                    onKeyDown={handleKeyDown}
                />
                <div className="relative pt-4">
                    <Button
                        size={"icon"}
                        className="bg-sky-500 hover:bg-sky-500/80
                            disabled:bg-gray-400"
                        disabled={!isValidNewLabel}
                        onClick={handleAddUnit}
                    >
                        <Plus />
                    </Button>
                    <span
                        className="absolute top-full left-1/2 -translate-x-1/2
                            text-xs text-muted-foreground font-semibold
                            whitespace-nowrap"
                    >
                        Ctrl + Enter
                    </span>
                </div>
            </div>

            <div className="flex flex-col items-center justify-center gap-2">
                <span className="text-lg font-semibold">候補一覧</span>
                <div
                    className="max-h-100 overflow-auto w-md rounded-md border
                        border-pink-100 shadow px-2"
                >
                    <Table className="rounded-md text-md">
                        <TableHeader>
                            <TableRow className="bg-white border-pink-200 z-10">
                                <TableHead className="w-15 text-center">
                                    <div
                                        className="flex items-center
                                            justify-center"
                                    >
                                        No.
                                        {/* <Button
                                            variant="ghost"
                                            size="icon-xs"
                                            onClick={() =>
                                                setSortOrder(
                                                    sortOrder === "asc"
                                                        ? "desc"
                                                        : "asc",
                                                )
                                            }
                                        >
                                            <ArrowUpDown />
                                        </Button> */}
                                    </div>
                                </TableHead>
                                <TableHead>候補名</TableHead>
                                <TableHead className="w-15 text-center"></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {Chunk.isNonEmpty(editUnits) ? (
                                Chunk.map(editUnits, (unit) => (
                                    <TableRow
                                        key={unit.id}
                                        className="border-pink-200"
                                    >
                                        <TableCell className="text-center">
                                            {unit.position + 1}
                                        </TableCell>
                                        <TableCell>
                                            {/* {unit.label.input} */}
                                            <InputField
                                                value={unit.label.input}
                                                error={unit.label.error}
                                                setValue={(value) =>
                                                    handleEditLabel(
                                                        unit.id,
                                                        value,
                                                    )
                                                }
                                                className="text-left"
                                            />
                                        </TableCell>
                                        <TableCell className="text-center">
                                            <Button
                                                variant="ghost"
                                                size="icon-sm"
                                                disabled={unit.position === 0}
                                                onClick={() =>
                                                    handleMoveUnit(
                                                        unit.id,
                                                        unit.position - 1,
                                                    )
                                                }
                                            >
                                                <ArrowUp />
                                            </Button>
                                            <Button
                                                variant="ghost"
                                                size="icon-sm"
                                                disabled={
                                                    unit.position ===
                                                    editUnits.length - 1
                                                }
                                                onClick={() =>
                                                    handleMoveUnit(
                                                        unit.id,
                                                        unit.position + 1,
                                                    )
                                                }
                                            >
                                                <ArrowDown />
                                            </Button>
                                            <Button
                                                variant="ghost"
                                                size="icon-sm"
                                                className="hover:text-white
                                                    hover:bg-destructive"
                                                onClick={() =>
                                                    handleDeleteUnit(unit.id)
                                                }
                                            >
                                                <Trash />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell
                                        colSpan={3}
                                        className="h-15 text-center"
                                    >
                                        未登録
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </div>
            </div>
        </ProjectInteractiveContainer>
    );
};

export default VoteProjectLayout;
