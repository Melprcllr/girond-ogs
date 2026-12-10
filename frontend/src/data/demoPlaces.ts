
import type { Place } from "../types/Place";

/**
 * Fictitious data used solely for development purposes.
 *
 * The characteristics, regulations, and risks have not been verified.
 * The coordinates are provisional and should not be used as a reference
 * for distances or the actual location of the sites.
 */

const demoSEO = {
    title: "Lieu de démonstration | Girond’ogs",
    description:
        "Découvrez ce lieu de démonstration et ses informations pratiques pour les promenades avec votre chien.",
};

export const demoPlaces: Place[] = [
    {
        id: "lac-lacanau",
        name: "Lac de Lacanau",
        commune: "Lacanau",
        postalCode: "33680",
        description: "Un espace naturel avec forêt ombragée et point d'eau.",

        seo: demoSEO,

        location: {
            latitude: 44.988,
            longitude: -1.085,
        },

        images: {
            cover: "/images/demoPlaces/lac-lacanau.jpg",
        },

        environment: {
            types: ["forest"],
            features: {
                shadedAreas: true,
                water: true,
                pineTrees: true,
            },
        },

        accesses: [],

        practicalInformation: {
            hasOpeningHours: false,
            regulations: {
                dogsOnLeash: false,
                dogsProhibited: false,
            },
        },

        risks: {
            processionaryCaterpillars: true,
            farmAnimals: false,
            cyanobacteria: null,
        },

        sources: [],
        lastVerifiedAt: null,
    },
    {
        id: "plage-porge",
        name: "Plage du Porge",
        commune: "Le Porge",
        postalCode: "33680",
        description: "Un environnement naturel entre océan et forêt.",

        seo: demoSEO,

        location: {
            latitude: 44.988,
            longitude: -1.085,
        },

        images: {
            cover: "/images/demoPlaces/plage-porge.jpg",
        },

        environment: {
            types: ["forest", "beach"],
            features: {
                shadedAreas: false,
                water: true,
                pineTrees: null,
            },
        },

        accesses: [],

        practicalInformation: {
            hasOpeningHours: false,
            regulations: {
                dogsOnLeash: false,
                dogsProhibited: false,
            },
        },

        risks: {
            processionaryCaterpillars: false,
            farmAnimals: false,
            cyanobacteria: false,
        },

        sources: [],
        lastVerifiedAt: null,
    },
    {
        id: "vignobles-medoc",
        name: "Vignobles du Médoc",
        commune: "Pauillac",
        postalCode: "33250",
        description: "Un paysage viticole ouvert au cœur du Médoc.",

        seo: demoSEO,

        location: {
            latitude: 44.988,
            longitude: -1.085,
        },

        images: {
            cover: "/images/demoPlaces/vignobles-pauillac.jpg",
        },

        environment: {
            types: ["vineyard"],
            features: {
                shadedAreas: null,
                water: false,
                pineTrees: false,
            },
        },

        accesses: [],

        practicalInformation: {
            hasOpeningHours: false,
            regulations: {
                dogsOnLeash: false,
                dogsProhibited: false,
            },
        },

        risks: {
            processionaryCaterpillars: false,
            farmAnimals: true,
            cyanobacteria: false,
        },

        sources: [],
        lastVerifiedAt: null,
    },
    {
        id: "foret-pilat",
        name: "Forêt de démonstration",
        commune: "La Teste-de-Buch",
        postalCode: "33260",
        description: "Un environnement forestier avec de nombreuses zones ombragées.",

        seo: demoSEO,

        location: {
            latitude: 44.988,
            longitude: -1.085,
        },

        images: {
            cover: "/images/demoPlaces/foret-pilat.jpeg",
        },

        environment: {
            types: ["forest"],
            features: {
                shadedAreas: true,
                water: false,
                pineTrees: true,
            },
        },

        accesses: [],

        practicalInformation: {
            hasOpeningHours: false,
            regulations: {
                dogsOnLeash: false,
                dogsProhibited: false,
            },
        },

        risks: {
            processionaryCaterpillars: false,
            farmAnimals: false,
            cyanobacteria: false,
        },

        sources: [],
        lastVerifiedAt: null,
    },
    {
        id: "lac-hourtin",
        name: "Lac d'Hourtin",
        commune: "Hourtin",
        postalCode: "33990",
        description: "Lieu de démonstration avec un environnement naturel et des espaces boisés.",

        seo: demoSEO,

        location: {
            latitude: 45.19,
            longitude: -1.15,
        },

        images: {
            cover: "/images/demoPlaces/lac-hourtin.jpeg",
        },

        environment: {
            types: ["forest"],
            features: {
                shadedAreas: true,
                water: true,
                pineTrees: true,
            },
        },

        accesses: [],

        practicalInformation: {
            hasOpeningHours: false,
            regulations: {
                dogsOnLeash: false,
                dogsProhibited: false,
            },
        },

        risks: {
            processionaryCaterpillars: false,
            farmAnimals: false,
            cyanobacteria: null,
        },

        sources: [],
        lastVerifiedAt: null,
    },
    {
        id: "parc-bordeaux",
        name: "Parc de Bordeaux",
        commune: "Bordeaux",
        postalCode: "33000",
        description: "Lieu de démonstration situé dans un environnement urbain et végétalisé.",

        seo: demoSEO,

        location: {
            latitude: 44.85,
            longitude: -0.58,
        },

        images: {
            cover: "/images/demoPlaces/parc-de-bordeaux.jpg",
        },

        environment: {
            types: [],
            features: {
                shadedAreas: true,
                water: null,
                pineTrees: false,
            },
        },

        accesses: [],

        practicalInformation: {
            hasOpeningHours: false,
            regulations: {
                dogsOnLeash: false,
                dogsProhibited: false,
            },
        },

        risks: {
            processionaryCaterpillars: false,
            farmAnimals: false,
            cyanobacteria: false,
        },

        sources: [],
        lastVerifiedAt: null,
    },
    {
        id: "vignobles-saint-emilion",
        name: "Paysages de Saint-Émilion",
        commune: "Saint-Émilion",
        postalCode: "33330",
        description: "Lieu de démonstration au cœur d'un paysage viticole.",

        seo: demoSEO,

        location: {
            latitude: 44.89,
            longitude: -0.16,
        },

        images: {
            cover: "/images/demoPlaces/vignobles-saint-emilion.jpg",
        },

        environment: {
            types: ["vineyard"],
            features: {
                shadedAreas: false,
                water: false,
                pineTrees: false,
            },
        },

        accesses: [],

        practicalInformation: {
            hasOpeningHours: false,
            regulations: {
                dogsOnLeash: false,
                dogsProhibited: false,
            },
        },
        risks: {
            processionaryCaterpillars: false,
            farmAnimals: null,
            cyanobacteria: false,
        },

        sources: [],
        lastVerifiedAt: null,
    },
    {
        id: "domaine-blasimon",
        name: "Domaine de Blasimon",
        commune: "Blasimon",
        postalCode: "33540",
        description: "Lieu de démonstration avec des espaces naturels et un point d'eau.",

        seo: demoSEO,

        location: {
            latitude: 44.75,
            longitude: -0.08,
        },

        images: {
            cover: "/images/demoPlaces/domaine-blasimon.jpg",
        },

        environment: {
            types: ["forest"],
            features: {
                shadedAreas: true,
                water: true,
                pineTrees: false,
            },
        },

        accesses: [],

        practicalInformation: {
            hasOpeningHours: false,
            regulations: {
                dogsOnLeash: false,
                dogsProhibited: false,
            },
        },

        risks: {
            processionaryCaterpillars: false,
            farmAnimals: true,
            cyanobacteria: true,
        },

        sources: [],
        lastVerifiedAt: null,
    },
];