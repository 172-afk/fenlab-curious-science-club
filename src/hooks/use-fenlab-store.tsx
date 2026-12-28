import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import type { ProgressMap } from "@/data/badges";
import { isItemKind, itemKey, parseGrade, splitKey, type Grade, type ItemKind } from "@/data/types";
import { lovable } from "@/integrations/lovable-client";
import { getStudentData, removeNote, saveFavorite, saveGrade, saveNote, saveProgress } from "@/lib/student.functions";

export interface Note {
  id: string;
  kind: ItemKind;
  itemId: string;
  text: string;
  /** ISO tarih */
  createdAt: string;
}

interface Data {
  favorites: string[];
  notes: Note[];
  progress: ProgressMap;
  grade: Grade | undefined;
}

interface Store extends Data {
  /** Giriş yapıldıysa veriler hesaba kaydedilir; yapılmadıysa yalnızca sayfa açıkken tutulur. */
  signedIn: boolean;
  loading: boolean;
  loadError: boolean;
  isFavorite: (kind: ItemKind, itemId: string) => boolean;
  toggleFavorite: (kind: ItemKind, itemId: string) => void;
  addNote: (kind: ItemKind, itemId: string, text: string) => void;
  deleteNote: (id: string) => void;
  isDone: (kind: ItemKind, itemId: string) => boolean;
  markDone: (kind: ItemKind, itemId: string, firstTry: boolean) => void;
  setGrade: (grade: Grade | undefined) => void;
  /** Hesaptan yeni yüklenen ve henüz sayfaya uygulanmamış sınıf seçimi */
  restoreGrade: Grade | undefined;
  clearRestoreGrade: () => void;
}

const EMPTY: Data = { favorites: [], notes: [], progress: {}, grade: undefined };

type ServerData = Awaited<ReturnType<typeof getStudentData>>;

function toData(server: ServerData): Data {
  const progress: ProgressMap = {};
  for (const p of server.progress) progress[p.key] = { firstTry: p.firstTry };
  const notes: Note[] = [];
  for (const n of server.notes) {
    if (isItemKind(n.kind)) notes.push({ id: n.id, kind: n.kind, itemId: n.itemId, text: n.text, createdAt: n.createdAt });
  }
  return { favorites: server.favorites, notes, progress, grade: parseGrade(server.grade) };
}

const StoreContext = createContext<Store | null>(null);

