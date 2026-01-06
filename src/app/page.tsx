"use client";

import { useQuery } from "@tanstack/react-query";
import { tmdb } from "@/services/tmdb";
import { HeroSection } from "@/components/hero-section";
import { MovieCard } from "@/components/movie-card";
import { Movie } from "@/types/tmdb";

export default function HomePage() {
  const { data: trending } = useQuery({
    queryKey: ["movies", "trending"],
    queryFn: () => tmdb.getTrending("movie"),
  });

  const { data: popular } = useQuery({
    queryKey: ["movies", "popular"],
    queryFn: () => tmdb.getPopular("movie"),
  });

  const { data: topRated } = useQuery({
    queryKey: ["movies", "top-rated"],
    queryFn: () => tmdb.getTopRated("movie"),
  });

  const featured = trending?.results?.[0] as Movie | undefined;
  const popularMovies = (popular?.results || []) as Movie[];
  const topRatedMovies = (topRated?.results || []) as Movie[];

  return (
    <div className="space-y-12 pb-20">
      {featured && <HeroSection item={featured} type="movie" />}

      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold tracking-tight">Popular Movies</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {popularMovies.map((item) => (
            <MovieCard key={item.id} item={item} type="movie" />
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold tracking-tight">Top Rated</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {topRatedMovies.map((item) => (
            <MovieCard key={item.id} item={item} type="movie" />
          ))}
        </div>
      </section>
    </div>
  );
}
