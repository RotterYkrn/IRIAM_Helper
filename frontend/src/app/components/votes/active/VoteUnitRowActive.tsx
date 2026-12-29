import { Option } from "effect";
import { useAtom } from "jotai";
import { Minus, Pencil, Plus, Trash } from "lucide-react";
import { useState } from "react";

import InputField from "../../ui/InputField";

import { updateVoteLabelAtom } from "@/atoms/votes/EditVoteUnitsAtom";
import { Button } from "@/components/ui/button";
import { TableCell, TableRow } from "@/components/ui/table";
import type { EnduranceActionHistoryActionCount } from "@/domain/endurances/tables/EnduranceActionHistories";
import type {
    EnduranceUnitId,
    EnduranceUnitLabel,
} from "@/domain/endurances/tables/EnduranceUnits";
import type { VoteUnitDto } from "@/domain/vote/dto/VoteProjectDto";
import { useVoteProjectMutation } from "@/hooks/votes/useVoteProjectMutation";

const VoteUnitRowActive = ({
    unit,
    onDeleteUnit,
    onCount,
}: {
    unit: VoteUnitDto;
    onDeleteUnit: (id: EnduranceUnitId, label: EnduranceUnitLabel) => void;
    onCount: (
        id: EnduranceUnitId,
        count: EnduranceActionHistoryActionCount,
    ) => void;
}) => {
    const [isEditLabel, setIsEditLabel] = useState(false);
    const [labelState, setLabelState] = useAtom(updateVoteLabelAtom(unit.id));
    const { updateUnitLabel } = useVoteProjectMutation();

    if (!labelState) {
        return null;
    }

    const handleUpdate = () => {
        const validLabel = labelState.valid;
        if (Option.isNone(validLabel)) {
            return;
        }

        if (validLabel.value === unit.label) {
            setIsEditLabel(false);
        }

        updateUnitLabel.mutate(
            {
                id: unit.id,
                label: validLabel.value,
            },
            {
                onSuccess: () => {
                    setIsEditLabel(false);
                },
            },
        );
    };

    const handleDeleteUnit = () => {
        onDeleteUnit(unit.id, unit.label);
    };

    const handleCount = (count: EnduranceActionHistoryActionCount) => () => {
        onCount(unit.id, count);
    };

    const plusButtonClass =
        "border-sky-200 bg-sky-50/70 text-sky-700 hover:bg-sky-100 hover:text-sky-800";
    const minusButtonClass =
        "border-red-200 bg-red-50/70 text-red-700 hover:bg-red-100 hover:text-red-800";
    const minusButtonDisabled = unit.current_count <= 0;

    return (
        <TableRow className="group border-pink-200 align-middle">
            <TableCell className="text-center">{unit.position + 1}</TableCell>
            <TableCell>
                {isEditLabel ? (
                    <InputField
                        value={labelState.input}
                        error={labelState.error}
                        disabled={updateUnitLabel.isPending}
                        setValue={setLabelState}
                        onBlur={handleUpdate}
                        className="text-left"
                        autoFocus
                    />
                ) : (
                    <div className="group/label inline-flex items-end">
                        {unit.label}
                        <Button
                            variant="ghost"
                            size="icon-xs"
                            onClick={() => setIsEditLabel(true)}
                            className="opacity-0 text-muted-foreground
                                hover:bg-transparent
                                group-hover/label:opacity-100 transition-opacity
                                duration-200"
                        >
                            <Pencil />
                        </Button>
                    </div>
                )}
            </TableCell>
            <TableCell className="py-1">
                <div
                    className="grid grid-rows-[0fr]
                        transition-[grid-template-rows] duration-200 ease-out
                        group-hover:grid-rows-[1fr]
                        group-has-focus-visible:grid-rows-[1fr]"
                >
                    <div className="min-h-0 overflow-hidden">
                        <div className="flex flex-col gap-1 py-1">
                            <div
                                className="flex items-center justify-center
                                    gap-1"
                            >
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="xs"
                                    className={`w-8 gap-0 tabular-nums
                                        ${plusButtonClass}`}
                                    onClick={handleCount(1)}
                                >
                                    <Plus className="block shrink-0" />
                                    <span className="leading-none">1</span>
                                </Button>
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="xs"
                                    className={`w-10 pr-2.5 gap-0 tabular-nums
                                        ${plusButtonClass}`}
                                    onClick={handleCount(10)}
                                >
                                    <Plus className="block shrink-0" />
                                    <span className="leading-none">10</span>
                                </Button>
                            </div>
                            <div
                                className="flex items-center justify-center
                                    gap-1"
                            >
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="xs"
                                    className={`w-8 gap-0 tabular-nums
                                        ${minusButtonClass}`}
                                    disabled={minusButtonDisabled}
                                    onClick={handleCount(-1)}
                                >
                                    <Minus className="block shrink-0" />
                                    <span className="leading-none">1</span>
                                </Button>
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="xs"
                                    className={`w-10 pr-2.5 gap-0 tabular-nums
                                        ${minusButtonClass}`}
                                    disabled={minusButtonDisabled}
                                    onClick={handleCount(
                                        -Math.min(10, unit.current_count),
                                    )}
                                >
                                    <Minus className="block shrink-0" />
                                    <span className="leading-none">10</span>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </TableCell>
            <TableCell className="text-center font-mono tabular-nums">
                {unit.current_count}
            </TableCell>
            <TableCell className="text-center">
                <Button
                    variant="ghost"
                    size="icon-sm"
                    className="hover:text-white hover:bg-destructive"
                    onClick={handleDeleteUnit}
                >
                    <Trash />
                </Button>
            </TableCell>
        </TableRow>
    );
};

export default VoteUnitRowActive;
