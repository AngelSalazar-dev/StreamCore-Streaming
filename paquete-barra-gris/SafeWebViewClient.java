package com.angelsalazar.streamcore;

import android.net.Uri;
import android.webkit.WebResourceRequest;
import android.webkit.WebView;
import com.getcapacitor.Bridge;
import com.getcapacitor.BridgeWebViewClient;

/**
 * Keeps third-party ads (caliente.mx, etc.) from bouncing out to the browser.
 *
 * The previous sub-frame-only block missed ads that redirect the main
 * document (e.g. an iframe that does window.top.location.replace).
 */
public class SafeWebViewClient extends BridgeWebViewClient {

    // Whitelist of hosts we allow to navigate (video providers + app assets).
    private static final String[] ALLOWED_HOSTS = {
        "localhost",
        "image.tmdb.org",
        "github.com",
        "ublockorigin.com",
        "adblockplus.org",
        "youtube.com",
        "youtu.be",
        "vidlink.pro",
        "www.vidlink.pro",
        "embed.su",
        "multiembed.mov",
        "filmku.stream",
        "nontonGo.win",
        "www.nontongo.win",
        "autoembed.co",
        "player.autoembed.cc",
        "www.2embed.cc",
        "vidsrc.xyz",
        "vidsrc.to",
        "vidsrc.icu",
        "vidsrc.cc",
        "moviesapi.club",
        "www.pelisplus2.net",
        "www.pelisplus3.com",
        "pelisplus.la",
        "pelisplushd.lat",
        "pelisplus3.com",
        "videoapp.mov"
    };

    public SafeWebViewClient(Bridge bridge) {
        super(bridge);
    }

    private boolean isAllowedHost(String host) {
        if (host == null) return false;
        String h = host.toLowerCase();
        for (String allowed : ALLOWED_HOSTS) {
            if (h.equals(allowed)) return true;
            if (h.endsWith("." + allowed)) return true;
        }
        return false;
    }

    @Override
    public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
        Uri url = request.getUrl();
        String scheme = url.getScheme();

        if ("data".equals(scheme) || "blob".equals(scheme)) {
            return false;
        }

        String host = url.getHost();
        boolean allowed = isAllowedHost(host);

        if (!request.isForMainFrame()) {
            // Sub-frame: only allow localhost; swallow everything else (ads, popups).
            return !"localhost".equalsIgnoreCase(host);
        }

        // Main frame: allow whitelisted hosts (app, video hosts, images, trailers).
        // Block anything else (caliente.mx, random redirects, etc.).
        return !allowed;
    }

    @Override
    public void onPageFinished(WebView view, String url) {
        super.onPageFinished(view, url);

        // Force the video iframe to full screen edge-to-edge (fixes grey strip in landscape).
        view.evaluateJavascript(
            "var f = document.querySelector('iframe');" +
            "if (f) { f.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;border:none;z-index:9999;'; }" +
            "document.body.style.margin = '0';" +
            "document.body.style.padding = '0';" +
            "document.body.style.height = '100%';" +
            "document.documentElement.style.margin = '0';" +
            "document.documentElement.style.padding = '0';" +
            "document.documentElement.style.height = '100%';",
            null
        );
    }
}