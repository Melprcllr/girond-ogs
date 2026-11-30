
import { useEffect, useState } from "react";
import "./CookieConsent.scss";

type ConsentChoice = {
    analytics: boolean;
    updatedAt: string;
};

const CONSENT_STORAGE_KEY = "girondogs-cookie-consent";

function getSavedConsent(): ConsentChoice | null {
    const savedConsent = localStorage.getItem(CONSENT_STORAGE_KEY);

    if (!savedConsent) return null;

    try {
        const parsed: unknown = JSON.parse(savedConsent);

        if (
            typeof parsed === "object" &&
            parsed !== null &&
            "analytics" in parsed &&
            typeof parsed.analytics === "boolean" &&
            "updatedAt" in parsed &&
            typeof parsed.updatedAt === "string"
        ) {
            return parsed as ConsentChoice;
        }
    } catch {
        // Le consentement enregistré est invalide.
    }

    localStorage.removeItem(CONSENT_STORAGE_KEY);
    return null;
}

function CookieConsent() {
    const [consent, setConsent] = useState<ConsentChoice | null>(
        getSavedConsent,
    );
    const [showPreferences, setShowPreferences] = useState(false);
    const [analyticsEnabled, setAnalyticsEnabled] = useState(
        () => consent?.analytics ?? false,
    );

    const openPreferences = () => {
        setAnalyticsEnabled(consent?.analytics ?? false);
        setShowPreferences(true);
    };

    useEffect(() => {
        const handleOpenPreferences = () => {
            setAnalyticsEnabled(consent?.analytics ?? false);
            setShowPreferences(true);
        };

        window.addEventListener(
            "girondogs:open-cookie-preferences",
            handleOpenPreferences,
        );

        return () => {
            window.removeEventListener(
                "girondogs:open-cookie-preferences",
                handleOpenPreferences,
            );
        };
    }, [consent]);

    const saveConsent = (analytics: boolean) => {
        const newConsent: ConsentChoice = {
            analytics,
            updatedAt: new Date().toISOString(),
        };

        localStorage.setItem(
            CONSENT_STORAGE_KEY,
            JSON.stringify(newConsent),
        );

        setConsent(newConsent);
        setAnalyticsEnabled(analytics);
        setShowPreferences(false);

        window.dispatchEvent(
            new CustomEvent("girondogs:consent-change", {
                detail: newConsent,
            }),
        );

    };

    if (consent && !showPreferences) {
        return (
            <button
                className="cookie-consent__manage"
                onClick={openPreferences}
                type="button"
            >
                Gérer mes cookies
            </button>
        );
    }


    return (
        <div
            className="cookie-consent"
            role="dialog"
            aria-labelledby="cookie-consent-title"
            aria-describedby="cookie-consent-description"
        >
            <div className="cookie-consent__content">
                <h2 id="cookie-consent-title">
                    Respect de votre vie privée
                </h2>

                <p id="cookie-consent-description">
                    Girond'ogs utilise des traceurs pour mesurer
                    son audience uniquement si vous y consentez.
                    Vous pouvez accepter, refuser ou personnaliser
                    vos préférences.
                </p>

                {!showPreferences ? (
                    <div className="cookie-consent__actions">
                        <button
                            type="button"
                            onClick={() => saveConsent(true)}
                        >
                            Tout accepter
                        </button>

                        <button
                            type="button"
                            onClick={() => saveConsent(false)}
                        >
                            Tout refuser
                        </button>

                        <button
                            type="button"
                            onClick={openPreferences}
                        >
                            Personnaliser
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="cookie-consent__preferences">
                            <div>
                                <strong>Cookies nécessaires</strong>
                                <p>
                                    Le stockage de votre choix de
                                    consentement est nécessaire
                                    au fonctionnement de cette
                                    préférence.
                                </p>
                            </div>

                            <div>
                                <label>
                                    <input
                                        type="checkbox"
                                        checked={analyticsEnabled}
                                        onChange={(event) =>
                                            setAnalyticsEnabled(
                                                event.target.checked,
                                            )
                                        }
                                    />
                                    <strong>Mesure d'audience</strong>
                                </label>

                                <p>
                                    Permet de comprendre comment le
                                    site est utilisé grâce à
                                    Google Analytics.
                                </p>
                            </div>
                        </div>

                        <div className="cookie-consent__actions">
                            <button
                                type="button"
                                onClick={() =>
                                    saveConsent(analyticsEnabled)
                                }
                            >
                                Enregistrer mes choix
                            </button>

                            <button
                                type="button"
                                onClick={() => setShowPreferences(false)}
                            >
                                Retour
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}

export default CookieConsent;
