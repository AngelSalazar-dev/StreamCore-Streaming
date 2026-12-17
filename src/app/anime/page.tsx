"use client";

import { useState } from "react";
import Link from "next/link";
import { Input, Button } from "@heroui/react";
import { TbSearch } from "react-icons/tb";
import { siteConfig } from "@/config/site";

export default function AnimePage() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 to-gray-900 p-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <h1 className="mb-2 text-4xl font-bold text-white">Anime Streaming</h1>
          <p className="text-gray-400">
            Stream your favorite anime from multiple sources
          </p>
        </div>

        {/* Search Section */}
        <div className="mb-8 rounded-xl bg-gray-800 p-6">
          <h2 className="mb-4 text-xl font-semibold text-white">Search Anime</h2>
          <div className="flex gap-4">
            <Input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Enter anime ID or name (e.g., attack-on-titan)"
              className="max-w-md"
              startContent={<TbSearch className="text-gray-400" />}
            />
            <Button
              as={Link}
              href={`/anime/${searchTerm || "demo-anime"}`}
              className="bg-primary hover:bg-primary/90"
            >
              Open Player
            </Button>
          </div>
          <p className="mt-3 text-sm text-gray-500">
            Tip: Use anime slug names like "attack-on-titan", "one-piece", "naruto"
          </p>
        </div>

        {/* Anime Genres Section */}
        <div className="mb-8">
          <h2 className="mb-4 text-2xl font-bold text-white">Anime Genres</h2>
          <p className="mb-4 text-gray-400">
            Browse anime by genre to discover your next favorite series
          </p>
          
          <div className="flex flex-wrap gap-3">
            {[
              { name: "Action", slug: "action", color: "from-red-500 to-orange-500" },
              { name: "Adventure", slug: "adventure", color: "from-blue-500 to-cyan-500" },
              { name: "Comedy", slug: "comedy", color: "from-yellow-500 to-orange-500" },
              { name: "Drama", slug: "drama", color: "from-purple-500 to-pink-500" },
              { name: "Fantasy", slug: "fantasy", color: "from-green-500 to-emerald-500" },
              { name: "Horror", slug: "horror", color: "from-red-700 to-red-900" },
              { name: "Mecha", slug: "mecha", color: "from-cyan-500 to-blue-700" },
              { name: "Romance", slug: "romance", color: "from-pink-400 to-rose-500" },
              { name: "Sci-Fi", slug: "scifi", color: "from-violet-500 to-purple-600" },
              { name: "Slice of Life", slug: "slice-of-life", color: "from-teal-400 to-emerald-500" },
              { name: "Sports", slug: "sports", color: "from-orange-400 to-red-500" },
              { name: "Supernatural", slug: "supernatural", color: "from-indigo-500 to-purple-600" },
              { name: "Thriller", slug: "thriller", color: "from-amber-600 to-orange-700" },
              { name: "Mystery", slug: "mystery", color: "from-slate-500 to-gray-600" },
              { name: "Shonen", slug: "shonen", color: "from-orange-500 to-red-600" },
              { name: "Shojo", slug: "shojo", color: "from-pink-400 to-rose-400" },
              { name: "Seinen", slug: "seinen", color: "from-indigo-400 to-blue-500" },
              { name: "Josei", slug: "josei", color: "from-teal-600 to-emerald-600" },
              { name: "Isekai", slug: "isekai", color: "from-lime-400 to-green-500" },
              { name: "Historical", slug: "historical", color: "from-amber-600 to-yellow-700" },
            ].map((genre) => (
              <Link
                key={genre.slug}
                href={`/anime/${genre.slug}`}
                className="group rounded-lg bg-gray-800 px-4 py-3 text-center transition-all hover:bg-gray-750 hover:scale-105"
              >
                <div className={`mb-1 h-2 w-2 rounded-full bg-gradient-to-r ${genre.color}`} />
                <span className="text-sm font-medium text-gray-300 group-hover:text-white">
                  {genre.name}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="mb-8">
          <h2 className="mb-4 text-2xl font-bold text-white">Popular Anime</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { name: "Attack on Titan", id: "attack-on-titan", color: "from-red-500 to-orange-500" },
              { name: "One Piece", id: "one-piece", color: "from-blue-500 to-cyan-500" },
              { name: "Naruto", id: "naruto", color: "from-orange-500 to-yellow-500" },
              { name: "Dragon Ball", id: "dragon-ball", color: "from-purple-500 to-pink-500" },
              { name: "Death Note", id: "death-note", color: "from-gray-600 to-gray-800" },
              { name: "Demon Slayer", id: "demon-slayer", color: "from-green-500 to-emerald-500" },
            ].map((anime) => (
              <Link
                key={anime.id}
                href={`/anime/${anime.id}`}
                className="group rounded-xl bg-gray-800 p-4 transition-all hover:bg-gray-750"
              >
                <div className={`mb-3 h-24 rounded-lg bg-gradient-to-br ${anime.color}`} />
                <h3 className="text-lg font-semibold text-white group-hover:text-primary">
                  {anime.name}
                </h3>
                <p className="text-sm text-gray-400">Click to stream</p>
              </Link>
            ))}
          </div>
        </div>

        {/* Info Section */}
        <div className="rounded-xl bg-gray-800 p-6">
          <h2 className="mb-3 text-xl font-semibold text-white">How to Use</h2>
          <ol className="list-decimal space-y-2 pl-6 text-gray-300">
            <li>Enter an anime ID or name in the search box</li>
            <li>Click "Open Player" to load the anime player</li>
            <li>Browse by genre to discover new anime</li>
            <li>Select your preferred streaming provider from the dropdown</li>
            <li>Watch with optional season and episode filters</li>
          </ol>
        </div>
      </div>
    </div>
  );
}
