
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

// CONDITIONS TEMPORAIRES D'ACCÈS ET ÉVÉNEMENTS

// Interdiction d'accès au public sur une période définie
export interface PlaceAccessBan {
    id: string;
    type: "access-ban";
    startDate: string; // YYYY-MM-DD
    endDate: string; // YYYY-MM-DD
    description?: string;
    source?: PlaceSource;
}

// Événement organisé sur le lieu
export interface PlaceEvent {
    id: string;
    type: "event";
    name: string;
    startDate: string; // YYYY-MM-DD
    endDate?: string; // YYYY-MM-DD si plusieurs jours
    description?: string;
    source?: PlaceSource;
}

// Fermetures exceptionnelles à des dates précises
export interface PlaceScheduledClosure {
    id: string;
    type: "scheduled-closure";
    dates: {
        date: string; // YYYY-MM-DD
        startTime?: string; // HH:mm
        endTime?: string; // HH:mm
    }[];
    reason?: string;
    source?: PlaceSource;
}

// Regroupement des trois types de conditions
export type PlaceTemporaryCondition =
    | PlaceAccessBan
    | PlaceEvent
    | PlaceScheduledClosure;

// INFORMATIONS PRATIQUES

export interface PlacePracticalInformation {
    hasOpeningHours: boolean;
    openingHours?: OpeningHoursSchedule;
    temporaryConditions?: PlaceTemporaryCondition[];

    regulations: {
        dogsOnLeash: PlaceAttribute;
        dogsProhibited: PlaceAttribute;
    };
}

// SIGNALEMENTS CYANOBACTÉRIES

export interface PlaceCyanobacteriaReport {
    level: "suspected" | "reported";
    date?: string;
    description?: string;
    photos?: string[];
}

// SIGNALEMENTS CHENILLES PROCESSIONNAIRES

export interface PlaceProcessionaryCaterpillarsReport {
    level: "suspected" | "reported";
    date?: string;
    description?: string;
    photos?: string[];
}

// RÉFÉRENCEMENT SEO

export interface PlaceSEO {
    title: string;
    description: string;
}

// LIEU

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
