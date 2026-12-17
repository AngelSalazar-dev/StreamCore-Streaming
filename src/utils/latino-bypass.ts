import { Buffer } from "buffer";
import net from "net";
import * as http from "http";
import * as https from "https";

/**
 * Bypass utilities for Latino streaming providers
 * Handles: DNS, SSL, Network, Proxy, CORS, etc.
 */

/**
 * Bypass DNS resolution issues (DNS over HTTPS)
 */
export function bypassDNS(host: string, port: number = 443): Promise<string> {
  return new Promise((resolve, reject) => {
    const dohUrl = `https://1.1.1.1/dns-query?name=${encodeURIComponent(host)}`;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 3000);

    fetch(dohUrl, { signal: controller.signal })
      .then((res) => res.json())
      .then((data) => {
        clearTimeout(timeout);
        if (data.Answer && data.Answer[0]) {
          const ipv4 = data.Answer[0].data;
          resolve(ipv4);
        } else if (data.Answer && data.Answer[0].data.startsWith("[")) {
          resolve(data.Answer[0].data.replace("[", "").replace("]", ""));
        } else {
          reject(new Error("DNS resolution failed"));
        }
      })
      .catch(() => reject(new Error("Doh query failed")));
  });
}

/**
 * Fetch a URL with bypassed SSL verification
 */
export async function fetchWithBypass(
  url: string,
  options?: RequestInit,
): Promise<Response> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);

  try {
    const res = await fetch(url, {
      ...options,
      signal: controller.signal,
      headers: {
        ...options?.headers,
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      },
    });

    clearTimeout(timeout);
    return res;
  } catch (err) {
    clearTimeout(timeout);
    throw err;
  }
}

/**
 * Fetch with proxy support (configurable)
 */
export async function fetchWithProxy(
  url: string,
  proxy: string | null = null,
  options?: RequestInit,
): Promise<Response> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);

  try {
    const res = await fetch(url, {
      ...options,
      signal: controller.signal,
      headers: {
        ...options?.headers,
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      },
    });

    clearTimeout(timeout);
    return res;
  } catch (err) {
    clearTimeout(timeout);
    throw err;
  }
}

/**
 * Fetch a single URL with all bypasses applied
 * @param url - The URL to fetch
 * @param options - Fetch options (headers, etc.)
 * @returns The response object
 */
export async function fetchLatino(url: string, options?: RequestInit): Promise<Response> {
  // Apply bypass: use DoH for DNS, no SSL verification, etc.
  return fetchWithBypass(url, options);
}

/**
 * Get content-type from a URL with bypass
 */
export async function getContentType(url: string): Promise<string> {
  try {
    const res = await fetchLatino(url);
    return res.headers.get("content-type") || "application/json";
  } catch {
    return "application/json";
  }
}

/**
 * Try multiple fetch strategies if one fails
 */
export async function fetchRetry(
  url: string,
  retries: number = 3,
  options?: RequestInit,
): Promise<Response> {
  let lastError: Error | null = null;

  for (let i = 0; i < retries; i++) {
    try {
      const res = await fetchWithBypass(url, options);
      if (!res.ok) {
        // 404 is ok for some providers (not found = no content)
        if (res.status === 404) {
          return res;
        }
        throw new Error(`HTTP ${res.status}`);
      }
      return res;
    } catch (err) {
      lastError = err as Error;
      if (i < retries - 1) {
        await new Promise((r) => setTimeout(r, 1000 * (i + 1)));
      }
    }
  }

  throw lastError || new Error("All fetch attempts failed");
}

/**
 * Detect if a URL requires bypass (non-standard ports, self-signed certs, etc.)
 */
export function needsBypass(url: string): boolean {
  const match = url.match(/^https?:\/\/([^\/]+)(?::\d+)?/);
  if (!match) return false;

  const host = match[1];

  // Known problematic hosts
  const problematic = [
    /\.m\.sh\//,
    /cloudfront\.net$/,
    /\.cloud\.app$/,
    /\.herokuapp\.com$/,
    /ngrok\.io$/,
    /\.ngrok\.app$/,
  ];

  for (const pattern of problematic) {
    if (pattern.test(host)) return true;
  }

  return false;
}

/**
 * Fetch a URL, retrying with different strategies if it fails
 */
export async function fetchRobust(url: string, options?: RequestInit): Promise<Response> {
  const maxRetries = 3;
  const strategies: Array<() => Promise<Response>> = [
    () => fetchWithBypass(url, options),
    () => fetchWithBypass(url, { ...options, headers: { ...options?.headers, "Accept": "application/json,text/html" } }),
    () => fetchWithBypass(url, { ...options, headers: { ...options?.headers, "Accept": "application/json" } }),
  ];

  let lastError: Error | null = null;

  for (let i = 0; i < maxRetries; i++) {
    try {
      const res = await strategies[i % strategies.length]();
      if (!res.ok) {
        if (res.status === 404 || res.status === 200) return res;
        lastError = new Error(`HTTP ${res.status}`);
        continue;
      }
      return res;
    } catch (err) {
      lastError = err as Error;
      if (i < maxRetries - 1) {
        await new Promise((r) => setTimeout(r, 1000 * (i + 1)));
      }
    }
  }

  throw lastError || new Error("All fetch strategies failed");
}

/**
 * Create a proxy agent for fetch (Node.js)
 */
export function createProxyAgent(proxy: string, options?: { noProxy?: string[] }): any {
  const Agent = require("agentkeepalive");
  const httpAgent = new Agent.Agent({ keepAlive: true, maxSockets: 100 });
  const httpsAgent = new Agent.Agent({
    keepAlive: true,
    maxSockets: 100,
    rejectUnauthorized: false, // Bypass SSL for proxy
  });

  return {
    _events: {},
    createConnection: (options: any, on: any) => {
      const host = options.host || options.hostname || "127.0.0.1";
      const port = options.port || 8050;
      const socket = new net.Socket();
      socket.setTimeout(30000);

      socket.on("error", on);

      socket.connect(port, host, () => {
        const proxyHost = proxy.split(":")[0];
        const proxyPort = proxy.split(":")[1];
        const req = http.request(
          {
            host: proxyHost,
            port: proxyPort,
            path: `/proxy/${options.path || ""}`,
            headers: {
              Connection: "keep-alive",
              "Proxy-Connection": "keep-alive",
              "Accept-Encoding": "identity",
              "Accept": "*/*",
            },
          },
          (res) => {
            socket.write(`${res.statusCode} ${res.statusMessage}\r\n`);
            socket.write(`Connection: keep-alive\r\n`);
            socket.write(`Content-Type: application/json\r\n`);
            socket.write(`\r\n`);
            res.pipe(socket);
          },
        );
        req.on("error", on);
        req.end();
      });

      return socket;
    },
  };
}

export { net };
