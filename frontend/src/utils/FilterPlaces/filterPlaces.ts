
import type { Place } from "../../types/Place";
import type { PlaceEnvironmentType } from "../../types/Place";
import { calculateDistance } from "../CalculateDistance/calculateDistance";
import type { Coordinates } from "../CalculateDistance/calculateDistance";

type EnvironmentFilter =
    | PlaceEnvironmentType
    | keyof Place["environment"]["features"];

interface FilterPlacesOptions {
    environments: EnvironmentFilter[];
    avoidPineTrees: boolean;
    risks: (keyof Place["risks"])[];
    regulations: (keyof Place["practicalInformation"]["regulations"])[];
    center?: Coordinates;
    maxDistanceKm?: number;
}

export function filterPlaces(
    places: Place[],
    filters: FilterPlacesOptions
): Place[] {
    return places.filter((place) => {
        // Les types et caractéristiques d'environnement demandés
        // doivent être confirmés.
        const matchesEnvironment = filters.environments.every(
            (environment) => {
                if (environment in place.environment.features) {
                    const feature =
                        environment as keyof Place["environment"]["features"];

                    return place.environment.features[feature] === true;
                }

                return place.environment.types.includes(
                    environment as PlaceEnvironmentType
                );
            }
        );

        // Si le filtre est activé, seuls les lieux sans pins confirmés
        // sont conservés.
        const avoidsPineTrees =
            !filters.avoidPineTrees ||
            place.environment.features.pineTrees === false;

        // Les risques sélectionnés doivent être confirmés absents.
        const avoidsRisks = filters.risks.every(
            (risk) => place.risks[risk] === false
        );

        // La réglementation demandée doit être confirmée.
        const matchesRegulations = filters.regulations.every(
            (regulation) =>
                place.practicalInformation.regulations[regulation] === true
        );

        // Le lieu doit se trouver dans le rayon sélectionné.
        const matchesDistance =
            !filters.center ||
            filters.maxDistanceKm === undefined ||
            calculateDistance(filters.center, {
                latitude: place.location.latitude,
                longitude: place.location.longitude,
            }) <= filters.maxDistanceKm;

        return (
            matchesEnvironment &&
            avoidsPineTrees &&
            avoidsRisks &&
            matchesRegulations &&
            matchesDistance
        );
    });
}
