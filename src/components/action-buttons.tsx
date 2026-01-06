"use client";

import { Heart, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { cn } from "@/lib/utils";

import { Media } from "@/types/tmdb";

interface ActionButtonsProps {
  item: Media;
  type: "movie" | "tv";
}

export function ActionButtons({ item, type }: ActionButtonsProps) {
  const [favorites, setFavorites] = useLocalStorage<Media[]>("favorites", []);
  const [watchlist, setWatchlist] = useLocalStorage<Media[]>("watchlist", []);

  const isFavorite = favorites.some((fav) => fav.id === item.id);
  const inWatchlist = watchlist.some((watch) => watch.id === item.id);

  const toggleFavorite = () => {
    if (isFavorite) {
      setFavorites(favorites.filter((fav) => fav.id !== item.id));
    } else {
      setFavorites([...favorites, { ...item, media_type: type } as Media]);
    }
  };

  const toggleWatchlist = () => {
    if (inWatchlist) {
      setWatchlist(watchlist.filter((watch) => watch.id !== item.id));
    } else {
      setWatchlist([...watchlist, { ...item, media_type: type } as Media]);
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <Button
        size="lg"
        className={cn(
          "w-full gap-2",
          isFavorite && "bg-destructive hover:bg-destructive/90"
        )}
        onClick={toggleFavorite}
      >
        <Heart className={cn("h-5 w-5", isFavorite && "fill-current")} />
        {isFavorite ? "Remove from Favorites" : "Add to Favorites"}
      </Button>
      <Button
        size="lg"
        variant="secondary"
        className={cn(
          "w-full gap-2",
          inWatchlist && "bg-primary text-primary-foreground"
        )}
        onClick={toggleWatchlist}
      >
        <Bookmark className={cn("h-5 w-5", inWatchlist && "fill-current")} />
        {inWatchlist ? "In Watchlist" : "Add to Watchlist"}
      </Button>
    </div>
  );
}
