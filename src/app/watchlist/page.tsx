"use client";

import { useLocalStorage } from "@/hooks/use-local-storage";
import { MovieCard } from "@/components/movie-card";
import { Bookmark } from "lucide-react";
import { Media } from "@/types/tmdb";

export default function WatchlistPage() {
  const [watchlist] = useLocalStorage<Media[]>("watchlist", []);

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3">
        <Bookmark className="h-8 w-8 text-primary fill-current" />
        <h1 className="text-3xl font-bold">My Watchlist</h1>
      </div>

      {watchlist.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {watchlist.map((item) => (
            <MovieCard
              key={item.id}
              item={item}
              type={item.media_type || "movie"}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <p className="text-xl text-muted-foreground">
            Your watchlist is empty.
          </p>
        </div>
      )}
    </div>
  );
}
