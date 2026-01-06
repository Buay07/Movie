"use client";

import { useQuery } from "@tanstack/react-query";
import { tmdb } from "@/services/tmdb";
import { HeroSection } from "@/components/hero-section";
import { MovieCard } from "@/components/movie-card";
import { TVShow } from "@/types/tmdb";

export default function TVPage() {
  const { data: trending } = useQuery({
    queryKey: ["tv", "trending"],
    queryFn: () => tmdb.getTrending("tv"),
  });

  const { data: popular } = useQuery({
    queryKey: ["tv", "popular"],
    queryFn: () => tmdb.getPopular("tv"),
  });

  const { data: topRated } = useQuery({
    queryKey: ["tv", "top-rated"],
    queryFn: () => tmdb.getTopRated("tv"),
  });

  const featured = trending?.results?.[0] as TVShow | undefined;
  const popularTV = (popular?.results || []) as TVShow[];
  const topRatedTV = (topRated?.results || []) as TVShow[];

  return (
    <div className="space-y-12 pb-20">
      {featured && <HeroSection item={featured} type="tv" />}

      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold tracking-tight">
            Popular TV Shows
          </h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {popularTV.map((item) => (
            <MovieCard key={item.id} item={item} type="tv" />
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold tracking-tight">Top Rated</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {topRatedTV.map((item) => (
            <MovieCard key={item.id} item={item} type="tv" />
          ))}
        </div>
      </section>
    </div>
  );
}
