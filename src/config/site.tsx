import { tmdb } from "@/api/tmdb-client";
import { SiteConfigType } from "@/types";
import { BiSearchAlt2, BiSolidSearchAlt2 } from "react-icons/bi";
import { GoHomeFill, GoHome } from "react-icons/go";
import { HiComputerDesktop } from "react-icons/hi2";
import { IoIosSunny } from "react-icons/io";
import { IoCompass, IoCompassOutline, IoInformationCircle, IoInformationCircleOutline, IoMoon } from "react-icons/io5";
import { TbFolder, TbFolderFilled } from "react-icons/tb";
import { FaAndroid } from "react-icons/fa6";

export const siteConfig: SiteConfigType = {
  name: "Stream Core",
  description: "Discover movies and TV shows — search, track and explore the catalog.",
  favicon: "/favicon.ico",
  navItems: [
    {
      label: "Home",
      href: "/",
      icon: <GoHome className="size-full" />,
      activeIcon: <GoHomeFill className="size-full" />,
    },
    {
      label: "Discover",
      href: "/discover",
      icon: <IoCompassOutline className="size-full" />,
      activeIcon: <IoCompass className="size-full" />,
    },
    {
      label: "Search",
      href: "/search",
      icon: <BiSearchAlt2 className="size-full" />,
      activeIcon: <BiSolidSearchAlt2 className="size-full" />,
    },
    {
      label: "Library",
      href: "/library",
      icon: <TbFolder className="size-full" />,
      activeIcon: <TbFolderFilled className="size-full" />,
    },
    {
      label: "About",
      href: "/about",
      icon: <IoInformationCircleOutline className="size-full" />,
      activeIcon: <IoInformationCircle className="size-full" />,
    },
    {
      label: "Download",
      href: "/downloads",
      icon: <FaAndroid className="size-full" />,
      activeIcon: <FaAndroid className="size-full" />,
      websiteOnly: true,
    },
  ],
  themes: [
    {
      name: "light",
      icon: <IoIosSunny className="size-full" />,
    },
    {
      name: "dark",
      icon: <IoMoon className="size-full" />,
    },
    {
      name: "system",
      icon: <HiComputerDesktop className="size-full" />,
    },
  ],
  queryLists: {
    movies: [
      {
        name: "Today's Trending Movies",
        query: () => tmdb.trending.trending("movie", "day"),
        param: "todayTrending",
      },
      {
        name: "This Week's Trending Movies",
        query: () => tmdb.trending.trending("movie", "week"),
        param: "thisWeekTrending",
      },
      {
        name: "Popular Movies",
        query: () => tmdb.movies.popular(),
        param: "popular",
      },
      {
        name: "Now Playing Movies",
        query: () => tmdb.movies.nowPlaying(),
        param: "nowPlaying",
      },
      {
        name: "Upcoming Movies",
        query: () => tmdb.movies.upcoming(),
        param: "upcoming",
      },
      {
        name: "Top Rated Movies",
        query: () => tmdb.movies.topRated(),
        param: "topRated",
      },
    ],
    tvShows: [
      {
        name: "Today's Trending TV Shows",
        query: () => tmdb.trending.trending("tv", "day"),
        param: "todayTrending",
      },
      {
        name: "This Week's Trending TV Shows",
        query: () => tmdb.trending.trending("tv", "week"),
        param: "thisWeekTrending",
      },
      {
        name: "Popular TV Shows",
        // @ts-expect-error: PopularTvShowResult[] lacks `adult` required by TV (same mismatch tolerated in useFetchDiscoverTvShow)
        query: () => tmdb.tvShows.popular(),
        param: "popular",
      },
      {
        name: "On The Air TV Shows",
        // @ts-expect-error: OnTheAirResult[] lacks `adult` required by TV (same mismatch tolerated in useFetchDiscoverTvShow)
        query: () => tmdb.tvShows.onTheAir(),
        param: "onTheAir",
      },
      {
        name: "Top Rated TV Shows",
        // @ts-expect-error: TopRatedTvShowResult[] lacks `adult` required by TV (same mismatch tolerated in useFetchDiscoverTvShow)
        query: () => tmdb.tvShows.topRated(),
        param: "topRated",
      },
    ],
    anime: [
      {
        name: "Top Rated Anime",
        // TMDB has no anime endpoint: anime = discover/tv, Animation (16) + original_language=ja
        query: () =>
          tmdb.discover.tvShow({
            with_genres: "16",
            with_original_language: "ja",
            sort_by: "vote_average.desc",
            "vote_count.gte": 100,
          }),
        param: "topRated",
      },
    ],
  },
  socials: {
    github: "https://github.com/AngelSalazar-dev/StreamCore-Streaming",
  },
};

export type SiteConfig = typeof siteConfig;