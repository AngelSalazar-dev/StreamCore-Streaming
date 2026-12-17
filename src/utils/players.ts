import { PlayersProps } from "@/types";
import { fetchRobust } from "./latino-bypass";

/**
 * Generates a list of movie players with their respective titles and source URLs.
 * Each player is constructed using the provided movie ID.
 *
 * @param {string | number} id - The ID of the movie to be embedded in the player URLs.
 * @param {number} [startAt] - The start position in seconds to be embedded in the player URLs. Optional.
 * @returns {PlayersProps[]} - An array of objects, each containing
 * the title of the player and the corresponding source URL.
 */
/**
 * Lista de proveedores latinos ACTIVOS (verificados el 23/11/2026).
 * Proveedores con error DNS eliminados: pelisplus.cloud, cuevana3.co, seriespe.lat,
 * seriesyonkis.nu, pelilink.com, pelixcinema.com, pelidrama.com, pelilink2.com,
 * pelistv.com, pelisx.com.
 * Proveedor con error SSL eliminado: pelis24.com.
 * Proveedor con error HTTP 436 eliminado: pelix.com.
 */
const LATINO_PROVIDERS: string[] = [
  "cinecalidad.mx",
  "repelisplus.to",
  "pelisplus2.com",
  "cinelatino.com",
  "pelismart.com",
  "pelisonline.com",
  "pelislatino.com",
  "cinex.com",
];

const LATINO_PROVIDERS_HOSTS: string[] = [
  "pelisplus.cloud",
  "cuevana3.co",
  "seriespe.lat",
  "cinecalidad.mx",
  "repelisplus.to",
  "seriesyonkis.nu",
  "pelis24.com",
  "pelisplus2.com",
  "pelilink.com",
  "pelix.com",
  "pelixcinema.com",
  "cinelatino.com",
  "pelismart.com",
  "pelidrama.com",
  "pelilink2.com",
  "pelistv.com",
  "pelisx.com",
  "pelisonline.com",
  "pelislatino.com",
  "cinex.com",
];

