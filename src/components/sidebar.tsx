"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Film, Tv, TrendingUp, Star, Heart, Bookmark } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const menuItems = [
  { name: "Movies", href: "/", icon: Film },
  { name: "TV Shows", href: "/tv", icon: Tv },
  { name: "Popular", href: "/popular", icon: TrendingUp },
  { name: "Top Rated", href: "/rated", icon: Star },
  { name: "Favorites", href: "/favorites", icon: Heart },
  { name: "Watchlist", href: "/watchlist", icon: Bookmark },
];

export function Sidebar({ className }: { className?: string }) {
  const pathname = usePathname();

  return (
    <div className={cn("pb-12 h-full border-r bg-background", className)}>
      <div className="space-y-4 py-4">
        <div className="px-3 py-2">
          <Link href="/" className="flex items-center gap-2 px-4 mb-6">
            <Film className="h-6 w-6 text-primary" />
            <h2 className="text-xl font-bold tracking-tight">MOVIE</h2>
          </Link>
          <div className="space-y-1">
            {menuItems.map((item) => (
              <Button
                key={item.href}
                variant={pathname === item.href ? "secondary" : "ghost"}
                className={cn(
                  "w-full justify-start gap-2",
                  pathname === item.href && "bg-secondary"
                )}
                asChild
              >
                <Link href={item.href}>
                  <item.icon className="h-4 w-4" />
                  {item.name}
                </Link>
              </Button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
