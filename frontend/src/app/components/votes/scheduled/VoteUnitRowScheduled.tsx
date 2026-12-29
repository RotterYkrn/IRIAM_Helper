import { Option } from "effect";
import { useAtom } from "jotai";
import { ArrowDown, ArrowUp, Pencil, Trash } from "lucide-react";
import { useState } from "react";

import InputField from "../../ui/InputField";

import { updateVoteLabelAtom } from "@/atoms/votes/EditVoteUnitsAtom";
import { Button } from "@/components/ui/button";
import { TableCell, TableRow } from "@/components/ui/table";
import type {
    EnduranceUnitId,
    EnduranceUnitLabel,
    EnduranceUnitPosition,
} from "@/domain/endurances/tables/EnduranceUnits";
import type { VoteUnitDto } from "@/domain/vote/dto/VoteProjectDto";
import { useVoteProjectMutation } from "@/hooks/votes/useVoteProjectMutation";

const VoteUnitRowScheduled = ({
    unit,
    length,
    onDeleteUnit,
    onMoveUnitPosition,
}: {
    unit: VoteUnitDto;
    length: number;
    onDeleteUnit: (id: EnduranceUnitId, label: EnduranceUnitLabel) => void;
    onMoveUnitPosition: (
        id: EnduranceUnitId,
        newPosition: EnduranceUnitPosition,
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

    return (
        <TableRow
            key={unit.id}
            className="border-pink-200"
        >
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
                    <div className="group inline-flex items-end">
                        {unit.label}
                        <Button
                            variant="ghost"
                            size="icon-xs"
                            onClick={() => setIsEditLabel(true)}
                            className="opacity-0 text-muted-foreground
                                hover:bg-transparent group-hover:opacity-100
                                transition-opacity duration-200"
                        >
                            <Pencil />
                        </Button>
                    </div>
                )}
            </TableCell>
            <TableCell className="text-center">
                <Button
                    variant="ghost"
                    size="icon-sm"
                    disabled={unit.position === 0}
                    onClick={() =>
                        onMoveUnitPosition(unit.id, unit.position - 1)
                    }
                >
                    <ArrowUp />
                </Button>
                <Button
                    variant="ghost"
                    size="icon-sm"
                    disabled={unit.position === length - 1}
                    onClick={() =>
                        onMoveUnitPosition(unit.id, unit.position + 1)
                    }
                >
                    <ArrowDown />
                </Button>
                <Button
                    variant="ghost"
                    size="icon-sm"
                    className="hover:text-white hover:bg-destructive"
                    onClick={() => onDeleteUnit(unit.id, unit.label)}
                >
                    <Trash />
                </Button>
            </TableCell>
        </TableRow>
    );
};

export default VoteUnitRowScheduled;
