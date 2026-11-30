
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const CONSENT_STORAGE_KEY = "girondogs-cookie-consent";
const GA_MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID;

declare global {
    interface Window {
        dataLayer: unknown[];
        gtag: (...args: unknown[]) => void;
    }
}

function GoogleAnalytics() {
    const location = useLocation();

    useEffect(() => {
        if (
            import.meta.env.MODE !== "production" ||
            !GA_MEASUREMENT_ID
        ) {
            return;
        }

        const hasAnalyticsConsent = () => {
            try {
                const savedConsent = localStorage.getItem(
                    CONSENT_STORAGE_KEY,
                );

                if (!savedConsent) return false;

                const parsed = JSON.parse(savedConsent);

                return parsed?.analytics === true;
            } catch {
                return false;
            }
        };

        const disableKey = `ga-disable-${GA_MEASUREMENT_ID}`;

        const loadAnalytics = () => {
            if (!hasAnalyticsConsent()) return;

            (window as unknown as Record<string, boolean>)[disableKey] = false;

            if (!window.gtag) {
                window.dataLayer = window.dataLayer || [];

                window.gtag = function () {
                    window.dataLayer.push(arguments);
                };

                window.gtag("js", new Date());

                window.gtag("config", GA_MEASUREMENT_ID, {
                    send_page_view: false,
                });

                const script = document.createElement("script");
                script.async = true;
                script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
                document.head.appendChild(script);
            }

            window.gtag("event", "page_view", {
                page_path: `${location.pathname}${location.search}`,
                page_title: document.title,
                page_location: window.location.href,
            });
        };

        const handleConsentChange = (event: Event) => {
            const customEvent = event as CustomEvent<{
                analytics: boolean;
            }>;

            if (customEvent.detail?.analytics) {
                loadAnalytics();
            } else {
                (window as unknown as Record<string, boolean>)[disableKey] = true;
            }
        };

        if (hasAnalyticsConsent()) {
            loadAnalytics();
        }

        window.addEventListener(
            "girondogs:consent-change",
            handleConsentChange,
        );

        return () => {
            window.removeEventListener(
                "girondogs:consent-change",
                handleConsentChange,
            );
        };
    }, [location.pathname, location.search]);

    return null;
}

export default GoogleAnalytics;
