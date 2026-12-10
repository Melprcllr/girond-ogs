
export type PlaceAttribute = boolean | null;

export interface PlaceSource {
    name: string;
    url?: string;
}

export type PlaceEnvironmentType =
    | "forest"
    | "park"
    | "lake"
    | "pond"
    | "beach"
    | "vineyard"
    | "prairie"
    | "natureReserve"
    | "urban";

export interface PlaceEnvironment {
    types: PlaceEnvironmentType[];
    features: {
        shadedAreas: PlaceAttribute;
        water: PlaceAttribute;
        pineTrees: PlaceAttribute;
    };
}

export type ParkingStatus =
    | "designated"
    | "not_designated"
    | "unknown";

export interface PlaceParking {
    name?: string;
    status: ParkingStatus;
    address?: string;
    details?: string;
    latitude?: number;
    longitude?: number;
}

export interface PlaceAccess {
    name?: string;
    address?: string;
    details?: string;
    latitude?: number;
    longitude?: number;
    parking?: PlaceParking;
}

// HORAIRES D'OUVERTURE

export type WeekDay =
    | "monday"
    | "tuesday"
    | "wednesday"
    | "thursday"
    | "friday"
    | "saturday"
    | "sunday";

export interface OpeningTimeRange {
    open: string;
    close: string;
}

export interface OpeningHoursPeriod {
    name: string;
    startDate: string;
    endDate: string;
    days: Record<WeekDay, OpeningTimeRange[]>;
}

export interface OpeningHoursSchedule {
    periods: OpeningHoursPeriod[];
}

// Informations pratiques
export interface PlacePracticalInformation {
    hasOpeningHours: boolean;
    openingHours?: OpeningHoursSchedule;

    regulations: {
        dogsOnLeash: PlaceAttribute;
        dogsProhibited: PlaceAttribute;
    };
}

export interface PlaceCyanobacteriaReport {
    level: "suspected" | "reported";
    date?: string;
    description?: string;
    photos?: string[];
}

export interface PlaceProcessionaryCaterpillarsReport {
    level: "suspected" | "reported";
    date?: string;
    description?: string;
    photos?: string[];
}

export interface PlaceSEO {
    title: string;
    description: string;
}

export interface Place {
    id: string;
    name: string;
    commune: string;
    postalCode: string;
    description: string;
    seo: PlaceSEO;

    location: {
        latitude: number;
        longitude: number;
    };

    images?: {
        cover?: string;
        gallery?: string[];
    };

    environment: PlaceEnvironment;
    accesses: PlaceAccess[];
    practicalInformation: PlacePracticalInformation;

    risks: {
        processionaryCaterpillars: PlaceAttribute;
        farmAnimals: PlaceAttribute;
        cyanobacteria: PlaceAttribute;
    };

    cyanobacteriaReport?: PlaceCyanobacteriaReport;

    processionaryCaterpillarsReport?: PlaceProcessionaryCaterpillarsReport;

    sources: PlaceSource[];
    lastVerifiedAt: string | null;
}
