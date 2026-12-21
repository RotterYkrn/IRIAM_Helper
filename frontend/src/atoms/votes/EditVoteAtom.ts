import { Option, pipe } from "effect";
import { atom } from "jotai";

import { editTitleAtom, validEditTitleAtom } from "../projects/EditTitleAtom";

import { initVoteUnitsAtom, validVoteUnitsAtom } from "./EditVoteUnitsAtom";

import type { ProjectTitle } from "@/domain/projects/tables/Project";
import type { VoteUnitDtoChunk } from "@/domain/vote/dto/VoteProjectDto";

type EditVoteState = Readonly<{
    title: ProjectTitle;
    units: VoteUnitDtoChunk;
}>;

/**
 * 耐久企画の編集内容を結合する Atom
 */
const baseEditVoteAtom = atom((get) =>
    Option.all({
        title: get(validEditTitleAtom),
        units: get(validVoteUnitsAtom),
    }),
);

/**
 * 耐久企画の編集内容を、保存用に取り出す Atom
 *
 * @description
 * バリデーションエラーがある場合は `null` を返す
 */
export const validEditVoteAtom = atom((get) =>
    pipe(get(baseEditVoteAtom), Option.getOrNull),
);

/**
 * 耐久企画の編集内容がすべて有効なものかどうかのブール値を取得する Atom
 */
export const isValidEditVoteAtom = atom((get) =>
    pipe(get(baseEditVoteAtom), Option.isSome),
);

/**
 * 耐久企画の編集内容を初期化する Atom
 */
export const initEditVoteAtom = atom(null, (_, set, initial: EditVoteState) => {
    set(editTitleAtom, initial.title);
    set(initVoteUnitsAtom, initial.units);
});