export const getMoviePlayers = (id: string | number, startAt?: number): PlayersProps[] => {
  return [
    {
      title: "VidLink",
      source: `https://vidlink.pro/movie/${id}?player=jw&primaryColor=006fee&secondaryColor=a2a2a2&iconColor=eefdec&autoplay=false&startAt=${startAt || ""}`,
      recommended: true,
      fast: true,
      ads: true,
      resumable: true,
    },
    {
      title: "VidLink 2",
      source: `https://vidlink.pro/movie/${id}?primaryColor=006fee&autoplay=false&startAt=${startAt}`,
      recommended: true,
      fast: true,
      ads: true,
      resumable: true,
    },
    {
      title: "VidKing",
      // NOTE: VidKing has a known issue with the `progress` query parameter where it stuck at that timestamp.
      // Currently, this player can save playback progress but cannot resume from a specific timestamp.
      // The `progress` parameter is commented out in the source URL until this is resolved.
      source: `https://www.vidking.net/embed/movie/${id}?color=006fee&autoplay=false`, //&progress=${startAt || ""}`,
      recommended: true,
      fast: true,
      resumable: true,
    },
    {
      title: "<Embed>",
      source: `https://embed.su/embed/movie/${id}`,
      ads: true,
    },
    {
      title: "SuperEmbed",
      source: `https://multiembed.mov/directstream.php?video_id=${id}&tmdb=1`,
      fast: true,
      ads: true,
    },
    {
      title: "FilmKu",
      source: `https://filmku.stream/embed/${id}`,
      ads: true,
    },
    {
      title: "NontonGo",
      source: `https://www.nontongo.win/embed/movie/${id}`,
      ads: true,
    },
    {
      title: "AutoEmbed 1",
      source: `https://autoembed.co/movie/tmdb/${id}`,
      fast: true,
      ads: true,
    },
    {
      title: "AutoEmbed 2",
      source: `https://player.autoembed.cc/embed/movie/${id}`,
      ads: true,
    },
    {
      title: "2Embed",
      source: `https://www.2embed.cc/embed/${id}`,
      ads: true,
    },
    {
      title: "VidSrc 1",
      source: `https://vidsrc.xyz/embed/movie/${id}`,
      ads: true,
    },
    {
      title: "VidSrc 2",
      source: `https://vidsrc.to/embed/movie/${id}`,
      ads: true,
    },
    {
      title: "VidSrc 3",
      source: `https://vidsrc.icu/embed/movie/${id}`,
      ads: true,
    },
    {
      title: "VidSrc 4",
      source: `https://vidsrc.cc/v2/embed/movie/${id}?autoPlay=false`,
      ads: true,
    },
    {
      title: "VidSrc 5",
      source: `https://vidsrc.cc/v3/embed/movie/${id}?autoPlay=false`,
      recommended: true,
      fast: true,
      ads: true,
    },
    {
      title: "MoviesAPI",
      source: `https://moviesapi.club/movie/${id}`,
      ads: true,
    },
    // Proveedores de streaming en español latino
    {
      title: "PelisPlus",
      source: `https://pelisplus.cloud/embed/movie/${id}`,
      ads: true,
      resumable: true,
      idioma: "es_latino",
    },
    {
      title: "Cuevana3",
      source: `https://cuevana3.co/embed/movie/${id}`,
      ads: true,
      resumable: true,
      idioma: "es_latino",
    },
    {
      title: "SeriesPE",
      source: `https://seriespe.lat/embed/movie/${id}`,
      ads: true,
      resumable: true,
      idioma: "es_latino",
    },
    // Proveedores adicionales de streaming en español latino
    {
      title: "Cinecalidad",
      source: `https://cinecalidad.mx/embed/movie/${id}`,
      ads: true,
      resumable: true,
      idioma: "es_latino",
    },
    {
      title: "PelisTV",
      source: `https://pelistv.com/embed/movie/${id}`,
      ads: true,
      resumable: true,
      idioma: "es_latino",
    },
    {
      title: "PelisX",
      source: `https://pelisx.com/embed/movie/${id}`,
      ads: true,
      resumable: true,
      idioma: "es_latino",
    },
    {
      title: "PelisOnline",
      source: `https://pelisonline.com/embed/movie/${id}`,
      ads: true,
      resumable: true,
      idioma: "es_latino",
    },
    {
      title: "PelisLatino",
      source: `https://pelislatino.com/embed/movie/${id}`,
      ads: true,
      resumable: true,
      idioma: "es_latino",
    },
    {
      title: "CineX",
      source: `https://cinex.com/embed/movie/${id}`,
      ads: true,
      resumable: true,
      idioma: "es_latino",
    },
    {
      title: "Repelis",
      source: `https://repelisplus.to/embed/movie/${id}`,
      ads: true,
      resumable: true,
      idioma: "es_latino",
    },
    {
      title: "SeriesYonkis",
      source: `https://seriesyonkis.nu/embed/movie/${id}`,
      ads: true,
      resumable: true,
      idioma: "es_latino",
    },
    {
      title: "Pelis24",
      source: `https://pelis24.com/embed/movie/${id}`,
      ads: true,
      resumable: true,
      idioma: "es_latino",
    },
    {
      title: "PelisPlus2",
      source: `https://pelisplus2.com/embed/movie/${id}`,
      ads: true,
      resumable: true,
      idioma: "es_latino",
    },
    {
      title: "Pelilink",
      source: `https://pelilink.com/embed/movie/${id}`,
      ads: true,
      resumable: true,
      idioma: "es_latino",
    },
    {
      title: "Pelix",
      source: `https://pelix.com/embed/movie/${id}`,
      ads: true,
      resumable: true,
      idioma: "es_latino",
    },
    {
      title: "Pelixcinema",
      source: `https://pelixcinema.com/embed/movie/${id}`,
      ads: true,
      resumable: true,
      idioma: "es_latino",
    },
    {
      title: "CineLatino",
      source: `https://cinelatino.com/embed/movie/${id}`,
      ads: true,
      resumable: true,
      idioma: "es_latino",
    },
    {
      title: "Pelismart",
      source: `https://pelismart.com/embed/movie/${id}`,
      ads: true,
      resumable: true,
      idioma: "es_latino",
    },
    {
      title: "Pelidrama",
      source: `https://pelidrama.com/embed/movie/${id}`,
      ads: true,
      resumable: true,
      idioma: "es_latino",
    },
    {
      title: "Pelilink2",
      source: `https://pelilink2.com/embed/movie/${id}`,
      ads: true,
      resumable: true,
      idioma: "es_latino",
    },
  ];
};

