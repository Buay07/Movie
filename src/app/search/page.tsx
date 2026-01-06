"use client";

import React from "react";
import { useQuery } from "@tanstack/react-query";
import { tmdb } from "@/services/tmdb";
import { MovieCard } from "@/components/movie-card";
import { Media } from "@/types/tmdb";
import { Loader2 } from "lucide-react";

export default function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q: string }>;
}) {
  const { q: query } = React.use(searchParams);

  const { data, isLoading } = useQuery({
    queryKey: ["search", query],
    queryFn: () => tmdb.search(query || ""),
    enabled: !!query,
  });

  if (!query) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
        <h1 className="text-2xl font-bold italic">
          Please enter a search query.
        </h1>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  const results = (data?.results || []).filter(
    (item: Media) => item.media_type === "movie" || item.media_type === "tv"
  ) as Media[];

  return (
    <div className="space-y-8 pb-20 fade-in">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">
          Search results for &quot;{query}&quot;
        </h1>
        <p className="text-muted-foreground">Found {results.length} results</p>
      </div>

      {results.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {results.map((item) => (
            <MovieCard
              key={item.id}
              item={item}
              type={item.media_type as "movie" | "tv"}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 bg-muted/50 rounded-3xl">
          <p className="text-xl font-medium text-muted-foreground">
            No results found for &quot;{query}&quot;
          </p>
        </div>
      )}
    </div>
  );
}
