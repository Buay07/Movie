"use client";

import { useQuery } from "@tanstack/react-query";
import { tmdb } from "@/services/tmdb";
import { MovieCard } from "@/components/movie-card";
import { Movie } from "@/types/tmdb";
import { Loader2 } from "lucide-react";

export default function TopRatedPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["movies", "top-rated"],
    queryFn: () => tmdb.getTopRated("movie"),
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  const movies = (data?.results || []) as Movie[];

  return (
    <div className="space-y-8 pb-20">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Top Rated Movies</h1>
        <p className="text-muted-foreground">
          Highest rated movies of all time.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
        {movies.map((item) => (
          <MovieCard key={item.id} item={item} type="movie" />
        ))}
      </div>
    </div>
  );
}