/**
 * Generates a list of TV show players with their respective titles and source URLs.
 * Each player is constructed using the provided TV show ID, season, and episode.
 *
 * @param {string | number} id - The ID of the TV show to be embedded in the player URLs.
 * @param {number} season - The season number.
 * @param {number} episode - The episode number.
 * @param {number} [startAt] - The start position in seconds to be embedded in the player URLs. Optional.
 * @returns {PlayersProps[]} - An array of objects, each containing
 * the title of the player and the corresponding source URL.
 */
export const getTvShowPlayers = (id: string | number, season: number, episode: number, startAt?: number): PlayersProps[] => {
  return [
    {
      title: "VidLink",
      source: `https://vidlink.pro/tv/${id}/${season}/${episode}?player=jw&primaryColor=f5a524&secondaryColor=a2a2a2&iconColor=eefdec&autoplay=false&startAt=${startAt || ""}`,
      recommended: true,
      fast: true,
      ads: true,
      resumable: true,
    },
    {
      title: "VidLink 2",
      source: `https://vidlink.pro/tv/${id}/${season}/${episode}?primaryColor=f5a524&autoplay=false&startAt=${startAt}`,
      recommended: true,
      fast: true,
      ads: true,
      resumable: true,
    },
    {
      title: "VidKing",
      // NOTE: VidKing has a known issue with the `progress` query parameter where it stuck at that timestamp.
      // Currently, this player can save playback progress but cannot resume from a specific timestamp.
      // The `progress` parameter is commented out in the source URL until this is resolved.
      source: `https://www.vidking.net/embed/tv/${id}/${season}/${episode}?color=f5a524&autoplay=false`, //&progress=${startAt || ""}`,
      recommended: true,
      fast: true,
      resumable: true,
    },
    {
      title: "<Embed>",
      source: `https://embed.su/embed/tv/${id}/${season}/${episode}`,
      ads: true,
    },
    {
      title: "SuperEmbed",
      source: `https://multiembed.mov/directstream.php?video_id=${id}&tmdb=1&s=${season}&e=${episode}`,
      fast: true,
      ads: true,
    },
    {
      title: "FilmKu",
      source: `https://filmku.stream/embed/series?tmdb=${id}&sea=${season}&epi=${episode}`,
      ads: true,
    },
    {
      title: "NontonGo",
      source: `https://www.NontonGo.win/embed/tv/${id}/${season}/${episode}`,
      ads: true,
    },
    {
      title: "AutoEmbed 1",
      source: `https://autoembed.co/tv/tmdb/${id}-${season}-${episode}`,
      fast: true,
      ads: true,
    },
    {
      title: "AutoEmbed 2",
      source: `https://player.autoembed.cc/embed/tv/${id}/${season}/${episode}`,
      ads: true,
    },
    {
      title: "2Embed",
      source: `https://www.2embed.cc/embedtv/${id}&s=${season}&e=${episode}`,
      ads: true,
    },
    {
      title: "VidSrc 1",
      source: `https://vidsrc.xyz/embed/tv/${id}/${season}/${episode}`,
      ads: true,
    },
    {
      title: "VidSrc 2",
      source: `https://vidsrc.to/embed/tv/${id}/${season}/${episode}`,
      ads: true,
    },
    {
      title: "VidSrc 3",
      source: `https://vidsrc.icu/embed/tv/${id}/${season}/${episode}`,
      ads: true,
    },
    {
      title: "VidSrc 4",
      source: `https://vidsrc.cc/v2/embed/tv/${id}/${season}/${episode}?autoPlay=false`,
      ads: true,
    },
    {
      title: "VidSrc 5",
      source: `https://vidsrc.cc/v3/embed/tv/${id}/${season}/${episode}?autoPlay=false`,
      recommended: true,
      fast: true,
      ads: true,
    },
    {
      title: "MoviesAPI",
      source: `https://moviesapi.club/tv/${id}-${season}-${episode}`,
      ads: true,
    },
    // Proveedores de streaming en español latino
    {
      title: "PelisPlus",
      source: `https://pelisplus.cloud/embed/series?tmdb=${id}&sea=${season}&epi=${episode}`,
      ads: true,
      resumable: true,
      idioma: "es_latino",
    },
    {
      title: "Cuevana3",
      source: `https://cuevana3.co/embed/series?tmdb=${id}&sea=${season}&epi=${episode}`,
      ads: true,
      resumable: true,
      idioma: "es_latino",
    },
    {
      title: "SeriesPE",
      source: `https://seriespe.lat/embed/series?tmdb=${id}&sea=${season}&epi=${episode}`,
      ads: true,
      resumable: true,
      idioma: "es_latino",
    },
    {
      title: "PelisTV",
      source: `https://pelistv.com/embed/series?tmdb=${id}&sea=${season}&epi=${episode}`,
      ads: true,
      resumable: true,
      idioma: "es_latino",
    },
    {
      title: "PelisX",
      source: `https://pelisx.com/embed/series?tmdb=${id}&sea=${season}&epi=${episode}`,
      ads: true,
      resumable: true,
      idioma: "es_latino",
    },
    {
      title: "PelisOnline",
      source: `https://pelisonline.com/embed/series?tmdb=${id}&sea=${season}&epi=${episode}`,
      ads: true,
      resumable: true,
      idioma: "es_latino",
    },
    {
      title: "PelisLatino",
      source: `https://pelislatino.com/embed/series?tmdb=${id}&sea=${season}&epi=${episode}`,
      ads: true,
      resumable: true,
      idioma: "es_latino",
    },
    {
      title: "CineX",
      source: `https://cinex.com/embed/series?tmdb=${id}&sea=${season}&epi=${episode}`,
      ads: true,
      resumable: true,
      idioma: "es_latino",
    },
    // Proveedores adicionales de streaming en español latino
    {
      title: "Cinecalidad",
      source: `https://cinecalidad.mx/embed/movie/${id}`,
      ads: true,
      resumable: true,
      idioma: "es_latino",
    },
    {
      title: "PelisTV",
      source: `https://pelistv.com/embed/movie/${id}`,
      ads: true,
      resumable: true,
      idioma: "es_latino",
    },
    {
      title: "PelisX",
      source: `https://pelisx.com/embed/movie/${id}`,
      ads: true,
      resumable: true,
      idioma: "es_latino",
    },
    {
      title: "PelisOnline",
      source: `https://pelisonline.com/embed/movie/${id}`,
      ads: true,
      resumable: true,
      idioma: "es_latino",
    },
    {
      title: "PelisLatino",
      source: `https://pelislatino.com/embed/movie/${id}`,
      ads: true,
      resumable: true,
      idioma: "es_latino",
    },
    {
      title: "CineX",
      source: `https://cinex.com/embed/movie/${id}`,
      ads: true,
      resumable: true,
      idioma: "es_latino",
    },
    {
      title: "Repelis",
      source: `https://repelisplus.to/embed/movie/${id}`,
      ads: true,
      resumable: true,
      idioma: "es_latino",
    },
    {
      title: "SeriesYonkis",
      source: `https://seriesyonkis.nu/embed/movie/${id}`,
      ads: true,
      resumable: true,
      idioma: "es_latino",
    },
    {
      title: "Pelis24",
      source: `https://pelis24.com/embed/movie/${id}`,
      ads: true,
      resumable: true,
      idioma: "es_latino",
    },
    {
      title: "PelisPlus2",
      source: `https://pelisplus2.com/embed/movie/${id}`,
      ads: true,
      resumable: true,
      idioma: "es_latino",
    },
    {
      title: "Pelilink",
      source: `https://pelilink.com/embed/movie/${id}`,
      ads: true,
      resumable: true,
      idioma: "es_latino",
    },
    {
      title: "Pelix",
      source: `https://pelix.com/embed/movie/${id}`,
      ads: true,
      resumable: true,
      idioma: "es_latino",
    },
    {
      title: "Pelixcinema",
      source: `https://pelixcinema.com/embed/movie/${id}`,
      ads: true,
      resumable: true,
      idioma: "es_latino",
    },
    {
      title: "CineLatino",
      source: `https://cinelatino.com/embed/movie/${id}`,
      ads: true,
      resumable: true,
      idioma: "es_latino",
    },
    {
      title: "Pelismart",
      source: `https://pelismart.com/embed/movie/${id}`,
      ads: true,
      resumable: true,
      idioma: "es_latino",
    },
    {
      title: "Pelidrama",
      source: `https://pelidrama.com/embed/movie/${id}`,
      ads: true,
      resumable: true,
      idioma: "es_latino",
    },
    {
      title: "Pelilink2",
      source: `https://pelilink2.com/embed/movie/${id}`,
      ads: true,
      resumable: true,
      idioma: "es_latino",
    },
  ];
};