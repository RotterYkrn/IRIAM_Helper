import { Schema } from "effect";

import {
    EnduranceUnitIdSchema,
    EnduranceUnitLabelSchema,
} from "@/domain/endurances/tables/EnduranceUnits";

export const UpdateVoteUnitLabelArgs = Schema.Struct({
    id: EnduranceUnitIdSchema,
    label: EnduranceUnitLabelSchema,
});
export type UpdateVoteUnitLabelArgs = typeof UpdateVoteUnitLabelArgs.Type;

export const UpdateVoteUnitLabelReturn = Schema.Struct({
    id: EnduranceUnitIdSchema,
    label: EnduranceUnitLabelSchema,
});
export type UpdateVoteUnitLabelReturn = typeof UpdateVoteUnitLabelReturn.Type;
