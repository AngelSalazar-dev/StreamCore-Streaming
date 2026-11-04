import { PlayersProps } from "@/types";

export type ProviderLanguage = "original" | "es_latino" | "es_es";
export type ProviderPlaybackMode = "iframe" | "direct";

export type ProviderInput = {
  id: string | number;
  season?: number;
  episode?: number;
  startAt?: number;
};

export type ProviderDefinition = {
  id: string;
  title: string;
  language: ProviderLanguage;
  mediaTypes: ("movie" | "tv")[];
  playbackMode: ProviderPlaybackMode;
  priority: number;
  recommended?: boolean;
  fast?: boolean;
  ads?: boolean;
  resumable?: boolean;
  buildUrl: (input: ProviderInput) => `https://${string}`;
};

const startAtQuery = (startAt?: number) => startAt || "";

export const providerRegistry: ProviderDefinition[] = [
  {
    id: "vidlink-movie",
    title: "VidLink",
    language: "original",
    mediaTypes: ["movie"],
    playbackMode: "iframe",
    priority: 10,
    recommended: true,
    fast: true,
    ads: true,
    resumable: true,
    buildUrl: ({ id, startAt }) =>
      `https://vidlink.pro/movie/${id}?player=jw&primaryColor=006fee&secondaryColor=a2a2a2&iconColor=eefdec&autoplay=false&startAt=${startAtQuery(startAt)}`,
  },
  {
    id: "vidlink-tv",
    title: "VidLink",
    language: "original",
    mediaTypes: ["tv"],
    playbackMode: "iframe",
    priority: 10,
    recommended: true,
    fast: true,
    ads: true,
    resumable: true,
    buildUrl: ({ id, season, episode, startAt }) =>
      `https://vidlink.pro/tv/${id}/${season}/${episode}?player=jw&primaryColor=f5a524&secondaryColor=a2a2a2&iconColor=eefdec&autoplay=false&startAt=${startAtQuery(startAt)}`,
  },
  {
    id: "vidlink-movie-simple",
    title: "VidLink 2",
    language: "original",
    mediaTypes: ["movie"],
    playbackMode: "iframe",
    priority: 20,
    recommended: true,
    fast: true,
    ads: true,
    resumable: true,
    buildUrl: ({ id, startAt }) =>
      `https://vidlink.pro/movie/${id}?primaryColor=006fee&autoplay=false&startAt=${startAt}`,
  },
  {
    id: "vidlink-tv-simple",
    title: "VidLink 2",
    language: "original",
    mediaTypes: ["tv"],
    playbackMode: "iframe",
    priority: 20,
    recommended: true,
    fast: true,
    ads: true,
    resumable: true,
    buildUrl: ({ id, season, episode, startAt }) =>
      `https://vidlink.pro/tv/${id}/${season}/${episode}?primaryColor=f5a524&autoplay=false&startAt=${startAt}`,
  },
  {
    id: "vidking-movie",
    title: "VidKing",
    language: "original",
    mediaTypes: ["movie"],
    playbackMode: "iframe",
    priority: 30,
    recommended: true,
    fast: true,
    resumable: true,
    buildUrl: ({ id }) => `https://www.vidking.net/embed/movie/${id}?color=006fee&autoplay=false`,
  },
  {
    id: "vidking-tv",
    title: "VidKing",
    language: "original",
    mediaTypes: ["tv"],
    playbackMode: "iframe",
    priority: 30,
    recommended: true,
    fast: true,
    resumable: true,
    buildUrl: ({ id, season, episode }) =>
      `https://www.vidking.net/embed/tv/${id}/${season}/${episode}?color=f5a524&autoplay=false`,
  },
  {
    id: "embed-su-movie",
    title: "<Embed>",
    language: "original",
    mediaTypes: ["movie"],
    playbackMode: "iframe",
    priority: 40,
    ads: true,
    buildUrl: ({ id }) => `https://embed.su/embed/movie/${id}`,
  },
  {
    id: "embed-su-tv",
    title: "<Embed>",
    language: "original",
    mediaTypes: ["tv"],
    playbackMode: "iframe",
    priority: 40,
    ads: true,
    buildUrl: ({ id, season, episode }) => `https://embed.su/embed/tv/${id}/${season}/${episode}`,
  },
  {
    id: "autoembed-movie",
    title: "AutoEmbed",
    language: "original",
    mediaTypes: ["movie"],
    playbackMode: "iframe",
    priority: 50,
    fast: true,
    ads: true,
    buildUrl: ({ id }) => `https://autoembed.co/movie/tmdb/${id}`,
  },
  {
    id: "autoembed-tv",
    title: "AutoEmbed",
    language: "original",
    mediaTypes: ["tv"],
    playbackMode: "iframe",
    priority: 50,
    fast: true,
    ads: true,
    buildUrl: ({ id, season, episode }) => `https://autoembed.co/tv/tmdb/${id}-${season}-${episode}`,
  },
  {
    id: "vidsrc-to-movie",
    title: "VidSrc",
    language: "original",
    mediaTypes: ["movie"],
    playbackMode: "iframe",
    priority: 60,
    ads: true,
    buildUrl: ({ id }) => `https://vidsrc.to/embed/movie/${id}`,
  },
  {
    id: "vidsrc-to-tv",
    title: "VidSrc",
    language: "original",
    mediaTypes: ["tv"],
    playbackMode: "iframe",
    priority: 60,
    ads: true,
    buildUrl: ({ id, season, episode }) => `https://vidsrc.to/embed/tv/${id}/${season}/${episode}`,
  },
  {
    id: "2embed-movie",
    title: "2Embed",
    language: "original",
    mediaTypes: ["movie"],
    playbackMode: "iframe",
    priority: 70,
    ads: true,
    buildUrl: ({ id }) => `https://www.2embed.cc/embed/${id}`,
  },
  {
    id: "2embed-tv",
    title: "2Embed",
    language: "original",
    mediaTypes: ["tv"],
    playbackMode: "iframe",
    priority: 70,
    ads: true,
    buildUrl: ({ id, season, episode }) => `https://www.2embed.cc/embedtv/${id}&s=${season}&e=${episode}`,
  },
];

export const getProviders = (mediaType: "movie" | "tv") =>
  providerRegistry
    .filter((provider) => provider.mediaTypes.includes(mediaType))
    .sort((a, b) => a.priority - b.priority);

export const toPlayer = (provider: ProviderDefinition, input: ProviderInput): PlayersProps => ({
  providerId: provider.id,
  title: provider.title,
  source: provider.buildUrl(input),
  language: provider.language,
  playbackMode: provider.playbackMode,
  recommended: provider.recommended,
  fast: provider.fast,
  ads: provider.ads,
  resumable: provider.resumable,
});
