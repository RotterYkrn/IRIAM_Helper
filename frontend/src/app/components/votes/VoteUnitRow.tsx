import { ArrowDown, ArrowUp, Trash } from "lucide-react";

import { type EditVoteUnit } from "@/atoms/votes/EditVoteUnitsAtom";
import { Button } from "@/components/ui/button";
import { TableCell, TableRow } from "@/components/ui/table";

const VoteUnitRow = ({
    unit,
    length,
}: {
    unit: EditVoteUnit;
    length: number;
}) => {
    return (
        <TableRow
            key={unit.id}
            className="border-pink-200"
        >
            <TableCell className="text-center">{unit.position + 1}</TableCell>
            <TableCell>{unit.label.input}</TableCell>
            <TableCell className="text-center">
                <Button
                    variant="ghost"
                    size="icon-sm"
                    disabled={unit.position === 0}
                    // onClick={() =>
                    //     createUnit(unit.label.input)
                    // }
                >
                    <ArrowUp />
                </Button>
                <Button
                    variant="ghost"
                    size="icon-sm"
                    disabled={unit.position === length - 1}
                    // onClick={() =>
                    //     createUnit(unit.label.input)
                    // }
                >
                    <ArrowDown />
                </Button>
                <Button
                    variant="ghost"
                    size="icon-sm"
                    className="hover:text-white hover:bg-destructive"
                    // onClick={() => deleteUnit()}
                >
                    <Trash />
                </Button>
            </TableCell>
        </TableRow>
    );
};

export default VoteUnitRow;
