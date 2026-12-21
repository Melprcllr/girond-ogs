import { useEffect, useState } from "react";
import "./SplashScreen.scss";

function isPWA() {
    const isStandalone =
        window.matchMedia("(display-mode: standalone)").matches;

    const isIOSStandalone =
        (navigator as Navigator & { standalone?: boolean }).standalone === true;

    return isStandalone || isIOSStandalone;
}

function SplashScreen() {
    const [isVisible, setIsVisible] = useState(isPWA);

    useEffect(() => {
        if (!isVisible) return;

        // Durée maximale de l'écran de chargement : 4 secondes.
        const timeout = window.setTimeout(() => {
            setIsVisible(false);
        }, 2000);

        return () => window.clearTimeout(timeout);
    }, [isVisible]);

    if (!isVisible) return null;

    return (
        <div className="splash-screen">
            <video
                className="splash-screen__video"
                autoPlay
                muted
                playsInline
                preload="auto"
                onEnded={() => setIsVisible(false)}
                onError={() => setIsVisible(false)}
            >
                <source
                    src="/videos/splash-screen.mp4"
                    type="video/mp4"
                />
            </video>
        </div>
    );
}

export default SplashScreen;