export function FenlabStoreProvider({ children }: { children: ReactNode }) {
  const { data: session } = lovable.auth.useSession();
  const userId = session?.user.id;

  const fetchData = useServerFn(getStudentData);
  const sendFavorite = useServerFn(saveFavorite);
  const sendNote = useServerFn(saveNote);
  const sendNoteDelete = useServerFn(removeNote);
  const sendProgress = useServerFn(saveProgress);
  const sendGrade = useServerFn(saveGrade);

  const query = useQuery({
    queryKey: ["student-data", userId],
    queryFn: () => fetchData(),
    enabled: !!userId,
    staleTime: Infinity,
    retry: 1,
  });

  const [state, setState] = useState<Data>(EMPTY);
  const [restoreGrade, setRestoreGrade] = useState<Grade | undefined>(undefined);
  const stateRef = useRef(state);
  stateRef.current = state;
  const userIdRef = useRef(userId);
  userIdRef.current = userId;
  const loadedFor = useRef<string | undefined>(undefined);
  const refetch = query.refetch;

  /** Kayıt başarısız olursa haber ver ve ekranı hesaptaki gerçek duruma döndür. */
  const run = useCallback(
    (request: Promise<unknown>) => {
      request.catch(() => {
        toast.error("Kaydedilemedi. İnternet bağlantını kontrol edip tekrar dene.");
        void refetch().then((r) => {
          if (r.data) setState(toData(r.data));
        });
      });
    },
    [refetch],
  );

  const serverData = query.data;
  useEffect(() => {
    if (!userId) {
      if (loadedFor.current) {
        loadedFor.current = undefined;
        setState(EMPTY);
      }
      return;
    }
    if (!serverData || loadedFor.current === userId) return;
    // Başka bir hesaptan kalan veriyi taşımayız; girişten önce yapılanları ise hesaba ekleriz.
    const local = loadedFor.current ? EMPTY : stateRef.current;
    loadedFor.current = userId;
    const server = toData(serverData);

    for (const key of local.favorites) {
      const ref = splitKey(key);
      if (ref && !server.favorites.includes(key)) run(sendFavorite({ data: { ...ref, on: true } }));
    }
    for (const [key, entry] of Object.entries(local.progress)) {
      const ref = splitKey(key);
      if (ref && !server.progress[key]) run(sendProgress({ data: { ...ref, firstTry: entry.firstTry } }));
    }
    const serverNoteIds = new Set(server.notes.map((n) => n.id));
    const localNotes = local.notes.filter((n) => !serverNoteIds.has(n.id));
    for (const n of localNotes) run(sendNote({ data: { id: n.id, kind: n.kind, itemId: n.itemId, text: n.text } }));
    if (local.grade && !server.grade) run(sendGrade({ data: { grade: local.grade } }));

    setState({
      favorites: [...new Set([...server.favorites, ...local.favorites])],
      notes: [...localNotes, ...server.notes],
      progress: { ...local.progress, ...server.progress },
      grade: server.grade ?? local.grade,
    });
    setRestoreGrade(server.grade);
  }, [userId, serverData, run, sendFavorite, sendProgress, sendNote, sendGrade]);

  const toggleFavorite = useCallback(
    (kind: ItemKind, itemId: string) => {
      const key = itemKey(kind, itemId);
      const on = !stateRef.current.favorites.includes(key);
      setState((s) => ({ ...s, favorites: on ? [...s.favorites, key] : s.favorites.filter((k) => k !== key) }));
      if (userIdRef.current) run(sendFavorite({ data: { kind, itemId, on } }));
    },
    [run, sendFavorite],
  );

  const addNote = useCallback(
    (kind: ItemKind, itemId: string, text: string) => {
      const trimmed = text.trim().slice(0, 500);
      if (!trimmed) return;
      const note: Note = { id: crypto.randomUUID(), kind, itemId, text: trimmed, createdAt: new Date().toISOString() };
      setState((s) => ({ ...s, notes: [note, ...s.notes] }));
      if (userIdRef.current) run(sendNote({ data: { id: note.id, kind, itemId, text: trimmed } }));
    },
    [run, sendNote],
  );

  const deleteNote = useCallback(
    (id: string) => {
      setState((s) => ({ ...s, notes: s.notes.filter((n) => n.id !== id) }));
      if (userIdRef.current) run(sendNoteDelete({ data: { id } }));
    },
    [run, sendNoteDelete],
  );

  const markDone = useCallback(
    (kind: ItemKind, itemId: string, firstTry: boolean) => {
      const key = itemKey(kind, itemId);
      if (stateRef.current.progress[key]) return;
      setState((s) => ({ ...s, progress: { ...s.progress, [key]: { firstTry } } }));
      if (userIdRef.current) run(sendProgress({ data: { kind, itemId, firstTry } }));
    },
    [run, sendProgress],
  );

  const setGrade = useCallback(
    (grade: Grade | undefined) => {
      if (stateRef.current.grade === grade) return;
      setState((s) => ({ ...s, grade }));
      if (userIdRef.current) run(sendGrade({ data: { grade: grade ?? null } }));
    },
    [run, sendGrade],
  );

  const clearRestoreGrade = useCallback(() => setRestoreGrade(undefined), []);

  const signedIn = !!userId;
  const loading = signedIn && query.isPending;
  const loadError = signedIn && query.isError;

  const value = useMemo<Store>(
    () => ({
      ...state,
      signedIn,
      loading,
      loadError,
      isFavorite: (kind, itemId) => state.favorites.includes(itemKey(kind, itemId)),
      toggleFavorite,
      addNote,
      deleteNote,
      isDone: (kind, itemId) => state.progress[itemKey(kind, itemId)] !== undefined,
      markDone,
      setGrade,
      restoreGrade,
      clearRestoreGrade,
    }),
    [state, signedIn, loading, loadError, toggleFavorite, addNote, deleteNote, markDone, setGrade, restoreGrade, clearRestoreGrade],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useFenlabStore(): Store {
  const store = useContext(StoreContext);
  if (!store) throw new Error("useFenlabStore, FenlabStoreProvider içinde kullanılmalı");
  return store;
}

/**
 * Hesapta kayıtlı sınıf seçimi yüklendiğinde, adreste sınıf yoksa sayfaya bir kez uygular.
 */
export function useGradeRestore(sinif: Grade | undefined, apply: (grade: Grade) => void) {
  const { restoreGrade, clearRestoreGrade } = useFenlabStore();
  const applyRef = useRef(apply);
  applyRef.current = apply;
  useEffect(() => {
    if (!restoreGrade) return;
    clearRestoreGrade();
    if (!sinif) applyRef.current(restoreGrade);
  }, [restoreGrade, sinif, clearRestoreGrade]);
}
