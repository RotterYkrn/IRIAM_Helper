import { Schema } from "effect";

import {
    ProjectIdSchema,
    type ProjectId,
} from "@/domain/projects/tables/Project";
import type { Database } from "@/lib/database.types";

/** {@link EnduranceUnitsSchema} */
export type EnduranceUnitsEncoded = Readonly<
    Database["public"]["Tables"]["endurance_units"]["Row"]
>;

export const EnduranceUnitIdSchema = Schema.UUID.pipe(
    Schema.brand("EnduranceUnitId"),
);
export type EnduranceUnitId = typeof EnduranceUnitIdSchema.Type;

export const EnduranceUnitPositionSchema = Schema.NonNegativeInt;
export type EnduranceUnitPosition = typeof EnduranceUnitPositionSchema.Type;

export const EnduranceUnitLabelSchema = Schema.String.pipe(
    Schema.minLength(1, {
        message: () => "1文字以上入力してください",
    }),
    Schema.brand("EnduranceUnitLabel"),
);
export type EnduranceUnitLabel = typeof EnduranceUnitLabelSchema.Type;

export const EnduranceTargetCountSchema = Schema.Number.pipe(
    Schema.nonNegative({
        message: () => "0以上の数を入力してください",
    }),
    Schema.brand("EnduranceTargetCount"),
);
export type EnduranceTargetCount = typeof EnduranceTargetCountSchema.Type;

export const EnduranceCurrentCountSchema = Schema.Number;
export type EnduranceCurrentCount = typeof EnduranceCurrentCountSchema.Type;

/** {@link EnduranceUnitsSchema} */
export type EnduranceUnits = Readonly<{
    id: EnduranceUnitId;
    project_id: ProjectId;
    position: EnduranceUnitPosition;
    label: EnduranceUnitLabel;
    target_count: EnduranceTargetCount;
    current_count: EnduranceCurrentCount;
    created_at: Date;
    updated_at: Date;
}>;

/**
 * endurance_units テーブル
 * 耐久するものごとの設定
 */
export const EnduranceUnitsSchema: Schema.Schema<
    EnduranceUnits,
    EnduranceUnitsEncoded
> = Schema.Struct({
    id: EnduranceUnitIdSchema,
    project_id: ProjectIdSchema,
    position: EnduranceUnitPositionSchema,
    label: EnduranceUnitLabelSchema,
    target_count: EnduranceTargetCountSchema,
    current_count: EnduranceCurrentCountSchema,
    created_at: Schema.Date,
    updated_at: Schema.Date,
});
