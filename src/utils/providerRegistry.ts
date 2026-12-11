import { PlayersProps } from "@/types";

export type ProviderLanguage = "original" | "es_latino" | "es_es";
export type ProviderPlaybackMode = "iframe" | "direct";
export type ProviderMediaType = "movie" | "tv";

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
  mediaTypes: ProviderMediaType[];
  playbackMode: ProviderPlaybackMode;
  priority: number;
  recommended?: boolean;
  fast?: boolean;
  ads?: boolean;
  resumable?: boolean;
  buildUrl: (input: ProviderInput) => `https://${string}`;
};

type ProviderOptions = Omit<ProviderDefinition, "buildUrl" | "mediaTypes">;

const define = (
  options: ProviderOptions,
  mediaTypes: ProviderMediaType[],
  buildUrl: ProviderDefinition["buildUrl"],
): ProviderDefinition => ({ ...options, mediaTypes, buildUrl });

const original = (
  options: Omit<ProviderOptions, "language" | "playbackMode">,
): Omit<ProviderOptions, "language" | "playbackMode"> => options;

export const providerRegistry: ProviderDefinition[] = [
  define(
    { ...original({ id: "vidlink-movie", title: "VidLink", priority: 10, recommended: true, fast: true, ads: true, resumable: true }), language: "original", playbackMode: "iframe" },
    ["movie"],
    ({ id, startAt }) => `https://vidlink.pro/movie/${id}?player=jw&primaryColor=006fee&secondaryColor=a2a2a2&iconColor=eefdec&autoplay=false&startAt=${startAt || ""}`,
  ),
  define(
    { ...original({ id: "vidlink-tv", title: "VidLink", priority: 10, recommended: true, fast: true, ads: true, resumable: true }), language: "original", playbackMode: "iframe" },
    ["tv"],
    ({ id, season, episode, startAt }) => `https://vidlink.pro/tv/${id}/${season}/${episode}?player=jw&primaryColor=f5a524&secondaryColor=a2a2a2&iconColor=eefdec&autoplay=false&startAt=${startAt || ""}`,
  ),
  define(
    { ...original({ id: "vidlink-movie-2", title: "VidLink 2", priority: 20, recommended: true, fast: true, ads: true, resumable: true }), language: "original", playbackMode: "iframe" },
    ["movie"],
    ({ id, startAt }) => `https://vidlink.pro/movie/${id}?primaryColor=006fee&autoplay=false&startAt=${startAt}`,
  ),
  define(
    { ...original({ id: "vidlink-tv-2", title: "VidLink 2", priority: 20, recommended: true, fast: true, ads: true, resumable: true }), language: "original", playbackMode: "iframe" },
    ["tv"],
    ({ id, season, episode, startAt }) => `https://vidlink.pro/tv/${id}/${season}/${episode}?primaryColor=f5a524&autoplay=false&startAt=${startAt}`,
  ),
  define(
    { ...original({ id: "vidking-movie", title: "VidKing", priority: 30, recommended: true, fast: true, resumable: true }), language: "original", playbackMode: "iframe" },
    ["movie"],
    ({ id }) => `https://www.vidking.net/embed/movie/${id}?color=006fee&autoplay=false`,
  ),
  define(
    { ...original({ id: "vidking-tv", title: "VidKing", priority: 30, recommended: true, fast: true, resumable: true }), language: "original", playbackMode: "iframe" },
    ["tv"],
    ({ id, season, episode }) => `https://www.vidking.net/embed/tv/${id}/${season}/${episode}?color=f5a524&autoplay=false`,
  ),
  define(
    { ...original({ id: "embed-su-movie", title: "<Embed>", priority: 40, ads: true }), language: "original", playbackMode: "iframe" },
    ["movie"],
    ({ id }) => `https://embed.su/embed/movie/${id}`,
  ),
  define(
    { ...original({ id: "embed-su-tv", title: "<Embed>", priority: 40, ads: true }), language: "original", playbackMode: "iframe" },
    ["tv"],
    ({ id, season, episode }) => `https://embed.su/embed/tv/${id}/${season}/${episode}`,
  ),
  define(
    { ...original({ id: "superembed-movie", title: "SuperEmbed", priority: 50, fast: true, ads: true }), language: "original", playbackMode: "iframe" },
    ["movie"],
    ({ id }) => `https://multiembed.mov/directstream.php?video_id=${id}&tmdb=1`,
  ),
  define(
    { ...original({ id: "superembed-tv", title: "SuperEmbed", priority: 50, fast: true, ads: true }), language: "original", playbackMode: "iframe" },
    ["tv"],
    ({ id, season, episode }) => `https://multiembed.mov/directstream.php?video_id=${id}&tmdb=1&s=${season}&e=${episode}`,
  ),
  define(
    { ...original({ id: "filmku-movie", title: "FilmKu", priority: 60, ads: true }), language: "original", playbackMode: "iframe" },
    ["movie"],
    ({ id }) => `https://filmku.stream/embed/${id}`,
  ),
  define(
    { ...original({ id: "filmku-tv", title: "FilmKu", priority: 60, ads: true }), language: "original", playbackMode: "iframe" },
    ["tv"],
    ({ id, season, episode }) => `https://filmku.stream/embed/series?tmdb=${id}&sea=${season}&epi=${episode}`,
  ),
  define(
    { ...original({ id: "nontongo-movie", title: "NontonGo", priority: 70, ads: true }), language: "original", playbackMode: "iframe" },
    ["movie"],
    ({ id }) => `https://www.nontongo.win/embed/movie/${id}`,
  ),
  define(
    { ...original({ id: "nontongo-tv", title: "NontonGo", priority: 70, ads: true }), language: "original", playbackMode: "iframe" },
    ["tv"],
    ({ id, season, episode }) => `https://www.NontonGo.win/embed/tv/${id}/${season}/${episode}`,
  ),
  define(
    { ...original({ id: "autoembed-movie", title: "AutoEmbed 1", priority: 80, fast: true, ads: true }), language: "original", playbackMode: "iframe" },
    ["movie"],
    ({ id }) => `https://autoembed.co/movie/tmdb/${id}`,
  ),
  define(
    { ...original({ id: "autoembed-tv", title: "AutoEmbed 1", priority: 80, fast: true, ads: true }), language: "original", playbackMode: "iframe" },
    ["tv"],
    ({ id, season, episode }) => `https://autoembed.co/tv/tmdb/${id}-${season}-${episode}`,
  ),
  define(
    { ...original({ id: "autoembed-cc-movie", title: "AutoEmbed 2", priority: 81, ads: true }), language: "original", playbackMode: "iframe" },
    ["movie"],
    ({ id }) => `https://player.autoembed.cc/embed/movie/${id}`,
  ),
  define(
    { ...original({ id: "autoembed-cc-tv", title: "AutoEmbed 2", priority: 81, ads: true }), language: "original", playbackMode: "iframe" },
    ["tv"],
    ({ id, season, episode }) => `https://player.autoembed.cc/embed/tv/${id}/${season}/${episode}`,
  ),
  define(
    { ...original({ id: "2embed-movie", title: "2Embed", priority: 90, ads: true }), language: "original", playbackMode: "iframe" },
    ["movie"],
    ({ id }) => `https://www.2embed.cc/embed/${id}`,
  ),
  define(
    { ...original({ id: "2embed-tv", title: "2Embed", priority: 90, ads: true }), language: "original", playbackMode: "iframe" },
    ["tv"],
    ({ id, season, episode }) => `https://www.2embed.cc/embedtv/${id}&s=${season}&e=${episode}`,
  ),
  // Misma red de embeds (/embed/{tmdb}) repartida en varios dominios.
  // VERIFICACIÓN 2026-11-14 (HTTP + DOM real): la red está muerta/parkada. allpeliculas.top
  //   responde el home pero /embed/* da 403 con shell ParkLogic (anti-adblock, POST a
  //   router.parklogic.com, sin <video>); allpeliculas.mx redirige a afiliado World of Tanks;
  //   allcalidad.net / pelisplay.co / verpelisonline.tv / rexpelis.com = shells ParkLogic
  //   idénticos (5.6 KB); pelisxd.com 404 en embed; pelisplus.video 522; pelisplusgo.com y
  //   repelisgt.net = timeout DNS/TCP. Candidatos del comentario anterior también caídos:
  //   pelisplus.cloud DNS muerto, cinecalidad.mx stub 493 B, cuevana3.co ECONNREFUSED,
  //   pelisplus.uno → WordPress front + malvertising (bancadeltempoidea.org), dcuevana.pro
  //   → shell SPA + createlouisville.org invoke.js. No hay ruta de embed que repare esto:
  //   los dominios están parkados con granjas de anuncios, no son reproductores.
  //   Se mantienen en el registro por pedido del usuario (no borrar) hasta decidir reemplazo.
  ...([
    "allpeliculas.io",
    "allpeliculas.mx",
    "allcalidad.net",
    "repelisgt.net",
    "stream.repelis.red",
    "www.pelisplay.co",
    "www.pelisxd.com",
    "pelisplus.video",
    "pelisplusgo.com",
    "verpelisonline.tv",
    "www.rexpelis.com",
  ] as const).flatMap((domain) => {
    const label = domain.replace(/^www\./, "");
    const slug = label.replace(/\./g, "-");
    return (["movie", "tv"] as const).map((mediaType) =>
      define(
        { ...original({ id: `${slug}-${mediaType}`, title: label, priority: 100, ads: true }), language: "original", playbackMode: "iframe" },
        [mediaType],
        ({ id, season, episode }) => `https://${domain}/embed/${id}${season && episode ? `/${season}/${episode}` : ""}`,
      ),
    );
  }),
  
  // MegaEmbed — player multi-fuente latino, verificado 2026-11-14 (tv devuelve m3u8; movie 200 OK)
  define(
    { ...original({ id: "megaembed-movie", title: "MegaEmbed", priority: 95, ads: true }), language: "es_latino", playbackMode: "iframe" },
    ["movie"],
    ({ id }) => `https://megaembed.com/embed/movie/${id}`,
  ),
  define(
    { ...original({ id: "megaembed-tv", title: "MegaEmbed", priority: 95, ads: true }), language: "es_latino", playbackMode: "iframe" },
    ["tv"],
    ({ id, season, episode }) => `https://megaembed.com/embed/tv/${id}/${season}/${episode}`,
  ),
  ...(["xyz", "to", "icu", "cc-v2", "cc-v3"] as const).flatMap((variant, index) =>
    (["movie", "tv"] as const).map((mediaType) =>
      define(
        { ...original({ id: `vidsrc-${variant}-${mediaType}`, title: `VidSrc ${index + 1}`, priority: 100 + index, ads: true, ...(variant === "cc-v3" ? { recommended: true, fast: true } : {}) }), language: "original", playbackMode: "iframe" },
        [mediaType],
        ({ id, season, episode }) => {
          if (mediaType === "movie") {
            return variant === "cc-v2" || variant === "cc-v3"
              ? `https://vidsrc.cc/${variant.replace("cc-", "v")}/embed/movie/${id}?autoPlay=false`
              : `https://vidsrc.${variant}/embed/movie/${id}`;
          }
          return variant === "cc-v2" || variant === "cc-v3"
            ? `https://vidsrc.cc/${variant.replace("cc-", "v")}/embed/tv/${id}/${season}/${episode}?autoPlay=false`
            : `https://vidsrc.${variant}/embed/tv/${id}/${season}/${episode}`;
        },
      ),
    ),
  ),
  define(
    { ...original({ id: "moviesapi-movie", title: "MoviesAPI", priority: 110, ads: true }), language: "original", playbackMode: "iframe" },
    ["movie"],
    ({ id }) => `https://moviesapi.club/movie/${id}`,
  ),
  define(
    { ...original({ id: "moviesapi-tv", title: "MoviesAPI", priority: 110, ads: true }), language: "original", playbackMode: "iframe" },
    ["tv"],
    ({ id, season, episode }) => `https://moviesapi.club/tv/${id}-${season}-${episode}`,
  ),
  // Español latino — verificación 2026-11-13 con Chrome headless 157 y DOM real (buscando un
  // <video> con readyState>=3 reproduciendo): NINGUNO funciona. Resultados:
  //   repelisplus.to  → su /embed/movie/{tmdb} devuelve una granja SEO WordPress (neosky88.pro). No reproduce.
  //   cinecalidad.mx  → conexión TCP colgada (timeout); cuando responde, token anti-bet. Sin reproductor.
  //   pelisplus.cc    → redirige a "btc7.top" (estafa cripto). NUNCA agregar al registro.
  //   pelisplus.uno/.live, dcuevana.pro, icuevana3.lat, flixlatino.com → cascarones de SPA sin ruta /embed
  //     por TMDB (contenido solo por slug, con publicidad y hasta junkware en el HTML). No sirve de embed.
  //   pelisplus.cloud/.co/.pe, cuevana3.co, seriespe.lat, seriesyonkis.nu → DNS muerto o 5xx.
  // Por ahora solo VidLink (inglés, prioridad 10/20, con selector de pista/subtítulos en su player)
  // está verificado como reproductor real (movie 27205 = Inception y TV 1399/1/1 = GoT).
  // Referencia de URLs candidatas para re-revisar cuando el usuario lo pruebe desde otra red:
  //   PelisPlus  https://pelisplus.cloud/embed/movie/{id}  series: /embed/series?tmdb={id}&sea={s}&epi={e}
  //   Cinecalidad https://cinecalidad.mx/embed/movie/{id}
  //   Cuevana3   https://cuevana3.co/embed/movie/{id}
];

export const getProviders = (mediaType: ProviderMediaType) =>
  providerRegistry
    .filter((provider) => provider.mediaTypes.includes(mediaType))
    .sort((a, b) => a.priority - b.priority);

export const toPlayer = (provider: ProviderDefinition, input: ProviderInput): PlayersProps => ({
  providerId: provider.id,
  title: provider.title,
  source: provider.buildUrl(input),
  language: provider.language,
  playbackMode: provider.playbackMode,
  idioma: provider.language,
  recommended: provider.recommended,
  fast: provider.fast,
  ads: provider.ads,
  resumable: provider.resumable,
});
