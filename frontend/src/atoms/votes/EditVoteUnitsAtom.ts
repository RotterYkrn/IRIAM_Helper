import { Chunk, Either, Option, Order, pipe, Schema } from "effect";
import { atom } from "jotai";
import { atomFamily } from "jotai-family";

import type { EditState } from "../types";

import {
    EnduranceUnitLabelSchema,
    type EnduranceUnitId,
    type EnduranceUnitLabel,
    type EnduranceUnitPosition,
} from "@/domain/endurances/tables/EnduranceUnits";
import type {
    VoteUnitDto,
    VoteUnitDtoChunk,
} from "@/domain/vote/dto/VoteProjectDto";

type LabelState = EditState<EnduranceUnitLabel>;

export type EditVoteUnit = Omit<VoteUnitDto, "label"> &
    Readonly<{
        label: LabelState;
    }>;

export const editVoteUnitsAtom = atom<Chunk.Chunk<EditVoteUnit>>(Chunk.empty());

export const initVoteUnitsAtom = atom(
    null,
    (_, set, initialUnits: VoteUnitDtoChunk) => {
        set(
            editVoteUnitsAtom,
            Chunk.map(initialUnits, (u) => ({
                ...u,
                label: {
                    input: u.label,
                    valid: Option.some(u.label),
                    error: null,
                },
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

export const updateVoteLabelAtom = atomFamily((id: EnduranceUnitId) =>
    atom(
        (get) =>
            pipe(
                editVoteUnitsAtom,
                get,
                Chunk.findFirst((u) => u.id === id),
                Option.map((u) => u.label),
                Option.getOrNull,
            ),
        (_, set, input: string) => {
            set(editVoteUnitsAtom, (prev) =>
                Chunk.map(prev, (u) =>
                    u.id === id
                        ? pipe(
                              input,
                              Schema.decodeEither(EnduranceUnitLabelSchema),
                              (result) => ({
                                  ...u,
                                  label: {
                                      input,
                                      valid: Option.getRight(result),
                                      error: Either.isLeft(result)
                                          ? result.left.message
                                          : null,
                                  },
                              }),
                          )
                        : u,
                ),
            );
        },
    ),
);

export const deleteVoteUnitAtom = atom(null, (_, set, id: EnduranceUnitId) => {
    set(editVoteUnitsAtom, (prev) =>
        pipe(
            prev,
            Chunk.filter((u) => u.id !== id),
            Chunk.sort(
                Order.mapInput(Order.number, (u: EditVoteUnit) => u.position),
            ),
            Chunk.map((u, i) => ({
                ...u,
                position: i,
            })),
        ),
    );

    updateVoteLabelAtom.remove(id);
});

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
        Chunk.map((u) =>
            Option.all({
                id: Option.some(u.id),
                position: Option.some(u.position),
                label: u.label.valid,
                current_count: Option.some(u.current_count),
            }),
        ),
        (units) => (Chunk.isEmpty(units) ? Chunk.make(Option.none()) : units),
        Option.all,
        Option.map(Chunk.fromIterable),
        Option.flatMap((units) =>
            Chunk.isEmpty(units) ? Option.none() : Option.some(units),
        ),
        Option.getOrNull,
    ),
);
