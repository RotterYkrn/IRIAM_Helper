import { ArrowDown, ArrowUp, Pencil, Trash } from "lucide-react";
import { useState } from "react";

import InputField from "../ui/InputField";

import { Button } from "@/components/ui/button";
import { TableCell, TableRow } from "@/components/ui/table";
import type { VoteUnitDto } from "@/domain/vote/dto/VoteProjectDto";

const VoteUnitRow = ({
    unit,
    length,
}: {
    unit: VoteUnitDto;
    length: number;
}) => {
    const [isEditLabel, setIsEditLabel] = useState(false);

    return (
        <TableRow
            key={unit.id}
            className="border-pink-200"
        >
            <TableCell className="text-center">{unit.position + 1}</TableCell>
            <TableCell>
                {isEditLabel ? (
                    <InputField
                        value={""}
                        error={""}
                        setValue={() => {}}
                        className="text-left"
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
                    // onClick={() => handleMoveUnit(unit.id, unit.position - 1)}
                >
                    <ArrowUp />
                </Button>
                <Button
                    variant="ghost"
                    size="icon-sm"
                    disabled={unit.position === length - 1}
                    // onClick={() => handleMoveUnit(unit.id, unit.position + 1)}
                >
                    <ArrowDown />
                </Button>
                <Button
                    variant="ghost"
                    size="icon-sm"
                    className="hover:text-white hover:bg-destructive"
                    // onClick={() => handleDeleteUnit(unit.id)}
                >
                    <Trash />
                </Button>
            </TableCell>
        </TableRow>
    );
};

export default VoteUnitRow;
