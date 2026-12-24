import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from "react";
import type { ItemKind } from "@/data/types";

export interface Note {
  id: number;
  kind: ItemKind;
  itemId: string;
  text: string;
  date: string;
}

interface Store {
  favorites: string[];
  notes: Note[];
  isFavorite: (kind: ItemKind, itemId: string) => boolean;
  toggleFavorite: (kind: ItemKind, itemId: string) => void;
  addNote: (kind: ItemKind, itemId: string, text: string) => void;
  deleteNote: (id: number) => void;
}

const favKey = (kind: ItemKind, itemId: string) => `${kind}:${itemId}`;

// Örnek veriler: şimdilik yalnızca sayfa açıkken bellekte tutulur.
const SAMPLE_FAVORITES = [favKey("deney", "yuzen-yumurta"), favKey("karikatur", "ayin-evreleri"), favKey("deney", "golge-oyunu")];
const SAMPLE_NOTES: Note[] = [
  {
    id: 1,
    kind: "deney",
    itemId: "yuzen-yumurta",
    text: "Yumurtam 4 tatlı kaşığı tuzdan sonra yüzdü. Bayat yumurtayla tekrar deneyeceğim.",
    date: "12.12.2026",
  },
  {
    id: 2,
    kind: "karikatur",
    itemId: "isi-ve-sicaklik",
    text: "Isı aktarılan enerji, sıcaklık termometreyle ölçülen değer. Sınavda karıştırma!",
    date: "18.12.2026",
  },
  {
    id: 3,
    kind: "deney",
    itemId: "egik-duzlem",
    text: "3 kitapla araba 1,2 saniyede indi, 5 kitapla 0,8 saniyede.",
    date: "21.12.2026",
  },
];

const StoreContext = createContext<Store | null>(null);

export function FenlabStoreProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>(SAMPLE_FAVORITES);
  const [notes, setNotes] = useState<Note[]>(SAMPLE_NOTES);
  const nextId = useRef(SAMPLE_NOTES.length + 1);

  const toggleFavorite = useCallback((kind: ItemKind, itemId: string) => {
    const key = favKey(kind, itemId);
    setFavorites((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]));
  }, []);

  const addNote = useCallback((kind: ItemKind, itemId: string, text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const id = nextId.current++;
    const date = new Date().toLocaleDateString("tr-TR");
    setNotes((prev) => [{ id, kind, itemId, text: trimmed, date }, ...prev]);
  }, []);

  const deleteNote = useCallback((id: number) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const value = useMemo<Store>(
    () => ({
      favorites,
      notes,
      isFavorite: (kind, itemId) => favorites.includes(favKey(kind, itemId)),
      toggleFavorite,
      addNote,
      deleteNote,
    }),
    [favorites, notes, toggleFavorite, addNote, deleteNote],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useFenlabStore(): Store {
  const store = useContext(StoreContext);
  if (!store) throw new Error("useFenlabStore, FenlabStoreProvider içinde kullanılmalı");
  return store;
}
