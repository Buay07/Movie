"use client";

import React from "react";
import Image from "next/image";
import { Star, Clock, Calendar, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { MovieDetail, TVDetail, Cast, Video } from "@/types/tmdb";
import { ActionButtons } from "@/components/action-buttons";
import { useQuery } from "@tanstack/react-query";
import { tmdb } from "@/services/tmdb";

export default function DetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ type: string }>;
}) {
  const { id } = React.use(params);
  const { type: rawType } = React.use(searchParams);
  const type = (rawType as "movie" | "tv") || "movie";

  const { data: detail, isLoading: isLoadingDetail } = useQuery({
    queryKey: [type, "detail", id],
    queryFn: () => tmdb.getDetail(type, id),
    enabled: !!id,
  });

  const { data: credits, isLoading: isLoadingCredits } = useQuery({
    queryKey: [type, "credits", id],
    queryFn: () => tmdb.getCredits(type, id),
    enabled: !!id,
  });

  const { data: videos, isLoading: isLoadingVideos } = useQuery({
    queryKey: [type, "videos", id],
    queryFn: () => tmdb.getVideos(type, id),
    enabled: !!id,
  });

  if (isLoadingDetail || isLoadingCredits || isLoadingVideos) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  if (!detail) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
        <h1 className="text-2xl font-bold italic">
          Content not found or API error.
        </h1>
        <p className="text-muted-foreground">
          Please try again later or check the ID ({id}).
        </p>
      </div>
    );
  }

  const title =
    (detail as MovieDetail)?.title ||
    (detail as TVDetail)?.name ||
    "Unknown Title";
  const date =
    (detail as MovieDetail)?.release_date ||
    (detail as TVDetail)?.first_air_date ||
    "";
  const trailer = videos?.results?.find(
    (v: Video) => v.type === "Trailer" && v.site === "YouTube"
  );

  return (
    <div className="space-y-12 pb-20 fade-in">
      {/* Hero Section */}
      <div className="relative h-[50vh] md:h-[70vh] w-full overflow-hidden rounded-3xl">
        {detail?.backdrop_path && (
          <Image
            src={`https://image.tmdb.org/t/p/original${detail.backdrop_path}`}
            alt={title}
            fill
            className="object-cover"
            priority
          />
        )}
        <div className="absolute inset-0 bg-linear-to-t from-background via-background/20 to-transparent" />
        <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full">
          <div className="flex flex-col md:flex-row gap-8 items-end">
            <div className="relative w-48 aspect-2/3 shrink-0 hidden md:block rounded-xl overflow-hidden shadow-2xl">
              {detail?.poster_path && (
                <Image
                  src={`https://image.tmdb.org/t/p/w500${detail.poster_path}`}
                  alt={title}
                  fill
                  className="object-cover"
                />
              )}
            </div>
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold">{title}</h1>
              <div className="flex flex-wrap items-center gap-4 text-sm md:text-base">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold">
                    {detail?.vote_average?.toFixed(1) || "0.0"}
                  </span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span>
                    {(detail as MovieDetail)?.runtime ||
                      (detail as TVDetail)?.number_of_episodes ||
                      "N/A"}{" "}
                    min
                  </span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  <span>{date ? new Date(date).getFullYear() : "N/A"}</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {detail?.genres?.map((genre) => (
                  <Badge key={genre.id} variant="secondary">
                    {genre.name}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          <section className="space-y-4">
            <h2 className="text-2xl font-bold">Overview</h2>
            <p className="text-muted-foreground leading-relaxed text-lg">
              {detail?.overview || "No overview available."}
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="text-2xl font-bold">Top Cast</h2>
            <div className="flex gap-4 overflow-x-auto pb-4 pretty-scrollbar">
              {credits?.cast?.slice(0, 10).map((person: Cast) => (
                <div key={person.id} className="w-32 shrink-0 space-y-2">
                  <div className="relative aspect-square rounded-full overflow-hidden bg-muted">
                    {person?.profile_path && (
                      <Image
                        src={`https://image.tmdb.org/t/p/w185${person.profile_path}`}
                        alt={person.name}
                        fill
                        className="object-cover"
                      />
                    )}
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-medium line-clamp-1">
                      {person?.name}
                    </p>
                    <p className="text-xs text-muted-foreground line-clamp-1">
                      {person?.character}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-8">
          {trailer && (
            <section className="space-y-4">
              <h2 className="text-2xl font-bold">Trailer</h2>
              <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black ring-1 ring-white/10">
                <iframe
                  width="100%"
                  height="100%"
                  src={`https://www.youtube.com/embed/${trailer?.key}`}
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </section>
          )}

          <ActionButtons item={detail} type={type} />
        </div>
      </div>
    </div>
  );
}
