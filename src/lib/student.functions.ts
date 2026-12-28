import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

// Öğrencinin kendi verileri. Her işlev oturumu kendisi doğrular; satırlar
// veritabanı kurallarıyla da yalnızca sahibine açıktır.
const itemRef = z.object({
  kind: z.enum(["karikatur", "deney"]),
  itemId: z.string().min(1).max(80),
});

const failed = (what: string, error: { message: string }) => {
  console.error(`[student] ${what}`, error.message);
  return new Error("Veriler kaydedilemedi");
};

export const getStudentData = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabase, userId } = context;
    const [favorites, notes, progress, settings] = await Promise.all([
      supabase.from("favorites").select("kind, item_id").eq("user_id", userId).limit(500),
      supabase
        .from("notes")
        .select("id, kind, item_id, text, created_at")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .order("id")
        .limit(500),
      supabase.from("progress").select("kind, item_id, first_try").eq("user_id", userId).limit(500),
      supabase.from("student_settings").select("grade").eq("user_id", userId).maybeSingle(),
    ]);
    const error = favorites.error ?? notes.error ?? progress.error ?? settings.error;
    if (error) throw failed("load", error);
    return {
      favorites: (favorites.data ?? []).map((r) => `${r.kind}:${r.item_id}`),
      notes: (notes.data ?? []).map((r) => ({ id: r.id, kind: r.kind, itemId: r.item_id, text: r.text, createdAt: r.created_at })),
      progress: (progress.data ?? []).map((r) => ({ key: `${r.kind}:${r.item_id}`, firstTry: r.first_try })),
      grade: settings.data?.grade ?? null,
    };
  });

export const saveFavorite = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => itemRef.extend({ on: z.boolean() }).parse(d))
  .handler(async ({ data, context }) => {
    const { supabase, userId } = context;
    const { error } = data.on
      ? await supabase
          .from("favorites")
          .upsert({ user_id: userId, kind: data.kind, item_id: data.itemId }, { onConflict: "user_id,kind,item_id", ignoreDuplicates: true })
      : await supabase.from("favorites").delete().eq("user_id", userId).eq("kind", data.kind).eq("item_id", data.itemId);
    if (error) throw failed("favorite", error);
    return { ok: true };
  });

export const saveNote = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => itemRef.extend({ id: z.uuid(), text: z.string().trim().min(1).max(500) }).parse(d))
  .handler(async ({ data, context }) => {
    const { supabase, userId } = context;
    const { error } = await supabase
      .from("notes")
      .upsert({ id: data.id, user_id: userId, kind: data.kind, item_id: data.itemId, text: data.text }, { onConflict: "id", ignoreDuplicates: true });
    if (error) throw failed("note", error);
    return { ok: true };
  });

export const removeNote = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ id: z.uuid() }).parse(d))
  .handler(async ({ data, context }) => {
    const { supabase, userId } = context;
    const { error } = await supabase.from("notes").delete().eq("user_id", userId).eq("id", data.id);
    if (error) throw failed("note delete", error);
    return { ok: true };
  });

export const saveProgress = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => itemRef.extend({ firstTry: z.boolean() }).parse(d))
  .handler(async ({ data, context }) => {
    const { supabase, userId } = context;
    const { error } = await supabase
      .from("progress")
      .upsert(
        { user_id: userId, kind: data.kind, item_id: data.itemId, first_try: data.firstTry },
        { onConflict: "user_id,kind,item_id", ignoreDuplicates: true },
      );
    if (error) throw failed("progress", error);
    return { ok: true };
  });

export const saveGrade = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ grade: z.number().int().min(5).max(8).nullable() }).parse(d))
  .handler(async ({ data, context }) => {
    const { supabase, userId } = context;
    const { error } = await supabase
      .from("student_settings")
      .upsert({ user_id: userId, grade: data.grade, updated_at: new Date().toISOString() }, { onConflict: "user_id" });
    if (error) throw failed("grade", error);
    return { ok: true };
  });
