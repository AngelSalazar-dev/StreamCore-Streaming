"use client";

import { useEffect, useState } from "react";
import { PlayersProps } from "@/types";
import { getAnimePlayers } from "@/utils/anime";

interface PlayerProps {
  animeId: string | number;
  season?: number;
  episode?: number;
}

export default function Player({ animeId, season, episode }: PlayerProps) {
  const [players, setPlayers] = useState<PlayersProps[]>([]);
  const [currentPlayer, setCurrentPlayer] = useState<PlayersProps | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const playersList = getAnimePlayers(animeId, season, episode);
    setPlayers(playersList);

    // Auto-select the recommended player
    const recommended = playersList.find((p) => p.recommended) || playersList[0];
    setCurrentPlayer(recommended);
    setLoading(false);
  }, [animeId, season, episode]);

  if (loading) {
    return (
      <div className="flex h-[600px] items-center justify-center rounded-xl bg-gray-900">
        <div className="text-center">
          <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          <p className="text-gray-400">Loading players...</p>
        </div>
      </div>
    );
  }

  if (players.length === 0) {
    return (
      <div className="flex h-[600px] items-center justify-center rounded-xl bg-gray-900">
        <p className="text-gray-400">No players available</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Player Select */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-gray-300">Select Player:</label>
        <select
          className="rounded-lg border border-gray-700 bg-gray-800 px-4 py-2 text-white focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          value={currentPlayer?.title || ""}
          onChange={(e) => {
            const selected = players.find((p) => p.title === e.target.value);
            if (selected) setCurrentPlayer(selected);
          }}
        >
          {players.map((player) => (
            <option key={player.title} value={player.title}>
              {player.title}
              {player.recommended && " (Recommended)"}
              {player.fast && " (Fast)"}
            </option>
          ))}
        </select>

        {/* Player Info */}
        {currentPlayer && (
          <div className="rounded-lg bg-gray-800 p-3 text-sm">
            <div className="flex items-center gap-2">
              <span className="font-medium text-primary">{currentPlayer.title}</span>
              {currentPlayer.recommended && (
                <span className="rounded bg-green-900 px-2 py-0.5 text-xs text-green-300">
                  Recommended
                </span>
              )}
              {currentPlayer.fast && (
                <span className="rounded bg-blue-900 px-2 py-0.5 text-xs text-blue-300">
                  Fast
                </span>
              )}
            </div>
            <div className="mt-2 flex gap-2 text-xs text-gray-400">
              {currentPlayer.ads && <span>⚠️ Contains Ads</span>}
              {currentPlayer.resumable && <span>✓ Resumable</span>}
            </div>
          </div>
        )}
      </div>

      {/* Embed Frame */}
      {currentPlayer && (
        <div className="overflow-hidden rounded-xl bg-gray-900 shadow-lg">
          <iframe
            src={currentPlayer.source}
            className="aspect-video w-full"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            title={`Anime Player - ${currentPlayer.title}`}
          />
        </div>
      )}
    </div>
  );
}
