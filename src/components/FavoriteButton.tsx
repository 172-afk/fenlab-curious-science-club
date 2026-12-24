import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ItemKind } from "@/data/types";
import { useFenlabStore } from "@/hooks/use-fenlab-store";
import { cn } from "@/lib/utils";

export function FavoriteButton({
  kind,
  itemId,
  title,
  variant = "icon",
}: {
  kind: ItemKind;
  itemId: string;
  title: string;
  variant?: "icon" | "full";
}) {
  const { isFavorite, toggleFavorite } = useFenlabStore();
  const active = isFavorite(kind, itemId);
  const heart = <Heart className={cn(active && "fill-current")} />;

  if (variant === "full") {
    return (
      <Button
        size="xl"
        variant={active ? "warning" : "outline"}
        aria-pressed={active}
        onClick={() => toggleFavorite(kind, itemId)}
        className="w-full sm:w-auto"
      >
        {heart}
        {active ? "Favorilerimde" : "Favorilere Ekle"}
      </Button>
    );
  }
  return (
    <Button
      size="icon-xl"
      variant="ghost"
      aria-pressed={active}
      aria-label={active ? `${title}: favorilerden çıkar` : `${title}: favorilere ekle`}
      onClick={() => toggleFavorite(kind, itemId)}
      className={cn("shrink-0 rounded-full", active ? "bg-warning-soft text-warning-strong" : "text-muted-foreground")}
    >
      {heart}
    </Button>
  );
}
