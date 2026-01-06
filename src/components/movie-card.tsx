"use client";

import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Movie, TVShow } from "@/types/tmdb";

interface MovieCardProps {
  item: Movie | TVShow;
  type: "movie" | "tv";
}

export function MovieCard({ item, type }: MovieCardProps) {
  const title = (item as Movie).title || (item as TVShow).name;
  const date = (item as Movie).release_date || (item as TVShow).first_air_date;
  const year = date ? new Date(date).getFullYear() : "N/A";

  return (
    <motion.div whileHover={{ y: -5 }} transition={{ duration: 0.2 }}>
      <Link href={`/detail/${item.id}?type=${type}`}>
        <Card className="overflow-hidden border-none bg-transparent group">
          <CardContent className="p-0 relative aspect-2/3">
            {item.poster_path ? (
              <Image
                src={`https://image.tmdb.org/t/p/w500${item.poster_path}`}
                alt={title}
                fill
                className="object-cover rounded-xl transition-transform duration-300"
                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
              />
            ) : (
              <div className="w-full h-full bg-muted flex items-center justify-center rounded-xl">
                <span className="text-muted-foreground">No Image</span>
              </div>
            )}
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl flex flex-col justify-end p-4">
              <p className="text-white font-semibold line-clamp-2">{title}</p>
              <div className="flex items-center gap-2 mt-1">
                <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                <span className="text-xs text-white/90">
                  {item?.vote_average?.toFixed(1) || "0.0"}
                </span>
              </div>
            </div>
            <Badge className="absolute top-2 right-2 bg-black/50 backdrop-blur-md border-none text-white">
              {year}
            </Badge>
          </CardContent>
          <div className="mt-2 text-sm">
            <p className="font-medium truncate group-hover:text-primary transition-colors">
              {title}
            </p>
            <p className="text-muted-foreground text-xs">
              {type === "movie" ? "Movie" : "TV Series"}
            </p>
          </div>
        </Card>
      </Link>
    </motion.div>
  );
}
