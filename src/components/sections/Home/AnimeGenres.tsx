"use client";

import Link from "next/link";

interface AnimeGenre {
  name: string;
  slug: string;
  color: string;
  count: number;
}

const animeGenres: AnimeGenre[] = [
  { name: "Anime", slug: "anime", color: "from-purple-600 to-pink-600", count: 42 },
  { name: "Action", slug: "action", color: "from-red-500 to-orange-500", count: 156 },
  { name: "Adventure", slug: "adventure", color: "from-blue-500 to-cyan-500", count: 203 },
  { name: "Comedy", slug: "comedy", color: "from-yellow-500 to-orange-500", count: 178 },
  { name: "Drama", slug: "drama", color: "from-purple-500 to-pink-500", count: 145 },
  { name: "Fantasy", slug: "fantasy", color: "from-green-500 to-emerald-500", count: 234 },
  { name: "Horror", slug: "horror", color: "from-red-700 to-red-900", count: 89 },
  { name: "Mecha", slug: "mecha", color: "from-cyan-500 to-blue-700", count: 67 },
  { name: "Romance", slug: "romance", color: "from-pink-400 to-rose-500", count: 189 },
  { name: "Sci-Fi", slug: "scifi", color: "from-violet-500 to-purple-600", count: 134 },
  { name: "Slice of Life", slug: "slice-of-life", color: "from-teal-400 to-emerald-500", count: 112 },
  { name: "Sports", slug: "sports", color: "from-orange-400 to-red-500", count: 98 },
  { name: "Supernatural", slug: "supernatural", color: "from-indigo-500 to-purple-600", count: 167 },
  { name: "Thriller", slug: "thriller", color: "from-amber-600 to-orange-700", count: 76 },
  { name: "Mystery", slug: "mystery", color: "from-slate-500 to-gray-600", count: 123 },
  { name: "Shonen", slug: "shonen", color: "from-orange-500 to-red-600", count: 201 },
  { name: "Shojo", slug: "shojo", color: "from-pink-400 to-rose-400", count: 143 },
  { name: "Seinen", slug: "seinen", color: "from-indigo-400 to-blue-500", count: 98 },
  { name: "Josei", slug: "josei", color: "from-teal-600 to-emerald-600", count: 67 },
  { name: "Isekai", slug: "isekai", color: "from-lime-400 to-green-500", count: 187 },
  { name: "Historical", slug: "historical", color: "from-amber-600 to-yellow-700", count: 112 },
];

interface AnimeGenresProps {
  genreSlug?: string;
}

export default function AnimeGenres({ genreSlug }: AnimeGenresProps) {
  const activeGenre = animeGenres.find((g) => g.slug === genreSlug);

  return (
    <section className="scroll-mt-24">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Anime Genres</h2>
        <Link
          href="/anime"
          className="text-sm text-primary hover:underline"
        >
          Browse all anime &rarr;
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {animeGenres.map((genre) => {
          const isActive = genreSlug === genre.slug;

          return (
            <Link
              key={genre.slug}
              href={`/anime/${genre.slug}`}
              className={`group relative overflow-hidden rounded-xl bg-gray-800 p-4 transition-all hover:-translate-y-1 hover:shadow-lg ${
                isActive ? "ring-2 ring-primary" : ""
              }`}
            >
              <div
                className={`mb-3 h-24 rounded-lg bg-gradient-to-br ${genre.color}`}
              />
              <h3
                className={`text-lg font-semibold text-white ${
                  isActive ? "text-primary" : "text-gray-200"
                } group-hover:text-white`}
              >
                {genre.name}
              </h3>
              <p className="text-sm text-gray-400">{genre.count} titles</p>

              {/* Decorative icon */}
              <div className="absolute -right-3 -top-3 rounded-full bg-gray-900/90 p-2 text-xs font-bold text-gray-400 group-hover:text-primary group-hover:bg-primary group-hover:text-white transition-all">
                {genre.name[0]}
              </div>
            </Link>
          );
        })}
      </div>

      {/* Trending in selected genre */}
      {activeGenre && (
        <>
          <div className="mt-8 border-t border-gray-800 pt-6">
            <h3 className="mb-4 text-xl font-semibold text-white">
              Trending in {activeGenre.name}
            </h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Link
                  key={i}
                  href={`/anime/${activeGenre.slug}-anime-${i}`}
                  className="group block overflow-hidden rounded-xl bg-gray-800 transition-all hover:shadow-lg"
                >
                  <div
                    className={`h-40 bg-gradient-to-br ${activeGenre.color} transition-all group-hover:scale-105`}
                  />
                  <div className="p-3">
                    <h4 className="font-medium text-white group-hover:text-primary">
                      {activeGenre.name} Anime {i}
                    </h4>
                    <p className="text-xs text-gray-400">9.2 • 24 eps</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </>
      )}
    </section>
  );
}