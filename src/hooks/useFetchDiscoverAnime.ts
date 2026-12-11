"use client";

import { tmdb } from "@/api/tmdb-client";
import { DiscoverAnimeFetchQueryType } from "@/types/movie";
import { TvShowDiscoverResult } from "tmdb-ts/dist/types/discover";

interface FetchDiscoverAnime {
  page?: number;
  type?: DiscoverAnimeFetchQueryType;
  genres?: string;
}

// TMDB has no anime endpoint: anime = discover/tv, Animation (16) + original_language=ja
const withAnimeGenres = (genres?: string) => (genres ? `16,${genres}` : "16");

const useFetchDiscoverAnime = ({
  page = 1,
  type = "discover",
  genres,
}: FetchDiscoverAnime): Promise<TvShowDiscoverResult> => {
  const discover = () =>
    tmdb.discover.tvShow({
      page,
      with_genres: withAnimeGenres(genres),
      with_original_language: "ja",
      sort_by: "popularity.desc",
    });
  const topRated = () =>
    tmdb.discover.tvShow({
      page,
      with_genres: withAnimeGenres(genres),
      with_original_language: "ja",
      sort_by: "vote_average.desc",
      "vote_count.gte": 100,
    });

  const queryData = {
    discover,
    topRated,
  }[type];

  return queryData();
};

export default useFetchDiscoverAnime;
