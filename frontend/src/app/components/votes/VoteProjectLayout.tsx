import { Chunk, Order, pipe } from "effect";
import { useAtom, useAtomValue, useSetAtom } from "jotai";
import { Loader2, SendHorizonal } from "lucide-react";
import { useEffectEvent, useLayoutEffect, useRef } from "react";

import ProjectInteractiveContainer from "../projects/containers/ProjectInteractiveContainer";
import InputField from "../ui/InputField";

import VoteUnitRow from "./VoteUnitRow";

import { initEditVoteAtom } from "@/atoms/votes/EditVoteAtom";
import {
    initNewLabelAtom,
    moveVoteUnitPositionAtom,
    newLabelAtom,
    validNewLabelAtom,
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
import type {
    EnduranceUnitId,
    EnduranceUnitLabel,
    EnduranceUnitPosition,
} from "@/domain/endurances/tables/EnduranceUnits";
import type {
    VoteProjectDto,
    VoteUnitDto,
} from "@/domain/vote/dto/VoteProjectDto";
import { useVoteProjectMutation } from "@/hooks/votes/useVoteProjectMutation";
import { errorToast } from "@/utils/toast";

type Props = {
    data: VoteProjectDto;
};

const VoteProjectLayout = ({ data }: Props) => {
    const { createUnit, deleteUnit, moveUnitPosition } =
        useVoteProjectMutation();

    const initEditUnits = useSetAtom(initEditVoteAtom);
    const [newLabel, setNewLabel] = useAtom(newLabelAtom);
    const initNewLabel = useSetAtom(initNewLabelAtom);
    const validNewLabel = useAtomValue(validNewLabelAtom);
    const moveUnit = useSetAtom(moveVoteUnitPositionAtom);

    const newLabelFieldRef = useRef<HTMLInputElement>(null);

    const initEvent = useEffectEvent(() =>
        initEditUnits({
            title: data.title,
            units: data.units,
        }),
    );

    useLayoutEffect(() => {
        initEvent();
    }, [data]);

    const units = data.units;

    const handleAddUnit = () => {
        if (!validNewLabel) {
            return;
        }

        createUnit.mutate(
            {
                project_id: data.id,
                position: units.length,
                label: validNewLabel,
            },
            {
                onSuccess: () => {
                    initNewLabel();
                    requestAnimationFrame(() => {
                        newLabelFieldRef.current?.focus();
                    });
                },
            },
        );
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
            e.preventDefault();
            handleAddUnit();
        }
    };

    const onDeleteUnit = (id: EnduranceUnitId, label: EnduranceUnitLabel) => {
        if (!confirm(`${label}を削除しますか？`)) {
            return;
        }

        const deletedUnits = pipe(
            units,
            Chunk.filter((u) => u.id !== id),
            Chunk.sort(
                Order.mapInput(Order.number, (u: VoteUnitDto) => u.position),
            ),
            Chunk.map((u, i) => ({
                ...u,
                position: i,
            })),
        );

        deleteUnit.mutate(
            {
                project_id: data.id,
                units: deletedUnits,
            },
            {
                onError: () => {
                    errorToast(`${label}を削除できませんでした。`);
                },
            },
        );
    };

    const onMoveUnitPosition = (
        id: EnduranceUnitId,
        newPosition: EnduranceUnitPosition,
    ) => {
        const movedUnits = pipe(
            units,
            Chunk.toArray,
            (arr) => {
                if (newPosition < 0 || newPosition >= arr.length) {
                    return arr;
                }

                const index = arr.findIndex((action) => action.id === id);
                if (index === -1) {
                    return arr;
                }

                const [moved] = arr.splice(index, 1);
                arr.splice(newPosition, 0, moved!);
                return arr;
            },
            Chunk.fromIterable,
            Chunk.map((action, i) => ({
                ...action,
                position: i,
            })),
        );

        moveUnitPosition.mutate({
            project_id: data.id,
            units: movedUnits,
        });
    };

    return (
        <ProjectInteractiveContainer
            isPendingAction={false}
            onDuplicate={() => {}}
        >
            <div className="flex items-center justify-center gap-6">
                <InputField
                    ref={newLabelFieldRef}
                    label="投票候補"
                    className="w-50 text-lg px-1"
                    value={newLabel.input}
                    error={newLabel.error}
                    placeholder="候補を追加..."
                    disabled={createUnit.isPending}
                    setValue={(value) => setNewLabel(value)}
                    onKeyDown={handleKeyDown}
                    autoFocus
                />
                <div className="relative pt-4">
                    <Button
                        size={"icon"}
                        className="bg-sky-500 hover:bg-sky-500/80
                            disabled:bg-gray-400"
                        disabled={!validNewLabel}
                        onClick={handleAddUnit}
                    >
                        {createUnit.isPending ? (
                            <Loader2 className="animate-spin" />
                        ) : (
                            <SendHorizonal />
                        )}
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
                            {Chunk.isNonEmpty(units) ? (
                                Chunk.map(units, (unit) => (
                                    <VoteUnitRow
                                        key={unit.id}
                                        unit={unit}
                                        length={units.length}
                                        onDeleteUnit={onDeleteUnit}
                                        onMoveUnitPosition={onMoveUnitPosition}
                                    />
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
