
import { useEffect, useRef, useState } from "react";
import type { TouchEvent } from "react";
import {
    TransformWrapper,
    TransformComponent,
} from "react-zoom-pan-pinch";
import { useNavigate } from "react-router-dom";
import {
    ChevronDown,
    ChevronUp,
    ChevronLeft,
    ChevronRight,
    X,
    MapPin,
    ParkingSquare,
    Images,
    Flag,
    Navigation,
    Bug,
    Biohazard,
} from "lucide-react";

import Button from "../../atoms/Button/Button";
import Select from "../../atoms/Select/Select";
import Badge from "../../atoms/Badge/Badge";

import {
    getOpeningStatus,
} from "../../../utils/OpeningHours/getOpeningStatus";

import type {
    Place,
    PlaceEnvironmentType,
} from "../../../types/Place";

import TemporaryConditionsSection from
    "../../molecules/TemporaryConditionsSection/TemporaryConditionsSection";

import "./PlaceBottomSheet.scss";

interface PlaceBottomSheetProps {
    place: Place;
    onClose: () => void;
}

type SheetState = "collapsed" | "intermediate" | "expanded";

const VERY_LARGE_SCREEN_QUERY = "(min-width: 1920px)";

function PlaceBottomSheet({ place, onClose }: PlaceBottomSheetProps) {
    const [sheetState, setSheetState] =
        useState<SheetState>("collapsed");

    const [isVeryLargeScreen, setIsVeryLargeScreen] =
        useState(false);

    const [activePhotoIndex, setActivePhotoIndex] =
        useState<number | null>(null);

    const [activeCyanobacteriaPhotoIndex, setActiveCyanobacteriaPhotoIndex] =
        useState<number | null>(null);

    const [activeCaterpillarsPhotoIndex, setActiveCaterpillarsPhotoIndex] =
        useState<number | null>(null);

    const [selectedAccessIndex, setSelectedAccessIndex] =
        useState(0);

    const navigate = useNavigate();

    // Gestion du swipe horizontal dans les galeries.
    const touchStartPosition = useRef<{
        x: number;
        y: number;
    } | null>(null);

    // Échelle actuelle de l'image : le swipe est désactivé
    // lorsque l'image est zoomée.
    const galleryScale = useRef(1);

    // Élément défilant de la fiche.
    const sheetRef = useRef<HTMLElement | null>(null);

    // Position de départ du geste vertical sur la poignée.
    const sheetTouchStartY = useRef<number | null>(null);

    const handleGalleryTouchStart = (
        event: TouchEvent<HTMLImageElement>
    ) => {
        if (event.touches.length !== 1) {
            touchStartPosition.current = null;
            return;
        }

        const touch = event.touches[0];

        touchStartPosition.current = {
            x: touch.clientX,
            y: touch.clientY,
        };
    };

    const handleGalleryTouchEnd = (
        event: TouchEvent<HTMLImageElement>,
        onPrevious: () => void,
        onNext: () => void
    ) => {
        const startPosition = touchStartPosition.current;

        touchStartPosition.current = null;

        // Pas de navigation lorsque l'image est zoomée.
        if (!startPosition || galleryScale.current > 1) {
            return;
        }

        const touch = event.changedTouches[0];

        if (!touch) {
            return;
        }

        const deltaX = touch.clientX - startPosition.x;
        const deltaY = touch.clientY - startPosition.y;

        // On ignore les petits déplacements et les gestes verticaux.
        if (
            Math.abs(deltaX) < 50 ||
            Math.abs(deltaX) <= Math.abs(deltaY)
        ) {
            return;
        }

        if (deltaX < 0) {
            onNext();
        } else {
            onPrevious();
        }
    };

    // Vérifie si un risque de cyanobactéries est actif.
    const hasCyanobacteriaRisk = place.risks.cyanobacteria === true;

    // Photos associées au signalement de cyanobactéries.
    const cyanobacteriaPhotos =
        place.cyanobacteriaReport?.photos ?? [];

    const hasCyanobacteriaPhotos = cyanobacteriaPhotos.length > 0;

    // Vérifie si un risque de chenilles processionnaires est actif.
    const hasCaterpillarsRisk =
        place.risks.processionaryCaterpillars === true;

    // Photos associées au signalement de chenilles processionnaires.
    const caterpillarsPhotos =
        place.processionaryCaterpillarsReport?.photos ?? [];

    const hasCaterpillarsPhotos = caterpillarsPhotos.length > 0;

    const openingStatus = place.practicalInformation.hasOpeningHours
        ? getOpeningStatus(place.practicalInformation.openingHours)
        : null;

    // Vérifie si une interdiction d'accès est actuellement active.
    const today = new Date();

    const todayDate = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0"),
    ].join("-");

    const hasActiveAccessBan =
        place.practicalInformation.temporaryConditions?.some(
            (condition) =>
                condition.type === "access-ban" &&
                todayDate >= condition.startDate &&
                todayDate <= condition.endDate
        ) ?? false;

    useEffect(() => {
        if (typeof window.matchMedia !== "function") {
            setIsVeryLargeScreen(false);
            return;
        }

        const mediaQuery = window.matchMedia(VERY_LARGE_SCREEN_QUERY);

        const handleScreenChange = (event: MediaQueryListEvent) => {
            setIsVeryLargeScreen(event.matches);
        };

        setIsVeryLargeScreen(mediaQuery.matches);
        mediaQuery.addEventListener("change", handleScreenChange);

        return () => {
            mediaQuery.removeEventListener("change", handleScreenChange);
        };
    }, []);

    // Réinitialise les sélections lorsqu'on ouvre la fiche d'un autre lieu.
    useEffect(() => {
        setSelectedAccessIndex(0);
        setActivePhotoIndex(null);
        setActiveCyanobacteriaPhotoIndex(null);
        setActiveCaterpillarsPhotoIndex(null);
        galleryScale.current = 1;
        touchStartPosition.current = null;

        if (sheetRef.current) {
            sheetRef.current.scrollTop = 0;
        }

        sheetTouchStartY.current = null;

    }, [place.id]);

    // Image principale suivie des images de la galerie classique.
    const galleryImages = [
        place.images?.cover,
        ...(place.images?.gallery ?? []),
    ].filter((image): image is string => Boolean(image));

    // Navigation dans la galerie des photos de signalement.
    const showPreviousCyanobacteriaPhoto = () => {
        galleryScale.current = 1;

        setActiveCyanobacteriaPhotoIndex((current) =>
            current === null
                ? 0
                : (current - 1 + cyanobacteriaPhotos.length) %
                cyanobacteriaPhotos.length
        );
    };

    const showNextCyanobacteriaPhoto = () => {
        galleryScale.current = 1;

        setActiveCyanobacteriaPhotoIndex((current) =>
            current === null
                ? 0
                : (current + 1) % cyanobacteriaPhotos.length
        );
    };

    // Navigation dans la galerie des photos de signalement de chenilles.
    const showPreviousCaterpillarsPhoto = () => {
        galleryScale.current = 1;

        setActiveCaterpillarsPhotoIndex((current) =>
            current === null
                ? 0
                : (current - 1 + caterpillarsPhotos.length) %
                caterpillarsPhotos.length
        );
    };

    const showNextCaterpillarsPhoto = () => {
        galleryScale.current = 1;

        setActiveCaterpillarsPhotoIndex((current) =>
            current === null
                ? 0
                : (current + 1) % caterpillarsPhotos.length
        );
    };

    // Navigation dans la galerie classique du lieu.
    const showPreviousPhoto = () => {
        galleryScale.current = 1;

        setActivePhotoIndex((current) =>
            current === null
                ? 0
                : (current - 1 + galleryImages.length) %
                galleryImages.length
        );
    };

    const showNextPhoto = () => {
        galleryScale.current = 1;

        setActivePhotoIndex((current) =>
            current === null
                ? 0
                : (current + 1) % galleryImages.length
        );
    };

    // Ouverture des galeries avec réinitialisation du zoom.
    const openPlaceGallery = () => {
        galleryScale.current = 1;
        setActivePhotoIndex(0);
    };

    const openCyanobacteriaGallery = () => {
        galleryScale.current = 1;
        setActiveCyanobacteriaPhotoIndex(0);
    };

    const openCaterpillarsGallery = () => {
        galleryScale.current = 1;
        setActiveCaterpillarsPhotoIndex(0);
    };

    // Navigation dans les galeries avec les flèches du clavier.
    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            // Ignore les touches si l'utilisateur écrit dans un champ.
            const target = event.target as HTMLElement | null;

            if (
                target?.isContentEditable ||
                ["INPUT", "TEXTAREA", "SELECT"].includes(target?.tagName ?? "")
            ) {
                return;
            }

            // Aucune galerie ouverte : aucune action.
            if (
                activePhotoIndex === null &&
                activeCyanobacteriaPhotoIndex === null &&
                activeCaterpillarsPhotoIndex === null
            ) {
                return;
            }

            if (event.key === "ArrowLeft") {
                event.preventDefault();

                if (activePhotoIndex !== null) {
                    showPreviousPhoto();
                } else if (activeCyanobacteriaPhotoIndex !== null) {
                    showPreviousCyanobacteriaPhoto();
                } else if (activeCaterpillarsPhotoIndex !== null) {
                    showPreviousCaterpillarsPhoto();
                }
            }

            if (event.key === "ArrowRight") {
                event.preventDefault();

                if (activePhotoIndex !== null) {
                    showNextPhoto();
                } else if (activeCyanobacteriaPhotoIndex !== null) {
                    showNextCyanobacteriaPhoto();
                } else if (activeCaterpillarsPhotoIndex !== null) {
                    showNextCaterpillarsPhoto();
                }
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [
        activePhotoIndex,
        activeCyanobacteriaPhotoIndex,
        activeCaterpillarsPhotoIndex,
    ]);

    const environmentLabels: Record<PlaceEnvironmentType, string> = {
        forest: "Forêt",
        park: "Parc",
        lake: "Lac",
        pond: "Étang",
        beach: "Plage",
        vineyard: "Vignes",
        prairie: "Prairie",
        natureReserve: "Réserve naturelle",
        urban: "Urbain",
    };

    const activeEnvironmentTypes = place.environment.types.map(
        (type) => environmentLabels[type]
    );

    const activeFeatures = [
        {
            key: "shadedAreas",
            label: "Ombragé",
        },
        {
            key: "water",
            label: "Point d'eau",
        },
        {
            key: "pineTrees",
            label: "Pins",
        },
    ].filter(({ key }) =>
        place.environment.features[
        key as keyof Place["environment"]["features"]
        ] === true
    );

    // Les cyanobactéries et les chenilles sont affichées dans des bandeaux spécifiques.
    const identifiedRisks = [
        {
            key: "farmAnimals",
            label: "Animaux d'élevage",
        },
    ].filter(({ key }) =>
        place.risks[key as keyof Place["risks"]] === true
    );

    // Accès ou parking actuellement sélectionné.
    const selectedAccess = place.accesses[selectedAccessIndex];

    const selectedParking = selectedAccess?.parking;

    // Les coordonnées du parking sont prioritaires.
    // Si elles sont absentes, on utilise celles de l'accès associé.
    const hasParkingCoordinates =
        selectedParking?.latitude != null &&
        selectedParking?.longitude != null;

    const hasAccessCoordinates =
        selectedAccess?.latitude != null &&
        selectedAccess?.longitude != null;

    const destinationCoordinates = hasParkingCoordinates
        ? {
            latitude: selectedParking.latitude,
            longitude: selectedParking.longitude,
        }
        : hasAccessCoordinates
            ? {
                latitude: selectedAccess.latitude,
                longitude: selectedAccess.longitude,
            }
            : null;

    const getAccessLabel = (index: number) => {
        const access = place.accesses[index];

        if (access.parking?.name) {
            return access.parking.name;
        }

        if (access.name) {
            return access.name;
        }

        return access.parking
            ? `Parking ${index + 1}`
            : `Accès ${index + 1}`;
    };

    const handleDirections = () => {
        if (!destinationCoordinates) {
            return;
        }

        const { latitude, longitude } = destinationCoordinates;

        const googleMapsUrl =
            `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;

        window.open(googleMapsUrl, "_blank", "noopener,noreferrer");
    };

    const handleExpand = () => {
        setSheetState((current) => {
            if (isVeryLargeScreen) {
                return current === "expanded" ? "collapsed" : "expanded";
            }

            if (current === "collapsed") return "intermediate";
            if (current === "intermediate") return "expanded";

            return "collapsed";
        });
    };

    const handleSheetTouchStart = (
        event: TouchEvent<HTMLDivElement>
    ) => {
        if (event.touches.length !== 1) {
            sheetTouchStartY.current = null;
            return;
        }

        sheetTouchStartY.current = event.touches[0].clientY;
    };

    const handleSheetTouchEnd = (
        event: TouchEvent<HTMLDivElement>
    ) => {
        const startY = sheetTouchStartY.current;
        sheetTouchStartY.current = null;

        if (startY === null || !event.changedTouches[0]) {
            return;
        }

        const deltaY = event.changedTouches[0].clientY - startY;

        // Ignore les mouvements trop courts.
        if (Math.abs(deltaY) < 50) {
            return;
        }

        if (isVeryLargeScreen) {
            setSheetState(deltaY < 0 ? "expanded" : "collapsed");
            return;
        }

        if (deltaY < 0) {
            // Glissement vers le haut.
            setSheetState((current) => {
                if (current === "collapsed") return "intermediate";
                if (current === "intermediate") return "expanded";
                return "expanded";
            });
        } else {
            // Glissement vers le bas.
            setSheetState((current) => {
                if (current === "expanded") return "intermediate";
                if (current === "intermediate") return "collapsed";
                return "collapsed";
            });
        }
    };

    const handleReport = () => {
        navigate("/contact", {
            state: {
                reason: "report",
                commune: place.commune,
                placeId: place.id,
            },
        });
    };

    return (
        <>
            <section
                ref={sheetRef}
                className={`place-bottom-sheet place-bottom-sheet--${sheetState}${hasCyanobacteriaRisk
                    ? " place-bottom-sheet--cyanobacteria"
                    : ""
                    }${hasCaterpillarsRisk
                        ? " place-bottom-sheet--caterpillars"
                        : ""
                    }`}
                aria-label={`Fiche du lieu ${place.name}`}
            >
                <div
                    className="place-bottom-sheet__handle-area"
                    onTouchStart={handleSheetTouchStart}
                    onTouchEnd={handleSheetTouchEnd}
                >
                    <button
                        type="button"
                        className="place-bottom-sheet__handle"
                        onClick={handleExpand}
                        aria-label={
                            sheetState === "expanded"
                                ? "Réduire la fiche"
                                : "Agrandir la fiche"
                        }
                    >
                        {sheetState === "expanded" ? (
                            <ChevronDown size={22} />
                        ) : (
                            <ChevronUp size={22} />
                        )}
                    </button>

                    <button
                        type="button"
                        className="place-bottom-sheet__close"
                        onClick={onClose}
                        aria-label="Fermer la fiche"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="place-bottom-sheet__summary">
                    {place.images?.cover && (
                        <img
                            className="place-bottom-sheet__thumbnail"
                            src={place.images.cover}
                            alt={`Vue du lieu ${place.name}`}
                            loading="lazy"
                            decoding="async"
                        />
                    )}

                    <div className="place-bottom-sheet__heading">
                        <h2 className="place-bottom-sheet__title">
                            {place.name}
                        </h2>

                        <p className="place-bottom-sheet__location">
                            {place.commune} · {place.postalCode}
                        </p>

                        {openingStatus && (
                            <p
                                className={`place-bottom-sheet__opening-status place-bottom-sheet__opening-status--${openingStatus.status}`}
                                role="status"
                            >
                                <span
                                    className="place-bottom-sheet__opening-indicator"
                                    aria-hidden="true"
                                />
                                {openingStatus.message}
                            </p>
                        )}

                        {hasActiveAccessBan && (
                            <p
                                className="place-bottom-sheet__opening-status place-bottom-sheet__opening-status--closed"
                                role="status"
                            >
                                <span
                                    className="place-bottom-sheet__opening-indicator"
                                    aria-hidden="true"
                                />
                                Accès interdit
                            </p>
                        )}

                    </div>

                    {sheetState === "collapsed" &&
                        (hasCyanobacteriaRisk || hasCaterpillarsRisk) && (
                            <div
                                className="place-bottom-sheet__risk-indicators"
                                aria-label="Risques signalés sur ce lieu"
                            >
                                {hasCaterpillarsRisk && (
                                    <span
                                        className="place-bottom-sheet__risk-indicator"
                                        title="Risque de chenilles processionnaires"
                                        aria-label="Risque de chenilles processionnaires"
                                    >
                                        <Bug size={21} aria-hidden="true" />
                                    </span>
                                )}

                                {hasCyanobacteriaRisk && (
                                    <span
                                        className="place-bottom-sheet__risk-indicator"
                                        title="Risque de cyanobactéries"
                                        aria-label="Risque de cyanobactéries"
                                    >
                                        <Biohazard size={21} aria-hidden="true" />
                                    </span>
                                )}
                            </div>
                        )}
                </div>

                {/* Bandeaux de signalement */}

                {sheetState !== "collapsed" && hasCyanobacteriaRisk && (
                    <div className="place-bottom-sheet__cyanobacteria-alert">
                        <div className="place-bottom-sheet__cyanobacteria-alert-content">
                            <strong>
                                Risque de cyanobactéries
                            </strong>

                            {place.cyanobacteriaReport?.description && (
                                <p className="place-bottom-sheet__cyanobacteria-description">
                                    {place.cyanobacteriaReport.description}
                                </p>
                            )}

                            {place.cyanobacteriaReport?.date && (
                                <p className="place-bottom-sheet__cyanobacteria-date">
                                    Signalement fait le{" "}
                                    {new Date(
                                        `${place.cyanobacteriaReport.date}T00:00:00`
                                    ).toLocaleDateString("fr-FR")}
                                </p>
                            )}

                            {place.cyanobacteriaReport?.level === "suspected" && (
                                <span className="place-bottom-sheet__cyanobacteria-level">
                                    Suspicion signalée
                                </span>
                            )}

                            {place.cyanobacteriaReport?.level === "reported" && (
                                <span className="place-bottom-sheet__cyanobacteria-level">
                                    Risque signalé
                                </span>
                            )}
                        </div>

                        <div className="place-bottom-sheet__cyanobacteria-actions">
                            <button
                                type="button"
                                onClick={() => navigate("/alertes#cyanobacteries")}
                            >
                                En savoir +
                            </button>

                            {hasCyanobacteriaPhotos && (
                                <button
                                    type="button"
                                    onClick={openCyanobacteriaGallery}
                                >
                                    <Images size={16} aria-hidden="true" />
                                    Voir les photos
                                </button>
                            )}
                        </div>
                    </div>
                )}

                {sheetState !== "collapsed" && hasCaterpillarsRisk && (
                    <div className="place-bottom-sheet__caterpillars-alert">
                        <div className="place-bottom-sheet__caterpillars-alert-content">
                            <strong>
                                Risque de chenilles processionnaires
                            </strong>

                            {place.processionaryCaterpillarsReport?.description && (
                                <p className="place-bottom-sheet__caterpillars-description">
                                    {place.processionaryCaterpillarsReport.description}
                                </p>
                            )}

                            {place.processionaryCaterpillarsReport?.date && (
                                <p className="place-bottom-sheet__caterpillars-date">
                                    Signalement fait le{" "}
                                    {new Date(
                                        `${place.processionaryCaterpillarsReport.date}T00:00:00`
                                    ).toLocaleDateString("fr-FR")}
                                </p>
                            )}

                            {place.processionaryCaterpillarsReport?.level === "suspected" && (
                                <span className="place-bottom-sheet__caterpillars-level">
                                    Suspicion signalée
                                </span>
                            )}

                            {place.processionaryCaterpillarsReport?.level === "reported" && (
                                <span className="place-bottom-sheet__caterpillars-level">
                                    Risque signalé
                                </span>
                            )}
                        </div>

                        <div className="place-bottom-sheet__caterpillars-actions">
                            <button
                                type="button"
                                onClick={() => navigate("/alertes#chenilles-processionnaires")}
                            >
                                En savoir +
                            </button>

                            {hasCaterpillarsPhotos && (
                                <button
                                    type="button"
                                    onClick={openCaterpillarsGallery}
                                >
                                    <Images size={16} aria-hidden="true" />
                                    Voir les photos
                                </button>
                            )}
                        </div>
                    </div>
                )}

                {sheetState !== "collapsed" && (
                    <div className="place-bottom-sheet__content">
                        <p className="place-bottom-sheet__description">
                            {place.description}
                        </p>

                        <TemporaryConditionsSection
                            conditions={place.practicalInformation.temporaryConditions}
                        />

                        {galleryImages.length > 1 && (
                            <button
                                type="button"
                                className="place-bottom-sheet__gallery-trigger"
                                onClick={openPlaceGallery}
                            >
                                <Images size={18} aria-hidden="true" />
                                <span>
                                    Voir toutes les photos ({galleryImages.length})
                                </span>
                            </button>
                        )}

                        {(activeEnvironmentTypes.length > 0 ||
                            activeFeatures.length > 0) && (
                                <div className="place-bottom-sheet__badges">
                                    {activeEnvironmentTypes.map((label) => (
                                        <Badge
                                            key={label}
                                            variant="success"
                                            size="small"
                                        >
                                            {label}
                                        </Badge>
                                    ))}

                                    {activeFeatures.map(({ key, label }) => (
                                        <Badge
                                            key={key}
                                            variant="success"
                                            size="small"
                                        >
                                            {label}
                                        </Badge>
                                    ))}
                                </div>
                            )}

                        {place.accesses.length > 0 && selectedAccess && (
                            <section
                                className="place-bottom-sheet__parking"
                                aria-label="Accès et stationnements"
                            >
                                <h3 className="place-bottom-sheet__section-title">
                                    Accès et stationnements
                                </h3>

                                {place.accesses.length > 1 && (
                                    <Select
                                        label="Choisir un accès"
                                        aria-label="Choisir un accès ou un stationnement"
                                        options={place.accesses.map((_, index) => ({
                                            label: getAccessLabel(index),
                                            value: String(index),
                                        }))}
                                        value={String(selectedAccessIndex)}
                                        onChange={(event) =>
                                            setSelectedAccessIndex(
                                                Number(event.target.value)
                                            )
                                        }
                                        className="place-bottom-sheet__access-select"
                                    />
                                )}

                                <div className="place-bottom-sheet__selected-access">
                                    {selectedParking ? (
                                        <>
                                            {place.accesses.length === 1 &&
                                                selectedParking.name && (
                                                    <p className="place-bottom-sheet__parking-details">
                                                        {selectedParking.name}
                                                    </p>
                                                )}

                                            <p className="place-bottom-sheet__parking-status">
                                                <ParkingSquare
                                                    size={20}
                                                    aria-hidden="true"
                                                />

                                                <span>
                                                    {selectedParking.status === "designated"
                                                        ? "Parking aménagé"
                                                        : selectedParking.status === "not_designated"
                                                            ? "Pas de parking aménagé"
                                                            : "Statut du parking inconnu"}
                                                </span>
                                            </p>

                                            {(selectedParking.address || selectedAccess.address) && (
                                                <p className="place-bottom-sheet__parking-info">
                                                    <MapPin
                                                        size={16}
                                                        aria-hidden="true"
                                                    />
                                                    <span>
                                                        {selectedParking.address || selectedAccess.address}
                                                    </span>
                                                </p>
                                            )}

                                            {selectedParking.details && (
                                                <p className="place-bottom-sheet__parking-details">
                                                    {selectedParking.details}
                                                </p>
                                            )}
                                        </>
                                    ) : (
                                        <>
                                            {selectedAccess.name && (
                                                <p className="place-bottom-sheet__parking-status">
                                                    {selectedAccess.name}
                                                </p>
                                            )}

                                            {selectedAccess.address && (
                                                <p className="place-bottom-sheet__parking-info">
                                                    <MapPin
                                                        size={16}
                                                        aria-hidden="true"
                                                    />
                                                    <span>
                                                        {selectedAccess.address}
                                                    </span>
                                                </p>
                                            )}

                                            {selectedAccess.details && (
                                                <p className="place-bottom-sheet__parking-details">
                                                    {selectedAccess.details}
                                                </p>
                                            )}
                                        </>
                                    )}
                                </div>

                                <Button
                                    variant="primary"
                                    size="large"
                                    fullWidth
                                    className="place-bottom-sheet__directions"
                                    leftIcon={<Navigation size={19} />}
                                    onClick={handleDirections}
                                    disabled={!destinationCoordinates}
                                >
                                    S'y rendre
                                </Button>

                                {!destinationCoordinates && (
                                    <p className="place-bottom-sheet__parking-details">
                                        Coordonnées GPS non disponibles pour cet accès.
                                    </p>
                                )}
                            </section>
                        )}

                        {place.practicalInformation.regulations.dogsOnLeash === true && (
                            <Badge variant="warning" size="small">
                                Chiens attachés
                            </Badge>
                        )}

                        {place.practicalInformation.regulations.dogsProhibited === true && (
                            <Badge variant="danger" size="small">
                                Chiens interdits
                            </Badge>
                        )}

                        {identifiedRisks.length > 0 && (
                            <div className="place-bottom-sheet__badges">
                                {identifiedRisks.map(({ key, label }) => (
                                    <Badge
                                        key={key}
                                        variant="warning"
                                        size="small"
                                    >
                                        {label}
                                    </Badge>
                                ))}
                            </div>
                        )}

                        <button
                            type="button"
                            className="place-bottom-sheet__report"
                            onClick={handleReport}
                        >
                            <Flag size={17} aria-hidden="true" />
                            <span>
                                Signaler une information sur ce lieu
                            </span>
                        </button>
                    </div>
                )}
            </section>

            {/* Galerie classique du lieu avec zoom tactile. */}
            {activePhotoIndex !== null && (
                <div
                    className="place-gallery"
                    role="dialog"
                    aria-modal="true"
                    aria-label={`Galerie photos de ${place.name}`}
                >
                    <button
                        type="button"
                        className="place-gallery__close"
                        onClick={() => setActivePhotoIndex(null)}
                        aria-label="Fermer la galerie"
                    >
                        <X size={26} />
                    </button>

                    <button
                        type="button"
                        className="place-gallery__navigation place-gallery__navigation--previous"
                        onClick={showPreviousPhoto}
                        aria-label="Photo précédente"
                    >
                        <ChevronLeft size={32} />
                    </button>

                    <TransformWrapper
                        key={`place-photo-${activePhotoIndex}`}
                        initialScale={1}
                        minScale={1}
                        maxScale={4}
                        centerOnInit
                        doubleClick={{ disabled: true }}
                        onTransform={(_ref, state) => {
                            galleryScale.current = state.scale;
                        }}
                    >
                        <TransformComponent
                            wrapperClass="place-gallery__zoom-wrapper"
                            contentClass="place-gallery__zoom-content"
                        >
                            <img
                                className="place-gallery__image"
                                src={galleryImages[activePhotoIndex]}
                                alt={`${place.name} - photo ${activePhotoIndex + 1}`}
                                draggable={false}
                                onTouchStart={handleGalleryTouchStart}
                                onTouchEnd={(event) =>
                                    handleGalleryTouchEnd(
                                        event,
                                        showPreviousPhoto,
                                        showNextPhoto
                                    )
                                }
                            />
                        </TransformComponent>
                    </TransformWrapper>

                    <button
                        type="button"
                        className="place-gallery__navigation place-gallery__navigation--next"
                        onClick={showNextPhoto}
                        aria-label="Photo suivante"
                    >
                        <ChevronRight size={32} />
                    </button>

                    <p className="place-gallery__counter">
                        {activePhotoIndex + 1} / {galleryImages.length}
                    </p>
                </div>
            )}

            {/* Galerie des photos de signalement de cyanobactéries. */}
            {activeCyanobacteriaPhotoIndex !== null && (
                <div
                    className="place-gallery"
                    role="dialog"
                    aria-modal="true"
                    aria-label={`Photos du signalement de cyanobactéries à ${place.name}`}
                >
                    <button
                        type="button"
                        className="place-gallery__close"
                        onClick={() => setActiveCyanobacteriaPhotoIndex(null)}
                        aria-label="Fermer la galerie"
                    >
                        <X size={26} />
                    </button>

                    {cyanobacteriaPhotos.length > 1 && (
                        <button
                            type="button"
                            className="place-gallery__navigation place-gallery__navigation--previous"
                            onClick={showPreviousCyanobacteriaPhoto}
                            aria-label="Photo précédente"
                        >
                            <ChevronLeft size={32} />
                        </button>
                    )}

                    <TransformWrapper
                        key={`cyanobacteria-photo-${activeCyanobacteriaPhotoIndex}`}
                        initialScale={1}
                        minScale={1}
                        maxScale={4}
                        centerOnInit
                        doubleClick={{ disabled: true }}
                        onTransform={(_ref, state) => {
                            galleryScale.current = state.scale;
                        }}
                    >
                        <TransformComponent
                            wrapperClass="place-gallery__zoom-wrapper"
                            contentClass="place-gallery__zoom-content"
                        >
                            <img
                                className="place-gallery__image"
                                src={cyanobacteriaPhotos[activeCyanobacteriaPhotoIndex]}
                                alt={`Photo du signalement de cyanobactéries à ${place.name} - photo ${activeCyanobacteriaPhotoIndex + 1}`}
                                draggable={false}
                                onTouchStart={handleGalleryTouchStart}
                                onTouchEnd={(event) =>
                                    handleGalleryTouchEnd(
                                        event,
                                        showPreviousCyanobacteriaPhoto,
                                        showNextCyanobacteriaPhoto
                                    )
                                }
                            />
                        </TransformComponent>
                    </TransformWrapper>

                    {cyanobacteriaPhotos.length > 1 && (
                        <button
                            type="button"
                            className="place-gallery__navigation place-gallery__navigation--next"
                            onClick={showNextCyanobacteriaPhoto}
                            aria-label="Photo suivante"
                        >
                            <ChevronRight size={32} />
                        </button>
                    )}

                    <p className="place-gallery__counter">
                        {activeCyanobacteriaPhotoIndex + 1} / {cyanobacteriaPhotos.length}
                    </p>
                </div>
            )}

            {/* Galerie des photos de signalement de chenilles processionnaires. */}
            {activeCaterpillarsPhotoIndex !== null && (
                <div
                    className="place-gallery"
                    role="dialog"
                    aria-modal="true"
                    aria-label={`Photos du signalement de chenilles processionnaires à ${place.name}`}
                >
                    <button
                        type="button"
                        className="place-gallery__close"
                        onClick={() => setActiveCaterpillarsPhotoIndex(null)}
                        aria-label="Fermer la galerie"
                    >
                        <X size={26} />
                    </button>

                    {caterpillarsPhotos.length > 1 && (
                        <button
                            type="button"
                            className="place-gallery__navigation place-gallery__navigation--previous"
                            onClick={showPreviousCaterpillarsPhoto}
                            aria-label="Photo précédente"
                        >
                            <ChevronLeft size={32} />
                        </button>
                    )}

                    <TransformWrapper
                        key={`caterpillars-photo-${activeCaterpillarsPhotoIndex}`}
                        initialScale={1}
                        minScale={1}
                        maxScale={4}
                        centerOnInit
                        doubleClick={{ disabled: true }}
                        onTransform={(_ref, state) => {
                            galleryScale.current = state.scale;
                        }}
                    >
                        <TransformComponent
                            wrapperClass="place-gallery__zoom-wrapper"
                            contentClass="place-gallery__zoom-content"
                        >
                            <img
                                className="place-gallery__image"
                                src={caterpillarsPhotos[activeCaterpillarsPhotoIndex]}
                                alt={`Photo du signalement de chenilles processionnaires à ${place.name} - photo ${activeCaterpillarsPhotoIndex + 1}`}
                                draggable={false}
                                onTouchStart={handleGalleryTouchStart}
                                onTouchEnd={(event) =>
                                    handleGalleryTouchEnd(
                                        event,
                                        showPreviousCaterpillarsPhoto,
                                        showNextCaterpillarsPhoto
                                    )
                                }
                            />
                        </TransformComponent>
                    </TransformWrapper>

                    {caterpillarsPhotos.length > 1 && (
                        <button
                            type="button"
                            className="place-gallery__navigation place-gallery__navigation--next"
                            onClick={showNextCaterpillarsPhoto}
                            aria-label="Photo suivante"
                        >
                            <ChevronRight size={32} />
                        </button>
                    )}

                    <p className="place-gallery__counter">
                        {activeCaterpillarsPhotoIndex + 1} / {caterpillarsPhotos.length}
                    </p>
                </div>
            )}
        </>
    );
}

export default PlaceBottomSheet;
