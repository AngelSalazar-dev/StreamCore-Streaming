"use client";

import { use } from "react";
import { useQueryState } from "nuqs";
import Player from "@/components/sections/Anime/Player/Player";
import { parseAsInteger } from "nuqs";

interface AnimePlayerPageProps {
  params: Promise<{ animeId: string }>;
  searchParams: Promise<{ season?: string; episode?: string }>;
}

export default function AnimePlayerPage({ params, searchParams }: AnimePlayerPageProps) {
  const { animeId } = use(params);
  const { season, episode } = use(searchParams);

  const seasonNum = season ? parseInt(season, 10) : undefined;
  const episodeNum = episode ? parseInt(episode, 10) : undefined;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 to-gray-900 p-6">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-6 text-3xl font-bold text-white">
          Anime Player - {animeId}
        </h1>

        <Player animeId={animeId} season={seasonNum} episode={episodeNum} />
      </div>
    </div>
  );
}
