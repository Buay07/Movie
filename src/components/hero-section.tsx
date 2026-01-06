"use client";

import Image from "next/image";
import { Star, Play, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Movie, TVShow } from "@/types/tmdb";
import Link from "next/link";

interface HeroSectionProps {
  item: Movie | TVShow;
  type: "movie" | "tv";
}

export function HeroSection({ item, type }: HeroSectionProps) {
  const title = (item as Movie).title || (item as TVShow).name;

  return (
    <div className="relative h-[60vh] w-full overflow-hidden rounded-3xl mb-8">
      {item.backdrop_path && (
        <Image
          src={`https://image.tmdb.org/t/p/original${item.backdrop_path}`}
          alt={title}
          fill
          className="object-cover"
          priority
        />
      )}
      <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/40 to-transparent">
        <div className="container h-full flex flex-col justify-end pb-12 px-8">
          <div className="max-w-2xl space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
              {title}
            </h1>
            <div className="flex items-center gap-4 text-white/90">
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="font-semibold">
                  {item?.vote_average?.toFixed(1) || "0.0"}
                </span>
              </div>
              <span>•</span>
              <span>{type === "movie" ? "Movie" : "TV Series"}</span>
            </div>
            <p className="text-white/80 line-clamp-3 text-lg max-w-xl">
              {item.overview}
            </p>
            <div className="flex items-center gap-4 pt-4">
              <Button size="lg" className="gap-2" asChild>
                <Link href={`/detail/${item.id}?type=${type}`}>
                  <Play className="h-5 w-5 fill-current" />
                  Watch Now
                </Link>
              </Button>
              <Button size="lg" variant="secondary" className="gap-2" asChild>
                <Link href={`/detail/${item.id}?type=${type}`}>
                  <Info className="h-5 w-5" />
                  More Info
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
