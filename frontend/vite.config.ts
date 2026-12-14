
import { defineConfig, configDefaults } from "vitest/config";
import type { Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";
import { places } from "./src/data/places.js";

const seoFilesPlugin = (
    siteUrl: string,
    isStaging: boolean,
): Plugin => ({
    name: "girondogs-seo-files",
    apply: "build",

    generateBundle() {
        const staticPages = [
            "/",
            "/alertes",
            "/a-propos",
            "/balades-chien-gironde",
            "/contact",
            "/mentions-legales",
            "/politique-confidentialite",
            "/faq",
        ];

        const placePages = places.map(
            (place) => `/lieux/${encodeURIComponent(place.id)}`,
        );

        const allPages = [...staticPages, ...placePages];

        const sitemap = [
            '<?xml version="1.0" encoding="UTF-8"?>',
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
            ...allPages.map(
                (page) => [
                    "    <url>",
                    `        <loc>${siteUrl}${page}</loc>`,
                    "    </url>",
                ].join("\n"),
            ),
            "</urlset>",
        ].join("\n") + "\n";

        this.emitFile({
            type: "asset",
            fileName: "sitemap.xml",
            source: sitemap,
        });

        const robots = isStaging
            ? [
                "User-agent: *",
                "Disallow: /",
            ].join("\n")
            : [
                "User-agent: *",
                "Allow: /",
                "",
                `Sitemap: ${siteUrl}/sitemap.xml`,
            ].join("\n") + "\n";

        this.emitFile({
            type: "asset",
            fileName: "robots.txt",
            source: robots,
        });
    },
});

export default defineConfig(({ mode }) => {
    const isStaging = mode === "staging";

    const siteUrl = isStaging
        ? "https://test.girondogs.fr"
        : "https://girondogs.fr";

    return {
        plugins: [
            react(),

            VitePWA({
                registerType: "autoUpdate",

                manifest: {
                    id: "/",
                    name: "Girond'ogs",
                    short_name: "Girond'ogs",
                    description:
                        "Découvre les lieux de promenade accessibles aux chiens en Gironde.",

                    lang: "fr",
                    start_url: "/",
                    scope: "/",
                    display: "standalone",

                    background_color: "#F3EFE5",
                    theme_color: "#F3EFE5",

                    icons: [
                        {
                            src: "/pwa/pwa-192x192.png",
                            sizes: "192x192",
                            type: "image/png",
                        },
                        {
                            src: "/pwa/pwa-512x512.png",
                            sizes: "512x512",
                            type: "image/png",
                        },
                    ],
                },

                workbox: {
                    globPatterns: [
                        "**/*.{js,css,html,ico,png,svg,webp,woff2}",
                    ],

                    globIgnores: [
                        "**/images/**",
                    ],

                    runtimeCaching: [
                        {
                            urlPattern: ({ request }) =>
                                request.destination === "image",

                            handler: "CacheFirst",

                            options: {
                                cacheName: "girondogs-images",

                                expiration: {
                                    maxEntries: 80,
                                    maxAgeSeconds: 30 * 24 * 60 * 60,
                                },

                                cacheableResponse: {
                                    statuses: [0, 200],
                                },
                            },
                        },
                    ],

                    cleanupOutdatedCaches: true,
                    clientsClaim: true,
                    skipWaiting: true,
                },
            }),

            seoFilesPlugin(siteUrl, isStaging),
        ],

        test: {
            environment: "jsdom",
            globals: true,
            setupFiles: "./src/test/setup.ts",
            exclude: [...configDefaults.exclude, "e2e/**"],
        },
    };
});
