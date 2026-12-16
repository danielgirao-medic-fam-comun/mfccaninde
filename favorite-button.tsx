
import { Star } from "lucide-react";
import { toast } from "sonner";

import { useFavorites } from "@/hooks/use-favorites";
import { cn } from "@/lib/utils";

export function FavoriteButton({
  slug,
  name,
  className,
}: {
  slug: string;
  name: string;
  className?: string;
}) {
  const { favorites, toggle } = useFavorites();
  const active = favorites.includes(slug);
  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={active ? `Remover ${name} dos favoritos` : `Adicionar ${name} aos favoritos`}
      onClick={() => {
        const added = toggle(slug);
        toast.success(added ? "Adicionada aos favoritos" : "Removida dos favoritos");
      }}
      className={cn(
        "inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-brand",
        active && "text-brand",
        className,
      )}
    >
      <Star className={cn("size-5", active && "fill-gold")} strokeWidth={1.75} />
    </button>
  );
}
