
import { useEffect, useRef } from "react";
import {
    MapContainer,
    TileLayer,
    Marker,
    Popup,
    useMap,
} from "react-leaflet";
import L from "leaflet";

import type { Place } from "../../../types/Place";
import type { Town } from "../../../data/towns";

import { isPlaceUnavailable } from
    "../../../utils/TemporaryConditions/temporaryConditions";

import "./PlacesMap.scss";

interface PlacesMapProps {
    places: Place[];
    onPlaceClick: (placeId: string) => void;
    selectedPlaceId?: string | null;
    selectedTown?: Town | null;
    distance: number;
    fullScreen?: boolean;
}

interface MapControllerProps {
    selectedPlace: Place | undefined;
    selectedTown: Town | null;
    distance: number;
}

// Calcule les limites géographiques d'un rayon autour d'un point.
function getSearchBounds(
    latitude: number,
    longitude: number,
    radiusKm: number,
) {
    const latitudeOffset = radiusKm / 111.32;

    const longitudeOffset =
        radiusKm / (111.32 * Math.cos((latitude * Math.PI) / 180));

    return L.latLngBounds(
        [
            latitude - latitudeOffset,
            longitude - longitudeOffset,
        ],
        [
            latitude + latitudeOffset,
            longitude + longitudeOffset,
        ],
    );
}

// Crée une épingle personnalisée selon les risques et l'état du lieu.
function createPlaceIcon(
    isSelected: boolean,
    hasCyanobacteriaRisk: boolean,
    isUnavailable: boolean,
) {
    const color = hasCyanobacteriaRisk
        ? "#DC2626"
        : isSelected
            ? "#D98758"
            : "#315C49";

    return L.divIcon({
        className: "places-map__marker-icon",
        html: `
            <svg
                width="40"
                height="48"
                viewBox="0 0 40 48"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
            >
                <path
                    d="M20 1C9.5 1 1 9.5 1 20C1 33 20 47 20 47C20 47 39 33 39 20C39 9.5 30.5 1 20 1Z"
                    fill="${color}"
                    stroke="#FFFFFF"
                    stroke-width="2"
                />

                ${
                    isUnavailable
                        ? `
                            <circle
                                cx="20"
                                cy="20"
                                r="9"
                                fill="#FFFFFF"
                            />

                            <path
                                d="M16 16L24 24M24 16L16 24"
                                stroke="#DC2626"
                                stroke-width="3"
                                stroke-linecap="round"
                            />
                        `
                        : `
                            <circle
                                cx="20"
                                cy="20"
                                r="6"
                                fill="#FFFFFF"
                            />
                        `
                }
            </svg>
        `,
        iconSize: [40, 48],
        iconAnchor: [20, 47],
        popupAnchor: [0, -44],
    });
}

// Gère le déplacement et le zoom de la carte.
function MapController({
    selectedPlace,
    selectedTown,
    distance,
}: MapControllerProps) {
    const map = useMap();

    const previousTownId = useRef<string | null>(
        selectedTown?.id ?? null
    );

    useEffect(() => {
        const currentTownId = selectedTown?.id ?? null;

        if (
            selectedTown &&
            previousTownId.current !== currentTownId
        ) {
            map.closePopup();
            map.stop();
        }

        previousTownId.current = currentTownId;

        // Si une fiche de lieu est ouverte, on centre sur ce lieu.
        if (selectedPlace) {
            map.setView(
                [
                    selectedPlace.location.latitude,
                    selectedPlace.location.longitude,
                ],
                12,
                { animate: true }
            );

            return;
        }

        // Sinon, on adapte la carte au rayon autour de la commune.
        if (selectedTown) {
            const bounds = getSearchBounds(
                selectedTown.latitude,
                selectedTown.longitude,
                distance,
            );

            map.fitBounds(bounds, {
                padding: [40, 40],
                animate: true,
                maxZoom: 12,
            });
        }
    }, [selectedPlace, selectedTown, distance, map]);

    return null;
}

function PlacesMap({
    places,
    onPlaceClick,
    selectedPlaceId = null,
    selectedTown = null,
    distance,
    fullScreen = false,
}: PlacesMapProps) {
    const selectedPlace = places.find(
        (place) => place.id === selectedPlaceId
    );

    return (
        <div
            className={`places-map ${fullScreen ? "places-map--fullscreen" : ""
                }`}
        >
            <MapContainer
                center={[44.85, -0.57]}
                zoom={8}
                scrollWheelZoom={true}
                className="places-map__container"
                zoomControl={false}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                <MapController
                    selectedPlace={selectedPlace}
                    selectedTown={selectedTown}
                    distance={distance}
                />

                {places.map((place) => {
                    const isSelected = place.id === selectedPlaceId;

                    const isUnavailable = isPlaceUnavailable(
                        place.practicalInformation.temporaryConditions ?? [],
                        place.practicalInformation.regulations.dogsProhibited === true
                    );

                    return (
                        <Marker
                            key={place.id}
                            position={[
                                place.location.latitude,
                                place.location.longitude,
                            ]}
                            icon={createPlaceIcon(
                                isSelected,
                                place.risks.cyanobacteria === true ||
                                place.risks.processionaryCaterpillars === true,
                                isUnavailable
                            )}
                            eventHandlers={{
                                click: () => onPlaceClick(place.id),
                            }}
                        >
                            <Popup>
                                <div className="places-map__popup">
                                    <strong>{place.name}</strong>
                                    <span>{place.commune}</span>
                                </div>
                            </Popup>
                        </Marker>
                    );
                })}
            </MapContainer>
        </div>
    );
}

export default PlacesMap;
