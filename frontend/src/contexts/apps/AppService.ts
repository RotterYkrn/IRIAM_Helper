import { Effect, Layer, Runtime } from "effect";

import { EnduranceSupabase } from "@/repositories/endurances/endurance.supabase";
import { EnterEnduranceSupabase } from "@/repositories/enter-endurances/enter-endurance.supabase";
import { GiftCategoryEnduranceSupabase } from "@/repositories/gift-category-endurances/gift-category-endurance.supabase";
import { GiftCategoryMappingSupabase } from "@/repositories/gifts/gift-category-mapping.supabase";
import { GiftCategorySupabase } from "@/repositories/gifts/gift-category.supabase";
import { GiftSupabase } from "@/repositories/gifts/gift.supabase";
import { MultiEnduranceSupabase } from "@/repositories/multi-endurances/multi-endurance.supabase";
import { ProjectSupabase } from "@/repositories/projects/project.supabase";
import { VoteSupabase } from "@/repositories/vote/vote.supabase";

const AppLayer = Layer.mergeAll(
    GiftSupabase,
    GiftCategorySupabase,
    GiftCategoryMappingSupabase,
    ProjectSupabase,
    EnduranceSupabase,
    MultiEnduranceSupabase,
    GiftCategoryEnduranceSupabase,
    VoteSupabase,
    EnterEnduranceSupabase,
);

export type AppService =
    typeof AppLayer extends Layer.Layer<infer R> ? R : never;

const runtime = Effect.runSync(Layer.toRuntime(AppLayer).pipe(Effect.scoped));

export const AppEffect = {
    runPromiseExit: <A, E>(effect: Effect.Effect<A, E, AppService>) =>
        Runtime.runPromiseExit(runtime)(effect),
};
