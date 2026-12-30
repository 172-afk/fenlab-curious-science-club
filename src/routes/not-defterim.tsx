import { useState, type FormEvent } from "react";
import { AccountNotice } from "@/components/ProgressPanel";
import { createFileRoute } from "@tanstack/react-router";
import { FlaskConical, MessagesSquare, NotebookPen, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cartoons } from "@/data/cartoons";
import { experiments } from "@/data/experiments";
import type { ItemKind } from "@/data/types";
import { useFenlabStore } from "@/hooks/use-fenlab-store";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/not-defterim")({
  head: () => ({
    meta: seo("Not Defterim | FenLab", "Deney ve karikatürler için gözlem notlarını ekle, düzenli tut."),
  }),
  component: NotesPage,
});

function itemTitle(kind: ItemKind, itemId: string): string {
  const list = kind === "deney" ? experiments : cartoons;
  return list.find((i) => i.id === itemId)?.title ?? "Silinmiş içerik";
}

function NotesPage() {
  const { notes, addNote, deleteNote } = useFenlabStore();
  const [target, setTarget] = useState("");
  const [text, setText] = useState("");
  const canSave = target !== "" && text.trim() !== "";

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const [kind, itemId] = target.split(":");
    if (!canSave || !itemId || (kind !== "deney" && kind !== "karikatur")) return;
    addNote(kind, itemId, text);
    setText("");
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <AccountNotice />
      <h1 className="flex items-center gap-3 text-3xl font-extrabold sm:text-4xl">
        <NotebookPen className="size-8 text-primary" aria-hidden="true" />
        Not Defterim
      </h1>
      <p className="mt-2 text-lg text-muted-foreground">Gözlemlerini ve aklında kalanları buraya yaz.</p>
      <p className="mt-3 rounded-2xl bg-warning-soft p-3 text-sm font-bold text-foreground">
        Giriş yaptıysan notların hesabına kaydedilir. Giriş yapmadıysan sayfayı yenileyince silinir.
      </p>

      <form onSubmit={onSubmit} className="mt-6 flex flex-col gap-4 rounded-3xl border-2 border-border bg-card p-4 shadow-card sm:p-6">
        <div className="flex flex-col gap-2">
          <Label htmlFor="not-konu" className="text-base font-bold">
            Hangi deney ya da karikatür?
          </Label>
          <Select value={target} onValueChange={setTarget}>
            <SelectTrigger id="not-konu" className="h-12 rounded-2xl border-2 text-base">
              <SelectValue placeholder="Bir konu seç" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Mini Deneyler</SelectLabel>
                {experiments.map((e) => (
                  <SelectItem key={e.id} value={`deney:${e.id}`} className="py-2.5 text-base">
                    {e.title}
                  </SelectItem>
                ))}
              </SelectGroup>
              <SelectGroup>
                <SelectLabel>Kavram Karikatürleri</SelectLabel>
                {cartoons.map((c) => (
                  <SelectItem key={c.id} value={`karikatur:${c.id}`} className="py-2.5 text-base">
                    {c.title}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="not-metin" className="text-base font-bold">
            Notun
          </Label>
          <Textarea
            id="not-metin"
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={500}
            rows={3}
            placeholder="Ne gözlemledin? Neyi merak ettin?"
            className="rounded-2xl border-2 text-base"
          />
        </div>
        <Button type="submit" size="xl" disabled={!canSave} className="w-full sm:w-auto sm:self-start">
          <Plus />
          Not Ekle
        </Button>
      </form>

      <h2 className="mt-8 text-2xl font-extrabold">Notlarım ({notes.length})</h2>
      {notes.length === 0 ? (
        <p className="mt-4 rounded-2xl bg-muted p-5 font-semibold text-muted-foreground">
          Henüz notun yok. Yukarıdan ilk notunu ekle!
        </p>
      ) : (
        <ul className="mt-4 flex flex-col gap-3">
          {notes.map((note) => {
            const title = itemTitle(note.kind, note.itemId);
            const KindIcon = note.kind === "deney" ? FlaskConical : MessagesSquare;
            return (
              <li key={note.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 rounded-3xl border-2 border-border bg-card p-4 shadow-card">
                <div className="min-w-0">
                  <p className="flex flex-wrap items-center gap-2 text-sm font-extrabold text-primary">
                    <KindIcon className="size-4 shrink-0" aria-hidden="true" />
                    <span>{title}</span>
                    <span className="font-semibold text-muted-foreground">· {new Date(note.createdAt).toLocaleDateString("tr-TR")}</span>
                  </p>
                  <p className="mt-1.5 whitespace-pre-wrap break-words text-base leading-relaxed">{note.text}</p>
                </div>
                <Button
                  variant="ghost"
                  size="icon-xl"
                  aria-label={`${title} notunu sil`}
                  onClick={() => deleteNote(note.id)}
                  className="rounded-full text-destructive hover:bg-destructive-soft hover:text-destructive"
                >
                  <Trash2 />
                </Button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
