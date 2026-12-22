import { Chunk, Either, Option, pipe, Schema } from "effect";
import { atom } from "jotai";

import type { EditState } from "../types";

import {
    EnduranceUnitIdSchema,
    EnduranceUnitLabelSchema,
    type EnduranceUnitId,
    type EnduranceUnitLabel,
    type EnduranceUnitPosition,
} from "@/domain/endurances/tables/EnduranceUnits";
import type { VoteUnitDtoChunk } from "@/domain/vote/dto/VoteProjectDto";

type LabelState = EditState<EnduranceUnitLabel>;

export type EditVoteUnit = {
    id: EnduranceUnitId;
    position: EnduranceUnitPosition;
    label: LabelState;

    isNew: boolean;
};

export const editVoteUnitsAtom = atom<Chunk.Chunk<EditVoteUnit>>(Chunk.empty());

export const initVoteUnitsAtom = atom(
    null,
    (_, set, initialUnits: VoteUnitDtoChunk) => {
        set(
            editVoteUnitsAtom,
            Chunk.map(initialUnits, (action) => ({
                id: action.id,
                position: action.position,
                label: {
                    input: action.label,
                    valid: Option.some(action.label),
                    error: null,
                },
                isNew: false,
            })),
        );
    },
);

export const baseNewLabelAtom = atom<LabelState>({
    input: "",
    valid: Option.none(),
    error: null,
});

export const initNewLabelAtom = atom(null, (_, set) => {
    set(baseNewLabelAtom, {
        input: "",
        valid: Option.none(),
        error: null,
    });
});

export const newLabelAtom = atom(
    (get) => get(baseNewLabelAtom),
    (_, set, input: string) => {
        pipe(input, Schema.decodeEither(EnduranceUnitLabelSchema), (result) =>
            set(baseNewLabelAtom, {
                input,
                valid: Option.getRight(result),
                error: Either.isLeft(result) ? result.left.message : null,
            }),
        );
    },
);

export const validNewLabelAtom = atom((get) =>
    pipe(baseNewLabelAtom, get, (state) => state.valid, Option.getOrNull),
);

export const createVoteUnitAtom = atom(null, (_, set, input: string) => {
    set(editVoteUnitsAtom, (prev) =>
        Chunk.append(prev, {
            id: EnduranceUnitIdSchema.make(crypto.randomUUID()),
            position: prev.length,
            label: pipe(
                input,
                Schema.decodeEither(EnduranceUnitLabelSchema),
                (result) => ({
                    input,
                    valid: Option.getRight(result),
                    error: Either.isLeft(result) ? result.left.message : null,
                }),
            ),
            isNew: true,
        }),
    );
});

export const deleteVoteUnitAtom = atom(null, (_, set, id: EnduranceUnitId) => {
    set(editVoteUnitsAtom, (prev) =>
        pipe(
            prev,
            Chunk.filter((action) => action.id !== id),
            Chunk.map((action, i) => ({
                ...action,
                position: i,
            })),
        ),
    );
});

export const editVoteLabelAtom = atom(
    null,
    (_, set, id: EnduranceUnitId, input: string) => {
        set(editVoteUnitsAtom, (prev) =>
            Chunk.map(prev, (action) =>
                action.id === id
                    ? pipe(
                          input,
                          Schema.decodeEither(EnduranceUnitLabelSchema),
                          (result) => ({
                              ...action,
                              label: {
                                  ...action.label,
                                  input,
                                  valid: Option.getRight(result),
                                  error: Either.isLeft(result)
                                      ? result.left.message
                                      : null,
                              },
                          }),
                      )
                    : action,
            ),
        );
    },
);

export const moveVoteUnitPositionAtom = atom(
    null,
    (_, set, id: EnduranceUnitId, newPosition: EnduranceUnitPosition) => {
        set(editVoteUnitsAtom, (prev) =>
            pipe(
                prev,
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
            ),
        );
    },
);

export const validVoteUnitsAtom = atom((get) =>
    pipe(
        get(editVoteUnitsAtom),
        Chunk.map((action) =>
            Option.all({
                id: Option.some(action.isNew ? null : action.id),
                position: Option.some(action.position),
                label: action.label.valid,
            }),
        ),
        (units) => (Chunk.isEmpty(units) ? Chunk.make(Option.none()) : units),
        Option.all,
        Option.map(Chunk.fromIterable),
        Option.flatMap((units) =>
            Chunk.isEmpty(units) ? Option.none() : Option.some(units),
        ),
    ),
);
