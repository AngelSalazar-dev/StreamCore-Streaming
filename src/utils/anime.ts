import { PlayersProps } from "@/types";

/**
 * Generates a list of anime players with their respective titles and source URLs.
 * Each player is constructed using the provided anime ID.
 *
 * @param {string | number} id - The ID of the anime to be embedded in the player URLs.
 * @param {number} [season] - The season number. Optional.
 * @param {number} [episode] - The episode number. Optional.
 * @returns {PlayersProps[]} - An array of objects, each containing
 * the title of the player and the corresponding source URL.
 */
export const getAnimePlayers = (
  id: string | number,
  season?: number,
  episode?: number
): PlayersProps[] => {
  return [
    {
      title: "VidKino",
      source: `https://vidkino.online/anime/${id}?season=${season || 1}&episode=${episode || 1}`,
      recommended: true,
      fast: true,
      ads: true,
      resumable: true,
    },
    {
      title: "AnimeWorld",
      source: `https://animeworld.stream/embed/${id}?s=${season || 1}&e=${episode || 1}`,
      recommended: true,
      fast: false,
      ads: false,
      resumable: true,
    },
    {
      title: "StreamHub",
      source: `https://streamhub.to/anime/${id}/s${season || 1}e${episode || 1}`,
      recommended: false,
      fast: true,
      ads: true,
      resumable: false,
    },
    {
      title: "AnimeFlash",
      source: `https://animeflash.tv/watch/${id}?season=${season || 1}&ep=${episode || 1}`,
      recommended: false,
      fast: false,
      ads: true,
      resumable: true,
    },
    {
      title: "Kissanime Alt",
      source: `https://kissanime.re/view/${id}?s=${season || 1}&e=${episode || 1}`,
      recommended: true,
      fast: false,
      ads: true,
      resumable: true,
    },
    {
      title: "AnimeFlix",
      source: `https://animeflix.pro/movie/${id}?player=jw&primaryColor=006fee&secondaryColor=a2a2a2&iconColor=eefdec&autoplay=false&season=${season || 1}&episode=${episode || 1}`,
      recommended: true,
      fast: true,
      ads: true,
      resumable: true,
    },
    {
      title: "Crunchyroll Alt",
      source: `https://crucho.to/v/${id}?s=${season || 1}&e=${episode || 1}`,
      recommended: false,
      fast: true,
      ads: false,
      resumable: false,
    },
    {
      title: "Zoro.to",
      source: `https://zoro.to/anime/${id}?season=${season || 1}&episode=${episode || 1}`,
      recommended: true,
      fast: true,
      ads: true,
      resumable: true,
    },
    {
      title: "Gogoanime",
      source: `https://gogoanime.gr/anime/${id}/s${season || 1}e${episode || 1}`,
      recommended: false,
      fast: false,
      ads: true,
      resumable: true,
    },
    {
      title: "AnimeSB",
      source: `https://animesb.com/watch/${id}?season=${season || 1}&episode=${episode || 1}`,
      recommended: false,
      fast: false,
      ads: true,
      resumable: true,
    },
  ];
};
