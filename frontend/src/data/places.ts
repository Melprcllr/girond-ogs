
import type { Place } from "../types/Place.js";

/*
TEMPLATE TO COPY WHEN ADDING A NEW LOCATION:

{
    id: "identifiant-du-lieu",
    name: "Nom du lieu",
    commune: "Commune",
    postalCode: "Code postal",

    // Description of the location
    description: "Description du lieu.",

    seo: {
        title: "Parc du Vigean à Eysines : balade avec son chien | Girond’ogs",
        description:
            "Découvrez le parc du Vigean à Eysines pour une promenade avec votre chien. Chemins ombragés, accès et parking : retrouvez les informations pratiques sur Girond’ogs.",
    },

    // GPS COORDINATES
    // Find the coordinates of the main location on Google Maps.
    location: {
        latitude: 44.75,
        longitude: -0.65,
    },

    // Images
    images: {
        cover: "/images/places/nom-image.jpg",
        gallery: [
            "/images/places/nom-image-gallery-01.jpg",
            "/images/places/nom-image-gallery-02.jpg",
        ],
    },

    // ENVIRONMENT
    environment: {
        // Main types of environment.
        // Possible values:
        // forest, park, lake, pond, beach,
        // vineyard, prairie, natureReserve, urban
        types: ["forest", "lake"],

        // Additional environmental characteristics.
        // true = confirmed presence
        // false = confirmed absence
        // null = unknown
        features: {
            shadedAreas: true,
            water: true,
            pineTrees: null,
        },
    },

    // ACCESSES AND PARKING
    // A location can have several access points.
    accesses: [
        {
            name: "Entrée principale",
            address: "Adresse de l'accès",
            details: "Informations sur cet accès.",

            // Optional GPS coordinates for this access
            latitude: 44.75,
            longitude: -0.65,

            // Parking information associated with this access
            parking: {
                // designated = aménagé
                // not_designated = pas de parking aménagé
                // unknown = information inconnue
                status: "designated",
                address: "Adresse du parking",
                details: "Informations complémentaires.",
            },
        },
        {
            name: "Entrée secondaire",
            address: "Adresse de la seconde entrée",
            details: "Informations sur cette entrée.",

            parking: {
                status: "not_designated",
                address: "Adresse ou indication du stationnement possible",
                // Optional GPS coordinates for the parking
                    latitude: 44.75,
                    longitude: -0.65,
                details: "Stationnement possible à proximité, sans parking aménagé.",
            },
        },
    ],

    // PRACTICAL INFORMATION
    practicalInformation: {
        // Opening hours, if known
        hasOpeningHours: true,



        // Dog regulations
        regulations: {
            dogsOnLeash: true,
            dogsProhibited: false,
        },
    },

    // POTENTIAL RISKS
    risks: {
        // true = confirmed presence / known risk
        // false = confirmed absence
        // null = unknown
        processionaryCaterpillars: null,
        farmAnimals: false,
        cyanobacteria: null,
    },

    cyanobacteria: true,
    cyanobacteriaReport: {
            level: "suspected",
            date: "2026-12-01",
            description: "Présence suspectée de cyanobactéries.",
            photos: [
                "/images/reports/cyanobacteries/parc-exemple-01.jpg",
                "/images/reports/cyanobacteries/parc-exemple-02.jpg",
            ],
        },

        risks: {
    processionaryCaterpillars: true,
    // Conserve ici les autres risques déjà présents.
},

processionaryCaterpillarsReport: {
    level: "reported",
    date: "2026-12-03",
    description: "Présence de chenilles processionnaires signalée sur le site.",
    photos: [
        "/images/reports/chenilles/monalivet-chenilles-2026-12-03.png",
        "/images/reports/chenilles/monalivet-chenilles-2026-12-03_02.png",
        "/images/reports/chenilles/monalivet-chenilles-2026-12-03_03.png",
    ],
},

    // INFORMATION SOURCES
    sources: [
        {
            name: "Site officiel",
            url: "https://www.example.com",
        },
    ],

    // Date of the last verification
    lastVerifiedAt: "2026-11-27",
},
*/

// REAL PLACES CATALOGUE

export const places: Place[] = [
    // Parc du Vigean, Eysines
    {
        id: "parc-du-vigean",
        name: "Parc du Vigean",
        commune: "Eysines",
        postalCode: "33320",
        description:
            "Petit parc arboré et paisible, composé de plusieurs chemins de promenade et de zones ombragées.\n",

        seo: {
            title: "Parc du Vigean à Eysines : balade avec son chien | Girond’ogs",
            description:
                "Découvrez le parc du Vigean à Eysines pour une promenade avec votre chien. Chemins ombragés, accès et parking : retrouvez les informations pratiques sur Girond’ogs.",
        },

        location: {
            latitude: 44.88759679861753,
            longitude: -0.6306551156848857,
        },

        images: {
            cover: "/images/places/parc-du-vigean.webp",

            gallery: [
                "/images/places/parc-du-vigean-gallery-01.jpg",
                "/images/places/parc-du-vigean-gallery-02.jpg",
                "/images/places/parc-du-vigean-gallery-03.jpg",
                "/images/places/parc-du-vigean-gallery-04.jpg",
                "/images/places/parc-du-vigean-gallery-05.jpg",
                "/images/places/parc-du-vigean-gallery-06.jpg",
            ],
        },

        environment: {
            types: ["park", "forest", "prairie"],

            features: {
                shadedAreas: true,
                water: false,
                pineTrees: false,
            },
        },

        accesses: [
            {
                name: "Entrée principale",
                address: "13 rue Jean Macé, 33320 Eysines",
                details: "Entrée principale avec tourniquet à vélos",

                parking: {
                    name: "Parking principal",
                    status: "designated",
                    address: "13 rue Jean Macé, 33320 Eysines",
                    latitude: 44.887705904020095,
                    longitude: -0.6310003915988,
                    details: "Le parking donne directement sur une entrée. Ce parking dispose d'environ 10 places.",
                },
            },
        ],

        practicalInformation: {
            hasOpeningHours: true,

            openingHours: {
                periods: [
                    {
                        name: "Toute l'année",
                        startDate: "01-01",
                        endDate: "12-31",

                        days: {
                            monday: [
                                { open: "08:00", close: "20:00" },
                            ],
                            tuesday: [
                                { open: "08:00", close: "20:00" },
                            ],
                            wednesday: [
                                { open: "08:00", close: "20:00" },
                            ],
                            thursday: [
                                { open: "08:00", close: "20:00" },
                            ],
                            friday: [
                                { open: "08:00", close: "20:00" },
                            ],
                            saturday: [
                                { open: "08:00", close: "20:00" },
                            ],
                            sunday: [
                                { open: "08:00", close: "20:00" },
                            ],
                        },
                    },
                ],
            },

            regulations: {
                dogsOnLeash: true,
                dogsProhibited: false,
            },
        },

        risks: {
            processionaryCaterpillars: false,
            farmAnimals: false,
            cyanobacteria: false,
        },

        sources: [
            {
                name: "Page google",
                url: "https://www.google.com/search?sca_esv=a114e211dd5cf2fa&sxsrf=AKL5yDg9mq33yS1Lag5XYVVMJauVWzD8vA:1795779681698&q=Parc+du+Vigean&si=AE1YtOpq69kQPYJq7TIn_jext5SiMwQcb6Hqfr7QepP6tJJpj-UOgSkFfFoj0G5FfdredOZ1p8uLjMoc8rbIcaY4qzbSvVeLwprZjn6U6oJQgx_dzNvLA4aR9fJv5YG048uJ9M-ty5uI&sa=X&ved=2ahUKEwj30JbQiKiYAxX6QVcBHbGPKiUQ_coHegQIGxAB&biw=1470&bih=716&dpr=2",
            },
        ],

        lastVerifiedAt: "2026-12-01",
    },

    // Domaine du Pinsan, Eysines
    {
        id: "domaine-du-pinsan",
        name: "Domaine du Pinsan",
        commune: "Eysines",
        postalCode: "33320",
        description:
            "50 hectares d'espace naturel en plein cœur d'Eysines, dont 22 hectares de boisements. Le domaine offre de nombreux sentiers pédestres traversant les espaces boisés, des pelouses, des aires de pique-nique et des espaces de loisirs.\n\nEntre promenade à l'ombre des arbres et activités sportives, c'est un lieu agréable pour profiter d'un grand espace de verdure en ville. \n\n⚠️ Depuis le 22 janvier 2026, un arrêté municipal de la Ville d’Eysines impose de tenir les chiens en laisse sur l'ensemble du Domaine du Pinsan.\n\n",

        seo: {
            title: "Domaine du Pinsan à Eysines : balade chien | Girond’ogs",
            description:
                "Découvrez le Domaine du Pinsan à Eysines pour une balade avec votre chien. 50 hectares d'espaces naturels, de bois et de chemins, avec plusieurs accès et parkings. Chiens en laisse obligatoire.",
        },

        location: {
            latitude: 44.86991979131604,
            longitude: -0.6505061309795329,
        },

        images: {

            cover: "/images/places/domaine-du-pinsan.jpeg",

            gallery: [
                "/images/places/domaine-du-pinsan-gallery-00.jpeg",
                "/images/places/domaine-du-pinsan-gallery-01.jpg",
                "/images/places/domaine-du-pinsan-gallery-02.jpg",
                "/images/places/domaine-du-pinsan-gallery-03.jpg",
                "/images/places/domaine-du-pinsan-gallery-04.jpg",
                "/images/places/domaine-du-pinsan-gallery-05.jpg",
                "/images/places/domaine-du-pinsan-gallery-06.jpg",
                "/images/places/domaine-du-pinsan-gallery-07.jpg",
                "/images/places/domaine-du-pinsan-gallery-08.jpeg",
                "/images/places/domaine-du-pinsan-gallery-09.jpeg",
                "/images/places/domaine-du-pinsan-gallery-10.jpeg",
                "/images/places/domaine-du-pinsan-gallery-11.jpeg",
                "/images/places/domaine-du-pinsan-gallery-12.jpeg",
                "/images/places/domaine-du-pinsan-gallery-13.jpg",
                "/images/places/domaine-du-pinsan-gallery-14.jpeg",
            ],
        },

        environment: {
            types: ["forest", "park", "prairie"],
            features: {
                shadedAreas: true,
                water: false,
                pineTrees: true,
            },
        },

        accesses: [
            {
                name: "Entrée plaine",
                address: "Rue du Pinsan, 33320 Eysines",
                details: "Cette entrée donne directement accès à la plaine qui rejoint la forêt.",

                parking: {
                    name: "Parking côté plaine",
                    status: "designated",
                    address: "Rue du Pinsan, 33320 Eysines",
                    latitude: 44.87586562068503,
                    longitude: -0.6523969669405121,
                    details: "Grand parking avec pas mal de places de stationnement",
                },
            },
            {
                name: "Grand parking - entrée jeux pour enfants",
                address: "Rue du 19 mars 1962, 33320 Eysines",
                details: "Cette entrée donne directement accès à la plaine qui rejoint la forêt.",

                parking: {
                    status: "designated",
                    address: "Rue du 19 mars 1962, 33320 Eysines",
                    latitude: 44.871270556605744,
                    longitude: -0.6504488305983805,
                    details: "Grand parking avec pas mal de places de stationnement",
                },
            },
            {
                name: "Entrée forêt",
                address: "Rue de la Lande Blanche, 33320 Eysines",
                details: "Cette entrée donne directement dans la forêt.",

                parking: {
                    name: "Parking entrée forêt",
                    status: "designated",
                    address: "Rue de la Lande Blanche, 33320 Eysines",
                    latitude: 44.87691924334468,
                    longitude: -0.6566865222884918,
                    details: "Parking de taille moyenne.",
                },
            },
            {
                name: "Piscine accès forêt",
                address: "Rue du Pinsan, 33320 Eysines",
                details: "Parking de la piscine du Pinsan donnant direct accès à la forêt.",

                parking: {
                    name: "Parking Piscine accès forêt",
                    status: "designated",
                    address: "Rue du Pinsan, 33320 Eysines",
                    latitude: 44.87217895690743,
                    longitude: -0.6551184272515692,
                    details: "Très grand parking.",
                },
            },
            {
                name: "Entrée Espace de loisirs",
                address: "Avenue René Antoune, 33320 Eysines",
                details: "Parking proche de l'Espace de loisirs du Pinsan, côté terrains de sports.",

                parking: {
                    name: "Parking Espace de loisirs",
                    status: "designated",
                    address: "Avenue René Antoune, 33320 Eysines",
                    latitude: 44.87342804486338,
                    longitude: -0.6511918031523862,
                    details: "Parking de taille moyenne.",
                },
            },
            {
                name: "Salle des fêtes du Pinsan",
                address: "Rue du Pinsan, 33320 Eysines",
                details: "Parking proche de l'Espace de loisirs du Pinsan, côté terrains de sports.",

                parking: {
                    name: "Parking salle des fêtes du Pinsan",
                    status: "designated",
                    address: "Rue du Pinsan, 33320 Eysines",
                    latitude: 44.86867489492237,
                    longitude: -0.6532141861721823,
                    details: "Grand parking.",
                },
            },
        ],

        practicalInformation: {

            hasOpeningHours: false,

            regulations: {
                dogsOnLeash: true,
                dogsProhibited: false,
            },
        },

        risks: {
            processionaryCaterpillars: false,
            farmAnimals: false,
            cyanobacteria: false,
        },

        sources: [
            {
                name: "Site officiel",
                url: "https://www.eysines.fr/infos-pratiques/nature-environnement/les-parcs/le-domaine-du-pinsan/",
            },
        ],

        lastVerifiedAt: "2026-11-27",
    },

    // Gravière de Saint-Jean-d'Illac
    {
        id: "graviere-saint-jean-d-illac",
        name: "Gravière de Saint-Jean-d'Illac",
        commune: "Saint-Jean-d'Illac",
        postalCode: "33127",
        description:
            "Un espace en pleine nature agréable pour se promener au milieu des paysages boisés entre la gravière et la Jalle. \n\nLes chemins serpentent à travers la forêt et offrent une belle variété de terrains : larges pistes forestières, sentiers plus étroits, chemins sablonneux et pare-feux. Le parcours présente quelques variations de relief, avec des passages en hauteur qui permettent de prendre du recul et de profiter de jolis points de vue sur la gravière. \n\nIl est possible de faire le tour du plan d'eau, de privilégier les chemins forestiers ou de varier les parcours en alternant entre sous-bois et grands chemins dégagés. Un lieu agréable pour varier les sorties et profiter d'un environnement naturel.",

        seo: {
            title: "Gravière de Saint-Jean-d'Illac : balade chien | Girond’ogs",
            description:
                "Explorez la gravière de Saint-Jean-d'Illac avec votre chien : chemins forestiers, sentiers sablonneux et balade autour du plan d'eau. Retrouvez les accès et parkings sur Girond’ogs.",
        },

        location: {
            latitude: 44.822387305352876,
            longitude: -0.7736134532378431,
        },

        images: {
            cover: "/images/places/graviere-saint-jean-d-illac.jpg",
            gallery: [
                "/images/places/graviere-saint-jean-d-illac-gallery-01.jpg",
                "/images/places/graviere-saint-jean-d-illac-gallery-02.jpg",
                "/images/places/graviere-saint-jean-d-illac-gallery-03.jpg",
                "/images/places/graviere-saint-jean-d-illac-gallery-05.jpeg",
                "/images/places/graviere-saint-jean-d-illac-gallery-06.jpg",
                "/images/places/graviere-saint-jean-d-illac-gallery-07.jpg",
                "/images/places/graviere-saint-jean-d-illac-gallery-08.jpg",
                "/images/places/graviere-saint-jean-d-illac-gallery-09.jpg",
                "/images/places/graviere-saint-jean-d-illac-gallery-10.jpg",
                "/images/places/graviere-saint-jean-d-illac-gallery-11.jpg",
            ],
        },

        environment: {
            types: ["forest", "lake"],
            features: {
                shadedAreas: true,
                water: true,
                pineTrees: true,
            },
        },

        accesses: [
            {
                name: "Parking accès forêt",
                address: "515 rue de Chantegrive, 33127 Saint-Jean-d'Illac",
                details: "Stationnement au bout de l'impasse.",

                parking: {
                    status: "not_designated",
                    address: "515 rue de Chantegrive, 33127 Saint-Jean-d'Illac",
                    latitude: 44.814573490359805,
                    longitude: -0.7750656499562973,
                    details: "Impasse donnant sur un sentier forestier menant à la gravière.",
                },
            },
            {
                name: "Parking accès gravière",
                address: "D211, 33127 Saint-Jean-d'Illac",
                details: "Stationnement au bord de la D211.",

                parking: {
                    status: "designated",
                    address: "D211, 33127 Saint-Jean-d'Illac",
                    latitude: 44.82105351251408,
                    longitude: -0.7784309028767106,
                    details: "Petit parking donnant accès à la gravière.",
                },
            },
            {
                name: "Accès Le Pas Bougès",
                address: "1519 avenue de Bordeaux, 33127 Saint-Jean-d'Illac",
                details: "Stationnement au bord de la D211.",

                parking: {
                    status: "not_designated",
                    address: "1519 avenue de Bordeaux, 33127 Saint-Jean-d'Illac",
                    latitude: 44.810390801445,
                    longitude: -0.7629965510912556,
                    details: "Petit parking donnant accès à la gravière.",
                },
            },
        ],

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

        lastVerifiedAt: "2026-11-27",
    },

    // Bois de Tanaïs
    {
        id: "bois-de-tanais",
        name: "Bois de Tanaïs",
        commune: "Blanquefort",
        postalCode: "33290",
        description:
            "Le Bois de Tanaïs offre un bel espace de promenade composé d'une partie aménagée en parc et de nombreux chemins qui se prolongent dans les bois et les espaces environnants. \n\nAvec ses différents itinéraires et ses paysages variés, chacun peut profiter d'une balade à son rythme.\n\nSitué à proximité d'un centre équestre et de plusieurs pâtures, le bois permet également de croiser des chevaux au cours de la promenade. \n\nLe lieu est particulièrement fréquenté le week-end, avec de nombreuses familles et des propriétaires de chiens.",

        seo: {
            title: "Bois de Tanaïs à Blanquefort : balade chien | Girond’ogs",
            description:
                "Envie de promener votre chien à Blanquefort ? Découvrez le Bois de Tanaïs, entre parc aménagé, chemins forestiers et pâtures. Consultez les accès, parkings et points de vigilance sur Girond’ogs.",
        },

        location: {
            latitude: 44.92933889217298,
            longitude: -0.6560676459570883,
        },

        images: {
            cover: "/images/places/bois-de-tanais.jpg",
            gallery: [
                "/images/places/bois-de-tanais-gallery-01.jpg",
                "/images/places/bois-de-tanais-gallery-02.webp",
                "/images/places/bois-de-tanais-gallery-03.webp",
                "/images/places/bois-de-tanais-gallery-04.jpeg",
                "/images/places/bois-de-tanais-gallery-05.JPG",
                "/images/places/bois-de-tanais-gallery-06.jpg",
                "/images/places/bois-de-tanais-gallery-07.webp",
                "/images/places/bois-de-tanais-gallery-08.jpeg",
            ],
        },

        environment: {
            types: ["vineyard", "forest", "pond"],
            features: {
                shadedAreas: true,
                water: true,
                pineTrees: true,
            },
        },

        accesses: [
            {
                name: "Parking principal Tanaïs",
                address: "Avenue de Tanaïs, 33290 Blanquefort",

                parking: {
                    status: "designated",
                    address: "Avenue de Tanaïs, 33290 Blanquefort",
                    latitude: 44.929426171304776,
                    longitude: -0.6560688711743141,
                    details: "Parking principal situé à proximité de la salle de réception de Tanaïs.",
                },
            },
            {
                name: "Chemin de Tanaïs",
                address: "Chemin de Tanaïs, 33290 Blanquefort",

                parking: {
                    status: "not_designated",
                    address: "Chemin de Tanaïs, 33290 Blanquefort",
                    latitude: 44.929998019806554,
                    longitude: -0.6697204713886953,
                    details: "Stationnement côté forêt.",
                },
            },
        ],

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

        lastVerifiedAt: "2026-11-27",
    },

    // La forêt de Migelane, Martillac
    {
        id: "foret-de-migelane",
        name: "Foret Départementale de Migelane",
        commune: "Martillac",
        postalCode: "33650",
        description:
            "La forêt de Migelane est un vaste espace naturel de 268 hectares entre chemins forestiers et clairières, ses différents sentiers traversent des paysages variés. Avec quatre boucles de 1,4km à 6,5km, elle offre plusieurs possibilités de promenades, pour une sortie tranquille ou une balade plus longue avec son chien. Ce cadre naturel permet de profiter d'une balade au calme, entre sous-bois espaces plus ouverts, un des itinéraires mène aussi à une petite gravière.",

        seo: {
            title: "Forêt de Migelane à Martillac : balade chien | Girond’ogs",
            description:
                "Découvrez la forêt départementale de Migelane à Martillac pour une balade avec votre chien. 268 hectares de nature, quatre boucles de 1,4 à 6,5 km et des chemins forestiers. Accès et parking sur Girond’ogs.",
        },

        location: {
            latitude: 44.700735494262524,
            longitude: -0.5781310342481588,
        },

        images: {
            cover: "/images/places/foret-de-migelane.jpg",
            gallery: [
                "/images/places/foret-de-migelane-gallery-00.jpeg",
                "/images/places/foret-de-migelane-gallery-01.webp",
                "/images/places/foret-de-migelane-gallery-02.webp",
                "/images/places/foret-de-migelane-gallery-03.webp",
                "/images/places/foret-de-migelane-gallery-04.webp",
                "/images/places/foret-de-migelane-gallery-05.webp",
                "/images/places/foret-de-migelane-gallery-06.webp",
                "/images/places/foret-de-migelane-gallery-07.webp",
                "/images/places/foret-de-migelane-gallery-08.webp",
                "/images/places/foret-de-migelane-gallery-09.webp",
                "/images/places/foret-de-migelane-gallery-10.webp",
                "/images/places/foret-de-migelane-gallery-11.webp",
                "/images/places/foret-de-migelane-gallery-12.webp",
                "/images/places/foret-de-migelane-gallery-13.webp",
                "/images/places/foret-de-migelane-gallery-14.webp",
                "/images/places/foret-de-migelane-gallery-15.webp",
                "/images/places/foret-de-migelane-gallery-16.webp",
                "/images/places/foret-de-migelane-gallery-17.webp",
                "/images/places/foret-de-migelane-gallery-18.webp",
                "/images/places/foret-de-migelane-gallery-19.jpeg",
            ],
        },
        environment: {
            types: ["forest", "lake"],
            features: {
                shadedAreas: true,
                water: true,
                pineTrees: true,
            },
        },
        accesses: [
            {
                name: "Parking entrée Migelane",
                address: "D111, 33650 Martillac",

                parking: {
                    status: "designated",
                    address: "D111, 33650 Martillac",
                    latitude: 44.700567130227554,
                    longitude: -0.578339857692486,
                    details: "Parking principal situé au bord de la Départementale, entrée directe de la forêt.",
                },
            },
        ],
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
        lastVerifiedAt: "2026-11-05",
    },

    // Le Bourgailh, Pessac
    {
        id: "le-bourgailh",
        name: "Le Bourgailh",
        commune: "Pessac",
        postalCode: "33600",
        description:
            "La forêt du Bourgailh est un vaste espace naturel de 110 hectares situé à Pessac, qui offre un cadre agréable pour les promenades au cœur de la nature. \nComposée de différents espaces paysagers, elle propose une belle diversité de décors entre chemins forestiers, allées aménagées et zones plus ouvertes. \nIl y a plusieurs chemins permettant de varier les itinéraires. Au fil de la balade, on découvre différents aménagements en bois, des passerelles et plusieurs belvédères qui offrent des points de vue sur la forêt et ses paysages. \nTrès fréquentée par les familles, les promeneurs et les sportifs, notamment le week-end, la forêt du Bourgailh permet de profiter d'une grande diversité d'activités dans un environnement boisé, à proximité de la ville.",

        seo: {
            title: "Forêt du Bourgailh à Pessac : balade chien | Girond’ogs",
            description:
                "Promenez votre chien dans la forêt du Bourgailh à Pessac, un espace naturel de 110 hectares entre chemins boisés, passerelles et belvédères. Retrouvez les accès et parkings. Chiens en laisse.",
        },

        location: {
            latitude: 44.802499053248134,
            longitude: -0.6886524770721357,
        },

        images: {
            cover: "/images/places/foret-du-bourgailh.webp",
            gallery: [
                "/images/places/foret-du-bourgailh-gallery-00.jpeg",
                "/images/places/foret-du-bourgailh-gallery-01.webp",
                "/images/places/foret-du-bourgailh-gallery-02.webp",
                "/images/places/foret-du-bourgailh-gallery-03.webp",
                "/images/places/foret-du-bourgailh-gallery-04.webp",
                "/images/places/foret-du-bourgailh-gallery-05.webp",
                "/images/places/foret-du-bourgailh-gallery-06.webp",
                "/images/places/foret-du-bourgailh-gallery-07.webp",
                "/images/places/foret-du-bourgailh-gallery-08.webp",
                "/images/places/foret-du-bourgailh-gallery-09.webp",
                "/images/places/foret-du-bourgailh-gallery-10.webp",
                "/images/places/foret-du-bourgailh-gallery-11.webp",
                "/images/places/foret-du-bourgailh-gallery-12.webp",
                "/images/places/foret-du-bourgailh-gallery-13.jpg",
                "/images/places/foret-du-bourgailh-gallery-14.jpeg",
                "/images/places/foret-du-bourgailh-gallery-15.jpg",
                "/images/places/foret-du-bourgailh-gallery-16.jpg",
                "/images/places/foret-du-bourgailh-gallery-17.webp",
                "/images/places/foret-du-bourgailh-gallery-18.webp",
                "/images/places/foret-du-bourgailh-gallery-19.webp",
                "/images/places/foret-du-bourgailh-gallery-20.webp",
                "/images/places/foret-du-bourgailh-gallery-21.jpg",
                "/images/places/foret-du-bourgailh-gallery-22.jpg",
                "/images/places/foret-du-bourgailh-gallery-23.jpg",
                "/images/places/foret-du-bourgailh-gallery-24.jpg",
            ],
        },

        environment: {
            types: ["forest", "lake", "park"],
            features: {
                shadedAreas: true,
                water: true,
                pineTrees: true,
            },
        },

        accesses: [
            {
                name: "Entrée principale",
                address: "160 avenue de Beutre, 33600 Pessac",
                details: "Cette entrée donne directement accès aux chemins vers les équipements sportifs et jeux, et vers la plaine avec le grand belvédère.",

                parking: {
                    status: "designated",
                    address: "160 avenue de Beutre, 33600 Pessac",
                    latitude: 44.8028440673192,
                    longitude: -0.6886160091093463,
                    details: "Parking principal donnant accès au grand belvédère.",
                },
            },
            {
                name: "Bourgailh côté bassin de rétention des eaux",
                address: "Rue du Château du Bourgailh, 33600 Pessac",
                details: "Ce stationnement donne directement sur une plaine ou bassin d'eaux quand il est rempli.",

                parking: {
                    status: "designated",
                    address: "Rue du Château du Bourgailh, 33600 Pessac",
                    latitude: 44.80718107609285,
                    longitude: -0.668109171897809,
                    details: "Bourgailh côté bassin de rétention des eaux.",
                },
            },
        ],

        practicalInformation: {

            hasOpeningHours: false,

            regulations: {
                dogsOnLeash: true,
                dogsProhibited: false,
            },
        },

        risks: {
            processionaryCaterpillars: false,
            farmAnimals: false,
            cyanobacteria: false,
        },
        sources: [],

        lastVerifiedAt: "2026-11-27",
    },

    // Mussonville, Bègles
    {
        id: "mussonville",
        name: "Mussonville",
        commune: "Bègles",
        postalCode: "33130",
        description:
            "Le parc de Mussonville est un vaste espace naturel situé à Bègles, facilement accessible en tram. \nIl offre un cadre agréable pour les promenades, entre espaces boisés, plaines et cours d'eau. \nC'est un parc fréquenté, en fonction de l'horaire, on peut y croiser de nombreux congénères. La partie située du côté de l'entrée tram est davantage aménagée et les chiens doivent être attachés. Dans la partie forêt, les chiens sont tolérés détachés toujours en partageant l'espace avec les autres usagers.",

        seo: {
            title: "Parc de Mussonville à Bègles : balade chien | Girond’ogs",
            description:
                "Découvrez le parc de Mussonville à Bègles pour une promenade avec votre chien, entre bois, plaines et cours d'eau. Retrouvez les différents accès et parkings ainsi que les règles concernant la laisse.",
        },

        location: {
            latitude: 44.79305657456625,
            longitude: -0.5603066463739168,
        },

        images: {
            cover: "/images/places/mussonville.webp",
            gallery: [
                "/images/places/mussonville-gallery-01.webp",
                "/images/places/mussonville-gallery-02.webp",
                "/images/places/mussonville-gallery-03.webp",
                "/images/places/mussonville-gallery-04.webp",
                "/images/places/mussonville-gallery-05.JPG",
                "/images/places/mussonville-gallery-06.webp",
                "/images/places/mussonville-gallery-07.webp",
                "/images/places/mussonville-gallery-08.webp",
                "/images/places/mussonville-gallery-09.webp",
                "/images/places/mussonville-gallery-10.webp",
                "/images/places/mussonville-gallery-11.webp",
                "/images/places/mussonville-gallery-12.webp",
                "/images/places/mussonville-gallery-13.webp",
                "/images/places/mussonville-gallery-14.webp",
                "/images/places/mussonville-gallery-15.webp",
                "/images/places/mussonville-gallery-16.webp",
                "/images/places/mussonville-gallery-17.webp",
                "/images/places/mussonville-gallery-18.webp",
                "/images/places/mussonville-gallery-19.webp",
                "/images/places/mussonville-gallery-20.webp",
                "/images/places/mussonville-gallery-21.webp",
                "/images/places/mussonville-gallery-22.webp",
                "/images/places/mussonville-gallery-23.webp",
                "/images/places/mussonville-gallery-24.jpeg",
            ],
        },

        environment: {
            types: ["forest", "park"],
            features: {
                shadedAreas: true,
                water: true,
                pineTrees: false,
            },
        },

        accesses: [
            {
                name: "Stationnement proche tram",
                address: "Allée Philippe Delestre, 33130 Bègles",
                details: "Entrée côté parc de Mussonville.",

                parking: {
                    status: "not_designated",
                    address: "Allée Philippe Delestre, 33130 Bègles",
                    latitude: 44.79232186864605,
                    longitude: -0.5605965532118601,
                    details: "Entrée côté tram dans la partie Parc",
                },
            },
            {
                name: "Stationnement forêt",
                address: "Rue des deux Esteys, 33130 Bègles",
                details: "Entrée côté parc de Mussonville.",

                parking: {
                    status: "not_designated",
                    address: "Rue des deux Esteys, 33130 Bègles",
                    latitude: 44.7887539128154,
                    longitude: -0.5634659797934118,
                    details: "Stationnement au bout d'une impasse donnant accès aux sentiers côté forêt.",
                },
            },
            {
                name: "Petit parking entre parc et forêt",
                address: "Rue Dilly Prolongée, 33130 Bègles",
                details: "Entrée qui rejoint le chemin entre le parc et la forêt.",

                parking: {
                    status: "designated",
                    address: "Rue Dilly Prolongée, 33130 Bègles",
                    latitude: 44.79491916294973,
                    longitude: -0.5548240831131267,
                    details: "Petit parking au bout d'une impasse.",
                },
            },
        ],

        practicalInformation: {

            hasOpeningHours: false,

            regulations: {
                dogsOnLeash: true,
                dogsProhibited: false,
            },
        },

        risks: {
            processionaryCaterpillars: false,
            farmAnimals: false,
            cyanobacteria: false,
        },

        sources: [],

        lastVerifiedAt: "2026-11-27",
    },

    // Gravières bleues, Arsac
    {
        id: "gravieres-bleues-arsac",
        name: "Gravières bleues",
        commune: "Arsac",
        postalCode: "33460",
        description:
            "Les Gravières bleues d'Arsac offrent un cadre agréable de divers chemins forestiers, sous-bois et plans d'eau. \n\n Une multitude d'itinéraires permet de varier les promenades, en alternant passages ombragés en forêt et chemins ouverts avec une vue dégagée. Les sentiers sablonneux sont agréables à parcourir et permettent de profiter d'une sortie au calme, au cœur des paysages du Médoc.",

        seo: {
            title: "Gravières bleues à Arsac : balade chien en Gironde | Girond’ogs",
            description:
                "Découvrez les Gravières bleues à Arsac pour une balade avec votre chien. Explorez les chemins forestiers, les sentiers sablonneux et les abords des plans d'eau. Retrouvez les accès et parkings sur Girond’ogs.",
        },

        location: {
            latitude: 45.00585955330243,
            longitude: -0.7051969263276138,
        },

        images: {
            cover: "/images/places/gravieres-bleues-arsac.webp",
            gallery: [
                "/images/places/gravieres-bleues-arsac-gallery-01.webp",
                "/images/places/gravieres-bleues-arsac-gallery-02.webp",
                "/images/places/gravieres-bleues-arsac-gallery-03.jpeg",
                "/images/places/gravieres-bleues-arsac-gallery-04.jpg",
                "/images/places/gravieres-bleues-arsac-gallery-05.webp",
                "/images/places/gravieres-bleues-arsac-gallery-06.webp",
                "/images/places/gravieres-bleues-arsac-gallery-07.jpeg",
                "/images/places/gravieres-bleues-arsac-gallery-08.jpg",
                "/images/places/gravieres-bleues-arsac-gallery-09.jpeg",
                "/images/places/gravieres-bleues-arsac-gallery-10.jpg",
                "/images/places/gravieres-bleues-arsac-gallery-11.jpg",
                "/images/places/gravieres-bleues-arsac-gallery-12.jpeg",
                "/images/places/gravieres-bleues-arsac-gallery-13.webp",
                "/images/places/gravieres-bleues-arsac-gallery-14.webp",
                "/images/places/gravieres-bleues-arsac-gallery-15.jpeg",
                "/images/places/gravieres-bleues-arsac-gallery-16.jpg",
                "/images/places/gravieres-bleues-arsac-gallery-17.jpg",
            ],
        },

        environment: {
            types: ["lake", "forest", "vineyard"],
            features: {
                shadedAreas: true,
                water: true,
                pineTrees: true,
            },
        },

        accesses: [
            {
                name: "Entrée Chemin du Pin",
                address: "Allée du Luquet, 33460 Arsac",
                details: "Chemin du Pin traversant les différentes gravières.",

                parking: {
                    status: "not_designated",
                    address: "Allée du Luquet, 33460 Arsac",
                    latitude: 45.00689404536713,
                    longitude: -0.6901347810862454,
                    details: "Plusieurs accès possibles, attention à bien respecter les panneaux. \n✖ entrée interdite du côté de la D208",
                },
            },
            {
                name: "Entrée sentier petite gravière",
                address: "Allée du Luquet, 33460 Arsac",
                details: "Stationnement donnant accès à la petite gravière ou à une partie vignes.",

                parking: {
                    status: "not_designated",
                    address: "Allée du Luquet, 33460 Arsac",
                    latitude: 45.011234470779435,
                    longitude: -0.6882644607301349,
                    details: "Accès côté petite gravière ou vignes.",
                },
            },
        ],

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

        lastVerifiedAt: "2026-11-27",
    },

    // Les Sources, Cestas
    {
        id: "les-sources-cestas",
        name: "Les Sources Ferrugineuses",
        commune: "Cestas",
        postalCode: "33610",
        description:
            "Les Sources de Cestas proposent un riche environnement boisé : les chemins traversent des sous-bois et longent de petits cours d'eau. \n\nLe secteur permet de profiter d'une balade au calme et à l'ombre des arbres, particulièrement appréciable pendant les journées chaudes. Plusieurs chemins permettent de parcourir les espaces naturels et de prolonger la sortie dans les bois environnants.",

        seo: {
            title: "Les Sources Ferrugineuses à Cestas : balade chien | Girond’ogs",
            description:
                "Envie d'une promenade avec votre chien à Cestas ? Découvrez les Sources Ferrugineuses et leurs chemins ombragés entre sous-bois et petits cours d'eau. Consultez les différents accès et parkings sur Girond’ogs.",
        },

        location: {
            latitude: 44.75855122588211,
            longitude: -0.7076077673152797,
        },

        images: {
            cover: "/images/places/les-sources-cestas.jpeg",
            gallery: [
                "/images/places/les-sources-cestas-gallery-01.jpg",
                "/images/places/les-sources-cestas-gallery-02.JPG",
                "/images/places/les-sources-cestas-gallery-03.webp",
                "/images/places/les-sources-cestas-gallery-04.webp",
                "/images/places/les-sources-cestas-gallery-05.jpeg",
                "/images/places/les-sources-cestas-gallery-06.webp",
                "/images/places/les-sources-cestas-gallery-07.webp",
                "/images/places/les-sources-cestas-gallery-08.webp",
                "/images/places/les-sources-cestas-gallery-09.webp",
                "/images/places/les-sources-cestas-gallery-10.webp",
                "/images/places/les-sources-cestas-gallery-11.webp",
                "/images/places/les-sources-cestas-gallery-12.webp",
                "/images/places/les-sources-cestas-gallery-13.webp",
                "/images/places/les-sources-cestas-gallery-14.jpeg",
                "/images/places/les-sources-cestas-gallery-15.webp",
                "/images/places/les-sources-cestas-gallery-16.jpg",
                "/images/places/les-sources-cestas-gallery-17.jpeg",
                "/images/places/les-sources-cestas-gallery-18.jpeg",
            ],
        },

        environment: {
            types: ["forest", "prairie"],
            features: {
                shadedAreas: true,
                water: true,
                pineTrees: true,
            },
        },

        accesses: [
            {
                name: "Parking des Sources",
                address: "Route de Sources, 33610 Cestas",
                details: "Grand Parking au niveau de la salle des fêtes.",

                parking: {
                    status: "designated",
                    address: "Route des Sources, 33610 Cestas",
                    latitude: 44.75884079555513,
                    longitude: -0.7071151885806081,
                    details: "Départ au niveau du ruisseau des Sources.",
                },
            },
            {
                name: "Fontanelles",
                address: "6 chemin des Fontanelles, 33610 Cestas",
                details: "Bord de route entre les deux forêts.",

                parking: {
                    status: "not_designated",
                    address: "6 chemin des Fontanelles, 33610 Cestas",
                    latitude: 44.754734810312236,
                    longitude: -0.710742701918193,
                    details: "Stationnement au niveau du bâtiment abandonné avec la possibilité de rejoindre la forêt communale de Cestas côté Sources ou Fontannelles.",
                },
            },
            {
                name: "Plan d'eau des Sources",
                address: "27 chemin du Petit Trianon, 33610 Cestas",
                details: "Mini parking en bord de route donnant sur le plan d'eau des Sources.",

                parking: {
                    status: "not_designated",
                    address: "27 chemin du Petit Trianon, 33610 Cestas",
                    latitude: 44.75526985822353,
                    longitude: -0.6979281010596049,
                    details: "Possibilité de partir du plan d'eau des Sources au niveau du Chemin du petit Trianon ou encore au 6 chemin des Fontanelles au niveau du bâtiment abandonné avec la possibilité de rejoindre la forêt communale de Cestas côté les Sources ou les Fontannelles.",
                },
            },
        ],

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

        lastVerifiedAt: "2026-11-27",
    },

    // Domaine de la Burthe, Floirac
    {
        id: "la-burthe",
        name: "Domaine de la Burthe",
        commune: "Floirac",
        postalCode: "33270",
        description:
            "Le Domaine de la Burthe offre des chemins majoritairement boisées sur les hauteurs de la rive droite. \n\nLe domaine possède plusieurs itinéraires et un parcours santé qui permettent de varier les sorties. C'est un lieu fréquenté par les promeneurs et les sportifs notamment pour les trails. \n\nPrésence d'un centre équestre et de chevaux dans des prés. \n\n 200m D+ et attention les chemins peuvent être glissants et boueux.",

        seo: {
            title: "Domaine de la Burthe à Floirac : balade chien | Girond’ogs",
            description:
                "Découvrez le Domaine de la Burthe à Floirac pour une balade avec votre chien sur les hauteurs de la rive droite. Chemins boisés, parcours vallonnés et présence de chevaux : préparez votre sortie avec les informations pratiques de Girond’ogs.",
        },

        location: {
            latitude: 44.8332229494398,
            longitude: -0.504595704044235,
        },

        images: {
            cover: "/images/places/la-burthe.png",
            gallery: [
                "/images/places/la-burthe-gallery-01.png",
                "/images/places/la-burthe-gallery-02.webp",
                "/images/places/la-burthe-gallery-03.jpg",
                "/images/places/la-burthe-gallery-04.jpg",
                "/images/places/la-burthe-gallery-05.webp",
                "/images/places/la-burthe-gallery-06.webp",
                "/images/places/la-burthe-gallery-07.webp",
                "/images/places/la-burthe-gallery-08.webp",
                "/images/places/la-burthe-gallery-09.webp",
                "/images/places/la-burthe-gallery-10.webp",
                "/images/places/la-burthe-gallery-11.webp",
                "/images/places/la-burthe-gallery-12.webp",
                "/images/places/la-burthe-gallery-13.webp",
                "/images/places/la-burthe-gallery-14.webp",
                "/images/places/la-burthe-gallery-15.webp",
                "/images/places/la-burthe-gallery-16.webp",
                "/images/places/la-burthe-gallery-17.webp",
                "/images/places/la-burthe-gallery-18.webp",
            ],
        },

        environment: {
            types: ["forest", "prairie"],
            features: {
                shadedAreas: true,
                water: true,
                pineTrees: false,
            },
        },

        accesses: [
            {
                name: "Parking installations sportives",
                address: "Domaine de la Burthe, 33270 Floirac",
                details: "Cette entrée donne  directement accès aux chemins forestiers.",

                parking: {
                    status: "designated",
                    address: "Domaine de la Burthe, 33270 Floirac",
                    latitude: 44.83347456803038,
                    longitude: -0.5042778529698673,
                    details: "Grand parking principal au milieu des installations sportives.",
                },
            },
        ],

        practicalInformation: {

            hasOpeningHours: false,

            regulations: {
                dogsOnLeash: true,
                dogsProhibited: false,
            },
        },

        risks: {
            processionaryCaterpillars: false,
            farmAnimals: true,
            cyanobacteria: false,
        },

        sources: [],

        lastVerifiedAt: "2026-11-27",
    },

    // Monsalut, Cestas
    {
        id: "monsalut",
        name: "Monsalut",
        commune: "Cestas",
        postalCode: "33610",
        description:
            "Le parc de Monsalut est un espace naturel spacieux apprécié pour ses deux étangs et ses chemins de promenade. Les deux étangs amènent une forte activité de pêche, l'espace doit être partagé. Sur ce lieu on trouve des sous-bois ombragés, des étendues vertes et des chemins le long des plans d'eau. \n\nUne boucle permet de faire le tour des étangs entre plaine et forêt, avec la possibilité de prolonger les chemins forestiers environnants en direction des Sources.",

        seo: {
            title: "Parc de Monsalut à Cestas : balade chien | Girond’ogs",
            description:
                "Promenez votre chien au parc de Monsalut à Cestas, entre deux étangs, sous-bois ombragés et chemins forestiers. Découvrez les différents accès et parkings pour organiser votre balade sur Girond’ogs.",
        },

        location: {
            latitude: 44.76497522365304,
            longitude: -0.7030696117474455,
        },

        images: {
            cover: "/images/places/monsalut.jpg",
            gallery: [
                "/images/places/monsalut-gallery-01.jpeg",
                "/images/places/monsalut-gallery-02.webp",
                "/images/places/monsalut-gallery-03.jpg",
                "/images/places/monsalut-gallery-04.webp",
                "/images/places/monsalut-gallery-05.jpg",
                "/images/places/monsalut-gallery-06.jpg",
                "/images/places/monsalut-gallery-07.jpeg",
                // "/images/places/monsalut-gallery-08.webp",
                "/images/places/monsalut-gallery-09.webp",
                "/images/places/monsalut-gallery-10.webp",
            ],
        },

        environment: {
            types: ["forest", "prairie", "lake"],
            features: {
                shadedAreas: true,
                water: true,
                pineTrees: true,
            },
        },

        accesses: [
            {
                name: "Entrée Chemin des Étangs",
                address: "Chemin de lou Labat, 33610 Cestas",
                details: "Cette entrée traverse la forêt jusqu'aux gravières.",

                parking: {
                    status: "designated",
                    address: "Chemin du lou Labat, 33610 Cestas",
                    latitude: 44.767524142492206,
                    longitude: -0.7039440316745297,
                    details: "En plus du parking on peut se garer le long de la route au 24 Chem. de Caussat ou encore au 136 Chem. des Sources",
                },
            },
            {
                name: "Entrée Chemin de Caussat",
                address: "7 Chemin de Caussat, 33610 Cestas",
                details: "Stationnement le long de la route, accès forêt avant de rejoindre les gravières.",

                parking: {
                    status: "not_designated",
                    address: "Chemin du lou Labat, 33610 Cestas",
                    latitude: 44.7631077695415,
                    longitude: -0.6965786799781739,
                    details: "Stationnement le long de la route, accès forêt avant de rejoindre les gravières.",
                },
            },
            {
                name: "Entrée côté Sources",
                address: "136 Chemin des Sources, 33610 Cestas",
                details: "Petit parking de terre blanche le long du Chemin des Sources.",

                parking: {
                    status: "designated",
                    address: "136 Chemin des Sources, 33610 Cestas",
                    latitude: 44.761142686526185,
                    longitude: -0.7057518719250135,
                    details: "Petit parking de terre blanche le long du Chemin des Sources.",
                },
            },
        ],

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

        lastVerifiedAt: "2026-11-22",
    },

    // Paloumey, Ludon-Médoc
    {
        id: "paloumey",
        name: "Étang de Paloumey",
        commune: "Ludon-Médoc",
        postalCode: "33290",
        description:
            "L'étang de Paloumey est une ancienne gravière devenue un espace naturel de promenade et de pêche à Ludon-Médoc. Entouré de bosquets et de végétation, il offre un cadre agréable au bord de l'eau et dans une petite forêt. \n\nLa signalisation sur place indique que les chiens doivent impérativement être attachés et l'accès à l'eau leur est interdit.",

        seo: {
            title: "Étang de Paloumey à Ludon-Médoc : balade chien | Girond’ogs",
            description:
                "Découvrez l'étang de Paloumey à Ludon-Médoc pour une promenade avec votre chien entre plan d'eau et petits espaces boisés. Attention, les chiens doivent être tenus en laisse et l'accès à l'eau leur est interdit. Accès et parkings sur Girond’ogs.",
        },

        location: {
            latitude: 44.984275458780544,
            longitude: -0.6251403105983353,
        },

        images: {
            cover: "/images/places/paloumey.webp",
            gallery: [
                "/images/places/paloumey-gallery-01.webp",
                "/images/places/paloumey-gallery-02.webp",
                "/images/places/paloumey-gallery-03.webp",
                "/images/places/paloumey-gallery-04.webp",
                "/images/places/paloumey-gallery-05.webp",
                "/images/places/paloumey-gallery-06.webp",
                "/images/places/paloumey-gallery-07.jpeg",
                "/images/places/paloumey-gallery-08.jpeg",
                "/images/places/paloumey-gallery-09.webp",
                "/images/places/paloumey-gallery-10.webp",
                "/images/places/paloumey-gallery-11.webp",
                "/images/places/paloumey-gallery-12.webp",
                "/images/places/paloumey-gallery-13.webp",
                "/images/places/paloumey-gallery-14.webp",
                "/images/places/paloumey-gallery-15.webp",
                "/images/places/paloumey-gallery-16.webp",
                "/images/places/paloumey-gallery-17.webp",
                "/images/places/paloumey-gallery-18.webp",
                "/images/places/paloumey-gallery-19.webp",
                "/images/places/paloumey-gallery-20.webp",
                "/images/places/paloumey-gallery-21.webp",
                "/images/places/paloumey-gallery-22.webp",
                "/images/places/paloumey-gallery-23.webp",
                "/images/places/paloumey-gallery-24.jpg",
                "/images/places/paloumey-gallery-25.jpg",
                "/images/places/paloumey-gallery-26.jpeg",
            ],
        },

        environment: {
            types: ["vineyard", "forest", "lake", "prairie"],
            features: {
                shadedAreas: true,
                water: true,
                pineTrees: true,
            },
        },

        accesses: [
            {
                name: "Entrée principale de Paloumey",
                address: "Rue du Pinsan, 33320 Eysines",
                details: "En face du Poney Club de Paloumey, parking principal.",

                parking: {
                    status: "designated",
                    address: "En face du Poney Club de Paloumey, 33290 Ludon-Médoc",
                    latitude: 44.98422515327344,
                    longitude: -0.6250687230897901,
                    details: "Le parking principal donne accès à l'étang et sinon il y a un parking au niveau de la crèche, rue de la Longua, avec un accès direct à la forêt.",
                },
            },
            {
                name: "Parking crèche (accès forêt)",
                address: "rue de la Longua, Paloumey, 33290 Ludon-Médoc",
                details: "Au niveau de la Crèche des Petits Bouchons donne un accès direct à la forêt.",

                parking: {
                    status: "designated",
                    address: "rue de la Longua, Paloumey, 33290 Ludon-Médoc",
                    latitude: 44.98611497437125,
                    longitude: -0.6302976849150389,
                    details: "Ce parking donne un accès direct à la forêt.",
                },
            },
        ],

        practicalInformation: {

            hasOpeningHours: false,

            regulations: {
                dogsOnLeash: true,
                dogsProhibited: false,
            },
        },

        risks: {
            processionaryCaterpillars: false,
            farmAnimals: true,
            cyanobacteria: false,
        },

        sources: [],

        lastVerifiedAt: "2026-11-27",
    },

    // La forêt du Taillan, Le Taillan-Médoc
    {
        id: "foret-du-taillan",
        name: "Forêt du Taillan",
        commune: "Le Taillan-Médoc",
        postalCode: "33320",
        description:
            "La forêt du Taillan offre un vaste réseau d'allées permettant de profiter d'une promenade au calme entre petits sentiers et plus larges chemins sabloneux.",

        seo: {
            title: "Forêt du Taillan au Taillan-Médoc : balade chien | Girond’ogs",
            description:
                "À la recherche d'une forêt où promener votre chien près de Bordeaux ? Découvrez la forêt du Taillan et ses nombreux chemins, entre petits sentiers et larges pistes sablonneuses. Retrouvez les différents accès et parkings sur Girond’ogs.",
        },

        location: {
            latitude: 44.91547179116187,
            longitude: -0.7017470966410057,
        },

        images: {
            cover: "/images/places/foret-du-taillan.webp",
            gallery: [
                "/images/places/foret-du-taillan-gallery-01.png",
                "/images/places/foret-du-taillan-gallery-02.jpeg",
                "/images/places/foret-du-taillan-gallery-03.webp",
                "/images/places/foret-du-taillan-gallery-04.webp",
                "/images/places/foret-du-taillan-gallery-05.jpeg",
                "/images/places/foret-du-taillan-gallery-06.png",
            ],
        },

        environment: {
            types: ["forest"],
            features: {
                shadedAreas: true,
                water: false,
                pineTrees: true,
            },
        },

        accesses: [
            {
                name: "Parking chemin de Pradigna",
                address: "160 chemin du Pradigna, 33320 Le Taillan-Médoc",
                details: "Petit parking donnant sur la forêt.",

                parking: {
                    status: "designated",
                    address: "160 chemin du Pradigna, 33320 Le Taillan-Médoc",
                    latitude: 44.907898782248324,
                    longitude: -0.6980130292946214,
                    details: "Petit parking donnant sur la forêt.",
                },
            },
            {
                name: "Parking chemin du Foin",
                address: "Chemin du Foin, 33320 Le Taillan-Médoc",
                details: "Parking en bord de route donnant sur les sentiers sableux de la forêt d'un côté ou de l'autre.",

                parking: {
                    status: "designated",
                    address: "Chemin du Foin, 33320 Le Taillan-Médoc",
                    latitude: 44.92259437133778,
                    longitude: -0.6998030171949763,
                    details: "Parking en bord de route donnant sur les sentiers sableux de la forêt d'un côté ou de l'autre.",
                },
            },
            {
                name: "Parking entrée Allée des Fleurs",
                address: "2 Allée des Fleurs, 33320 Le Taillan-Médoc",
                details: "Entrée forêt au bout d'un parking de terre blanche.",

                parking: {
                    status: "designated",
                    address: "2 Allée des Fleurs, 33320 Le Taillan-Médoc",
                    latitude: 44.91708718843905,
                    longitude: -0.6846748379708909,
                    details: "Entrée forêt au bout d'un parking de terre blanche.",
                },
            },
        ],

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

        lastVerifiedAt: "2026-11-28",
    },

    // Plaine des Biges, Saint-Médard-en-Jalles
    {
        id: "plaine-des-biges",
        name: "La Plaine des Biges",
        commune: "Saint-Médard-en-Jalles",
        postalCode: "33160",
        description:
            "La plaine des Biges est un coin de nature agréable entre espaces ouverts, chemins boisés et abords de la Jalle. Les sentiers permettent de profiter d'une balade dans un environnement verdoyant, avec quelques passages ombragés et une ambiance paisible loin des grands axes. Le secteur se prête aussi bien à une petite sortie qu'à une promenade plus longue en suivant les chemins qui longent le cours d'eau.",

        seo: {
            title: "Plaine des Biges à Saint-Médard-en-Jalles : balade chien | Girond’ogs",
            description:
                "Découvrez la Plaine des Biges à Saint-Médard-en-Jalles pour une balade avec votre chien. Profitez d'un environnement verdoyant entre espaces ouverts, chemins boisés et abords de la Jalle. Accès et parking disponibles sur Girond’ogs.",
        },

        location: {
            latitude: 44.887110425164614,
            longitude: -0.7465048812103997,
        },

        images: {
            cover: "/images/places/plaine-des-biges.jpg",
            gallery: [
                "/images/places/plaine-des-biges-gallery-00.jpg",
                "/images/places/plaine-des-biges-gallery-02.jpeg",
                "/images/places/plaine-des-biges-gallery-03.jpg",
                "/images/places/plaine-des-biges-gallery-04.jpeg",
                "/images/places/plaine-des-biges-gallery-05.jpg",
                "/images/places/plaine-des-biges-gallery-06.jpeg",
                "/images/places/plaine-des-biges-gallery-07.webp",
                "/images/places/plaine-des-biges-gallery-08.jpg",
                "/images/places/plaine-des-biges-gallery-09.webp",
                "/images/places/plaine-des-biges-gallery-10.jpg",
                "/images/places/plaine-des-biges-gallery-11.webp",
                "/images/places/plaine-des-biges-gallery-12.webp",
                "/images/places/plaine-des-biges-gallery-13.jpg",
                "/images/places/plaine-des-biges-gallery-14.webp",
                "/images/places/plaine-des-biges-gallery-15.jpg",
                "/images/places/plaine-des-biges-gallery-16.jpg",
                "/images/places/plaine-des-biges-gallery-17.jpg",
                "/images/places/plaine-des-biges-gallery-18.jpg",
                "/images/places/plaine-des-biges-gallery-19.jpg",
                "/images/places/plaine-des-biges-gallery-20.jpg",
                "/images/places/plaine-des-biges-gallery-21.jpg",
                "/images/places/plaine-des-biges-gallery-22.jpg",
            ],
        },

        environment: {
            types: ["forest"],
            features: {
                shadedAreas: true,
                water: true,
                pineTrees: true,
            },
        },

        accesses: [
            {
                name: "Entrée terrains de sports",
                address: "Allée Jules Védrines, 33160 Saint-Médard-en-Jalles",
                details: "Grand parking face aux terrains de sport donnant accès à différents sentiers.",

                parking: {
                    status: "designated",
                    address: "Allée Jules Védrines, 33160 Saint-Médard-en-Jalles",
                    latitude: 44.886684437655006,
                    longitude: -0.7479763424762422,
                    details: "Grand parking face aux terrains de sport donnant accès à différents sentiers.",
                },
            },
        ],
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

        lastVerifiedAt: "2026-11-27",
    },

    // Lagune de Berlotte, Saint-Médard-en-Jalles
    {
        id: "lagune-de-berlotte",
        name: "Lagune de Berlotte",
        commune: "Saint-Médard-en-Jalles",
        postalCode: "33160",
        description:
            "La lagune de Berlotte est un petit espace naturel typique des Landes girondines qui offre un cadre paisible au cœur de la nature. \n\nCes longs et larges sentiers forestiers permettent une vue dégagée dans ce lieu peu fréquenté. \n\nAttention à respecter la tranquilité des animaux de ferme.",

        seo: {
            title: "Lagune de Berlotte à Saint-Médard-en-Jalles : balade chien | Girond’ogs",
            description:
                "Explorez la Lagune de Berlotte à Saint-Médard-en-Jalles avec votre chien. Découvrez ses longues allées forestières et son cadre naturel paisible. Des animaux de ferme sont présents à proximité : retrouvez les points de vigilance et l'accès sur Girond’ogs.",
        },

        location: {
            latitude: 44.90168281044878,
            longitude: -0.7689815854203713,
        },

        images: {
            cover: "/images/places/lagune-de-berlotte.jpeg",
            gallery: [
                "/images/places/lagune-de-berlotte-gallery-01.jpg",
                "/images/places/lagune-de-berlotte-gallery-02.jpeg",
                "/images/places/lagune-de-berlotte-gallery-03.jpeg",
                "/images/places/lagune-de-berlotte-gallery-04.webp",
                "/images/places/lagune-de-berlotte-gallery-05.jpg",
                "/images/places/lagune-de-berlotte-gallery-06.jpg",
                "/images/places/lagune-de-berlotte-gallery-07.jpg",
                "/images/places/lagune-de-berlotte-gallery-08.jpg",
                "/images/places/lagune-de-berlotte-gallery-09.jpg",
            ],
        },

        environment: {
            types: ["forest"],
            features: {
                shadedAreas: true,
                water: false,
                pineTrees: true,
            },
        },

        accesses: [
            {
                name: "Entrée enclos animaux",
                address: "Rue Bernard Palissy, 33160 Saint-Médard-en-Jalles",
                details: "Parking le long de l'enclos des animaux de ferme, donnant accès à différents itinéraires.",

                parking: {
                    status: "designated",
                    address: "Rue Bernard Palissy, 33160 Saint-Médard-en-Jalles",
                    latitude: 44.90085156001,
                    longitude: -0.7699727700113709,
                    details: "Parking le long de l'enclos des animaux de ferme, donnant accès à différents itinéraires.",
                },
            },
        ],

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

        lastVerifiedAt: "2026-11-27",
    },

    // Parc Floral - La Réserve écologique des Barails, Bordeaux
    {
        id: "parc-floral",
        name: "Réserve Écologique des Barails",
        commune: "Bordeaux",
        postalCode: "33300",
        description:
            "La Réserve écologique des Barails, premier parc naturel et agricole de la Métropole, est issue de la fusion du parc floral et du Bois de Bordeaux. S’étendant au nord du quartier Bordeaux maritime, cette réserve naturelle s'étendant sur 6 000 hectares est un véritable refuge pour la biodiversité. \n\nDans le respect de cet espace naturel préservé les chiens doivent être attachés. \n\nLa réserve se compose d'un bois, de prairies, de zones humides et de plans d'eaux. \n\nOn peut observer des animaux présents dans les espaces d'écopâturage et souvent des vaches au niveau du parking.",

        seo: {
            title: "Réserve écologique des Barails à Bordeaux : balade chien | Girond’ogs",
            description:
                "Découvrez la Réserve écologique des Barails à Bordeaux pour une promenade avec votre chien entre bois, prairies et zones humides. Un espace naturel préservé où les chiens doivent être tenus en laisse. Retrouvez les entrées et parkings sur Girond’ogs.",
        },

        location: {
            latitude: 44.90401772082344,
            longitude: -0.5611762138302415,
        },

        images: {
            cover: "/images/places/parc-floral.webp",
            gallery: [
                "/images/places/parc-floral-gallery-00.jpeg",
                "/images/places/parc-floral-gallery-01.webp",
                "/images/places/parc-floral-gallery-02.webp",
                "/images/places/parc-floral-gallery-03.webp",
                "/images/places/parc-floral-gallery-04.webp",
                "/images/places/parc-floral-gallery-05.webp",
                "/images/places/parc-floral-gallery-06.webp",
                "/images/places/parc-floral-gallery-07.webp",
                "/images/places/parc-floral-gallery-08.webp",
                "/images/places/parc-floral-gallery-09.webp",
                "/images/places/parc-floral-gallery-10.webp",
                "/images/places/parc-floral-gallery-11.webp",
                "/images/places/parc-floral-gallery-12.webp",
                "/images/places/parc-floral-gallery-13.webp",
                "/images/places/parc-floral-gallery-14.webp",
                "/images/places/parc-floral-gallery-15.webp",
                "/images/places/parc-floral-gallery-16.webp",
                "/images/places/parc-floral-gallery-17.webp",
                "/images/places/parc-floral-gallery-18.webp",
                "/images/places/parc-floral-gallery-19.webp",
                "/images/places/parc-floral-gallery-20.webp",
                "/images/places/parc-floral-gallery-21.webp",
                "/images/places/parc-floral-gallery-22.webp",
                "/images/places/parc-floral-gallery-23.webp",
                "/images/places/parc-floral-gallery-24.webp",
                "/images/places/parc-floral-gallery-25.webp",
                "/images/places/parc-floral-gallery-26.jpeg",
            ],
        },

        environment: {
            types: ["forest", "prairie", "natureReserve"],
            features: {
                shadedAreas: true,
                water: true,
                pineTrees: false,
            },
        },

        accesses: [
            {
                name: "Entrée Barail/Floralie",
                address: "Avenue du Golf, 33300 Bordeaux",
                details: "Entrée Parc Floral avant la fusion avec le Bois de Bordeaux.",

                parking: {
                    status: "designated",
                    address: "Avenue du Golf, 33300 Bordeaux",
                    latitude: 44.906615055483435,
                    longitude: -0.5660364941566538,
                    details: "Entrée Parc Floral avant la fusion avec le Bois de Bordeaux.",
                },
            },
            {
                name: "Entrée Bois de Bordeaux",
                address: "Allée du Bois, 33300 Bordeaux",
                details: "Entrée côté Bois de Bordeaux avant la fusion avec le Parc Floral.",

                parking: {
                    status: "designated",
                    address: "Allée du Bois, 33300 Bordeaux",
                    latitude: 44.90221985031748,
                    longitude: -0.5794740846197846,
                    details: "Entrée côté Bois de Bordeaux avant la fusion avec le Parc Floral.",
                },
            },
            {
                name: "Entrée Stade",
                address: "Cours Jules Ladoumègue, 33300 Bordeaux",
                details: "Lors des matchs ou événements au stade l'entrée sud peut être fermée au profit de l'entrée nord.",

                parking: {
                    status: "not_designated",
                    address: "Cours Jules Ladoumègue, 33300 Bordeaux",
                    latitude: 44.89788064696402,
                    longitude: -0.5722742747255157,
                    details: "Lors des matchs ou événements au stade l'entrée sud peut être fermée au profit de l'entrée nord.",
                },
            },
        ],

        practicalInformation: {

            hasOpeningHours: true,

            openingHours: {
                periods: [
                    {
                        name: "Vacances d'hiver",
                        startDate: "02-15",
                        endDate: "03-01",

                        days: {
                            monday: [
                                { open: "08:30", close: "18:30" },
                            ],
                            tuesday: [
                                { open: "08:30", close: "18:30" },
                            ],
                            wednesday: [
                                { open: "08:30", close: "18:30" },
                            ],
                            thursday: [
                                { open: "08:30", close: "18:30" },
                            ],
                            friday: [
                                { open: "08:30", close: "18:30" },
                            ],
                            saturday: [
                                { open: "08:30", close: "18:30" },
                            ],
                            sunday: [
                                { open: "08:30", close: "18:30" },
                            ],
                        },
                    },
                    {
                        name: "Mois de Mars",
                        startDate: "03-02",
                        endDate: "03-25",

                        days: {
                            monday: [
                                { open: "08:30", close: "19:00" },
                            ],
                            tuesday: [
                                { open: "08:30", close: "19:00" },
                            ],
                            wednesday: [
                                { open: "08:30", close: "19:00" },
                            ],
                            thursday: [
                                { open: "08:30", close: "19:00" },
                            ],
                            friday: [
                                { open: "08:30", close: "19:00" },
                            ],
                            saturday: [
                                { open: "08:30", close: "19:00" },
                            ],
                            sunday: [
                                { open: "08:30", close: "19:00" },
                            ],
                        },
                    },
                    {
                        name: "Mois d'Avril'",
                        startDate: "03-26",
                        endDate: "04-15",

                        days: {
                            monday: [
                                { open: "08:30", close: "20:30" },
                            ],
                            tuesday: [
                                { open: "08:30", close: "20:30" },
                            ],
                            wednesday: [
                                { open: "08:30", close: "20:30" },
                            ],
                            thursday: [
                                { open: "08:30", close: "20:30" },
                            ],
                            friday: [
                                { open: "08:30", close: "20:30" },
                            ],
                            saturday: [
                                { open: "08:30", close: "20:30" },
                            ],
                            sunday: [
                                { open: "08:30", close: "20:30" },
                            ],
                        },
                    },
                    {
                        name: "Été'",
                        startDate: "04-16",
                        endDate: "09-15",

                        days: {
                            monday: [
                                { open: "08:30", close: "21:00" },
                            ],
                            tuesday: [
                                { open: "08:30", close: "21:00" },
                            ],
                            wednesday: [
                                { open: "08:30", close: "21:00" },
                            ],
                            thursday: [
                                { open: "08:30", close: "21:00" },
                            ],
                            friday: [
                                { open: "08:30", close: "21:00" },
                            ],
                            saturday: [
                                { open: "08:30", close: "21:00" },
                            ],
                            sunday: [
                                { open: "08:30", close: "21:00" },
                            ],
                        },
                    },
                    {
                        name: "Automne'",
                        startDate: "09-16",
                        endDate: "10-31",

                        days: {
                            monday: [
                                { open: "08:30", close: "20:00" },
                            ],
                            tuesday: [
                                { open: "08:30", close: "20:00" },
                            ],
                            wednesday: [
                                { open: "08:30", close: "20:00" },
                            ],
                            thursday: [
                                { open: "08:30", close: "20:00" },
                            ],
                            friday: [
                                { open: "08:30", close: "20:00" },
                            ],
                            saturday: [
                                { open: "08:30", close: "20:00" },
                            ],
                            sunday: [
                                { open: "08:30", close: "20:00" },
                            ],
                        },
                    },
                    {
                        name: "Hiver'",
                        startDate: "11-01",
                        endDate: "02-14",

                        days: {
                            monday: [
                                { open: "08:30", close: "18:00" },
                            ],
                            tuesday: [
                                { open: "08:30", close: "18:00" },
                            ],
                            wednesday: [
                                { open: "08:30", close: "18:00" },
                            ],
                            thursday: [
                                { open: "08:30", close: "18:00" },
                            ],
                            friday: [
                                { open: "08:30", close: "18:00" },
                            ],
                            saturday: [
                                { open: "08:30", close: "18:00" },
                            ],
                            sunday: [
                                { open: "08:30", close: "18:00" },
                            ],
                        },
                    },
                ],
            },

            regulations: {
                dogsOnLeash: true,
                dogsProhibited: false,
            },
        },

        risks: {
            processionaryCaterpillars: false,
            farmAnimals: true,
            cyanobacteria: false,
        },

        sources: [],

        lastVerifiedAt: "2026-11-23",
    },

    // Domaine de Certes et Graveyron, Audenge
    {
        id: "domaine-de-certes",
        name: "Domaine de Certes et Graveyron",
        commune: "Audenge",
        postalCode: "33980",
        description:
            "Le Domaine de Certes est un magnifique espace naturel du Bassin d'Arcachon, proposant plusieurs circuits de promenade au milieu des paysages de marais, de prairies humides et de bassins. \n\nLes chemins et les digues sont exposés au soleil et traversent une faune particulièrement riche, notamment de nombreux oiseaux. \n\nPlusieurs itinéraires permettent de profiter du domaine à son rythme, dans un environnement calme et dépaysant. Une belle sortie nature, la signalisation indique que les chiens doivent être attachés, il faut aussi veiller à rester sur les chemins et à ne pas déranger les animaux sauvages.",

        seo: {
            title: "Domaine de Certes à Audenge : balade chien sur le Bassin | Girond’ogs",
            description:
                "Découvrez le Domaine de Certes et Graveyron à Audenge pour une promenade avec votre chien sur le Bassin d'Arcachon. Parcourez les digues, les marais et les paysages naturels du domaine. Chiens en laisse obligatoire : retrouvez les accès et parkings sur Girond’ogs.",
        },

        location: {
            latitude: 44.6926673927193,
            longitude: -1.0219753187686735,
        },

        images: {
            cover: "/images/places/domaine-de-certes.webp",
            gallery: [
                "/images/places/domaine-de-certes-gallery-00.webp",
                "/images/places/domaine-de-certes-gallery-01.webp",
                "/images/places/domaine-de-certes-gallery-02.jpg",
                "/images/places/domaine-de-certes-gallery-03.webp",
                "/images/places/domaine-de-certes-gallery-04.webp",
                "/images/places/domaine-de-certes-gallery-05.webp",
                "/images/places/domaine-de-certes-gallery-06.webp",
                "/images/places/domaine-de-certes-gallery-07.webp",
                "/images/places/domaine-de-certes-gallery-08.jpg",
                "/images/places/domaine-de-certes-gallery-09.jpg",
                "/images/places/domaine-de-certes-gallery-10.jpg",
                "/images/places/domaine-de-certes-gallery-11.jpg",
            ],
        },

        environment: {
            types: ["beach", "pond"],
            features: {
                shadedAreas: false,
                water: true,
                pineTrees: false,
            },
        },

        accesses: [
            {
                name: "Parking au départ du Château de Certes",
                address: "47 Avenue de Certes, 33980 Audenge",
                details: "Grand parking pour l'entrée principale du Domaine de Certes au départ du Château de Certes.",

                parking: {
                    status: "designated",
                    address: "47 Avenue de Certes, 33980 Audenge",
                    latitude: 44.69211851526973,
                    longitude: -1.023270246803241,
                    details: "Grand parking pour l'entrée principale du Domaine de Certes au départ du Château de Certes.",
                },
            },
            {
                name: "Bassin de baignade d'Audenge",
                address: "Rue du port, 33980 Audenge",
                details: "Nombreuses places de stationnement au niveau du Port d'Audenge.",

                parking: {
                    status: "not_designated",
                    address: "Rue du port, 33980 Audenge",
                    latitude: 44.67977309377113,
                    longitude: -1.019479997789219,
                    details: "Nombreuses places de stationnement au niveau du Port d'Audenge.",
                },
            },
            {
                name: "Sentier du littoral, Lanton",
                address: "Route de la plage, 33138 Lanton",
                details: "Grand parking proche du bassin de baignade et du sentier du littoral à Lantan. ⚠️ Hauteur parking 2m20.",

                parking: {
                    status: "designated",
                    address: "47 Avenue de Certes, 33138 Lanton",
                    latitude: 44.70001675229022,
                    longitude: -1.0428004010418672,
                    details: "Grand parking proche du bassin de baignade et du sentier du littoral à Lantan. ⚠️ Hauteur parking 2m20.",
                },
            },
        ],

        practicalInformation: {

            hasOpeningHours: false,

            regulations: {
                dogsOnLeash: true,
                dogsProhibited: false,
            },
        },

        risks: {
            processionaryCaterpillars: false,
            farmAnimals: true,
            cyanobacteria: false,
        },

        sources: [],

        lastVerifiedAt: "2026-11-27",
    },

    // Citadelle de Blaye, Blaye
    {
        id: "citadelle-de-blaye",
        name: "Citadelle de Blaye",
        commune: "Blaye",
        postalCode: "33390",
        description:
            "La Citadelle de Blaye offre un cadre original pour une promenade au cœur d'un ensemble historique dominant l'estuaire de la Gironde. On peut flâner dans les ruelles pavées, découvrir les remparts et profiter de beaux panoramas sur l'estuaire et les paysages environnants. La balade permet d'associer découverte du patrimoine et sortie en plein air, avec plusieurs espaces ouverts à parcourir librement. Le site est fréquenté par divers visiteurs et comprend des passages pavés comme une sortie semi-urbaine. \n\nLa Citadelle est accessible toute l'année, 24h/24 pour la promenade sur le site et les remparts.",

        seo: {
            title: "Citadelle de Blaye : promenade avec son chien en Gironde | Girond’ogs",
            description:
                "Envie d'une balade originale avec votre chien en Gironde ? Découvrez la Citadelle de Blaye, ses ruelles pavées, ses remparts et ses panoramas sur l'estuaire. Retrouvez les accès et les informations pratiques pour préparer votre visite sur Girond’ogs.",
        },

        location: {
            latitude: 45.12941491034799,
            longitude: -0.666099145727996,
        },

        images: {
            cover: "/images/places/citadelle-de-blaye.jpg",
            gallery: [
                "/images/places/citadelle-de-blaye-gallery-00.webp",
                "/images/places/citadelle-de-blaye-gallery-01.webp",
                "/images/places/citadelle-de-blaye-gallery-02.webp",
                "/images/places/citadelle-de-blaye-gallery-03.webp",
                "/images/places/citadelle-de-blaye-gallery-04.webp",
                "/images/places/citadelle-de-blaye-gallery-05.webp",
                "/images/places/citadelle-de-blaye-gallery-06.webp",
                "/images/places/citadelle-de-blaye-gallery-07.webp",
                "/images/places/citadelle-de-blaye-gallery-08.webp",
                "/images/places/citadelle-de-blaye-gallery-09.webp",
                "/images/places/citadelle-de-blaye-gallery-10.webp",
                "/images/places/citadelle-de-blaye-gallery-11.webp",
                "/images/places/citadelle-de-blaye-gallery-12.webp",
                "/images/places/citadelle-de-blaye-gallery-13.webp",
                "/images/places/citadelle-de-blaye-gallery-14.jpeg",
                "/images/places/citadelle-de-blaye-gallery-15.webp",
                "/images/places/citadelle-de-blaye-gallery-16.webp",
                "/images/places/citadelle-de-blaye-gallery-17.webp",
                "/images/places/citadelle-de-blaye-gallery-18.webp",
                "/images/places/citadelle-de-blaye-gallery-19.webp",
                "/images/places/citadelle-de-blaye-gallery-20.webp",
                "/images/places/citadelle-de-blaye-gallery-21.webp",
                "/images/places/citadelle-de-blaye-gallery-22.jpg",
                "/images/places/citadelle-de-blaye-gallery-23.jpg",
                "/images/places/citadelle-de-blaye-gallery-24.jpeg",
                "/images/places/citadelle-de-blaye-gallery-25.jpeg",
                "/images/places/citadelle-de-blaye-gallery-26.jpeg",
                "/images/places/citadelle-de-blaye-gallery-27.jpeg",
                "/images/places/citadelle-de-blaye-gallery-28.jpeg",
                "/images/places/citadelle-de-blaye-gallery-29.jpeg",
                "/images/places/citadelle-de-blaye-gallery-30.jpeg",
            ],
        },

        environment: {
            types: ["urban", "prairie"],
            features: {
                shadedAreas: false,
                water: false,
                pineTrees: false,
            },
        },

        accesses: [
            {
                name: "Entrée Porte principale",
                address: "D669, 33390 Blaye",
                details: "Parking face à la porte principale et tout le long de la Citadelle.",

                parking: {
                    status: "designated",
                    address: "D669, 33390 Blaye",
                    latitude: 45.12658640677804,
                    longitude: -0.6641925305118919,
                    details: "Parking face à la porte principale et tout le long de la Citadelle.",
                },
            },
            {
                name: "Entrée Porte Royale",
                address: "6 chemin de la Porte Royale, 33390 Blaye",
                details: "Parking d'une autre entrée de la Citadelle.",

                parking: {
                    status: "designated",
                    address: "6 chemin de la Porte Royale, 33390 Blaye",
                    latitude: 45.130853762738546,
                    longitude: -0.6642504416350932,
                    details: "Parking d'une autre entrée de la Citadelle.",
                },
            },
        ],

        practicalInformation: {

            hasOpeningHours: false,

            regulations: {
                dogsOnLeash: true,
                dogsProhibited: false,
            },
        },

        risks: {
            processionaryCaterpillars: false,
            farmAnimals: false,
            cyanobacteria: false,
        },

        sources: [],

        lastVerifiedAt: "2026-11-27",
    },

    // Bois du Bouscat, Le Bouscat
    {
        id: "bois-du-bouscat",
        name: "Bois du Bouscat",
        commune: "Le Bouscat",
        postalCode: "33310",
        description:
            "Espace boisé urbain avec des sentiers aménagés, des sous-bois, une clairière, et quelques installations artistiques. On peut profiter d'une balade à travers le bois, la boucle pédestre autour de l’hippodrome est interdite aux chiens même attachés (post Facebook ville du Bouscat du 21/11/26).",

        seo: {
            title: "Bois du Bouscat : balade avec son chien au Bouscat | Girond’ogs",
            description:
                "Découvrez le Bois du Bouscat pour une promenade avec votre chien. Sentiers boisés, zones ombragées et accès pratiques. Attention, certains secteurs sont interdits aux chiens.",
        },

        location: {
            latitude: 44.87372657077126,
            longitude: -0.6205383084633089,
        },

        images: {
            cover: "/images/places/bois-du-bouscat.webp",
            gallery: [
                "/images/places/bois-du-bouscat-gallery-00.webp",
                "/images/places/bois-du-bouscat-gallery-01.webp",
                "/images/places/bois-du-bouscat-gallery-02.webp",
                "/images/places/bois-du-bouscat-gallery-03.webp",
                "/images/places/bois-du-bouscat-gallery-04.webp",
                "/images/places/bois-du-bouscat-gallery-05.webp",
                "/images/places/bois-du-bouscat-gallery-06.webp",
                "/images/places/bois-du-bouscat-gallery-07.webp",
                "/images/places/bois-du-bouscat-gallery-08.webp",
                "/images/places/bois-du-bouscat-gallery-09.webp",
                "/images/places/bois-du-bouscat-gallery-10.webp",
                "/images/places/bois-du-bouscat-gallery-11.webp",
                "/images/places/bois-du-bouscat-gallery-12.webp",
                "/images/places/bois-du-bouscat-gallery-13.webp",
                "/images/places/bois-du-bouscat-gallery-14.webp",
                "/images/places/bois-du-bouscat-gallery-15.webp",
                "/images/places/bois-du-bouscat-gallery-16.webp",
                "/images/places/bois-du-bouscat-gallery-17.webp",
                "/images/places/bois-du-bouscat-gallery-18.webp",
                "/images/places/bois-du-bouscat-gallery-19.webp",
                "/images/places/bois-du-bouscat-gallery-20.webp",
            ],
        },

        environment: {
            types: ["park", "forest"],
            features: {
                shadedAreas: true,
                water: false,
                pineTrees: false,
            },
        },

        accesses: [
            {
                name: "Entrée Lyautey",
                address: "Boulevard du Maréchal Lyautey, 33310 Le Bouscat",
                details: "Entrée principale depuis la Résidence Lyautey.",

                parking: {
                    status: "not_designated",
                    address: "Boulevard du Maréchal Lyautey, 33310 Le Bouscat",
                    latitude: 44.87343590514696,
                    longitude: -0.6193468102032218,
                    details: "Entrée principale depuis la Résidence Lyautey.",
                },
            },
            {
                name: "Entrée Passage Peseou - Hippodrome Sud",
                address: "Boulevard du Maréchal Lyautey, 33310 Le Bouscat",
                details: "Stationnement le long de la route pour accéder au parc par l'une des entrées piétonnes, côté Hippodrome.",

                parking: {
                    status: "not_designated",
                    address: "Boulevard du Maréchal Lyautey, 33310 Le Bouscat",
                    latitude: 44.86959661379084,
                    longitude: -0.6202241342472101,
                    details: "Stationnement le long de la route pour accéder au parc par l'une des entrées piétonnes, côté Hippodrome.",
                },
            },
            {
                name: "Entrée Hippodrome Nord-  arrêt tram",
                address: "Avenue de l'Hippodrome, 33310 Le Bouscat",
                details: "Accès piéton (arrivée en tram arrêt Hippodrome) ou stationnement dans les rues à proximité.",

                parking: {
                    status: "not_designated",
                    address: "Avenue de l'Hippodrome, 33310 Le Bouscat",
                    latitude: 44.87493642013444,
                    longitude: -0.6268082831005666,
                    details: "Accès piéton (arrivée en tram arrêt Hippodrome) ou stationnement dans les rues à proximité.",
                },
            },
        ],
        practicalInformation: {

            hasOpeningHours: true,

            openingHours: {
                periods: [
                    {
                        name: "Automne-Hiver",
                        startDate: "10-16",
                        endDate: "03-31",

                        days: {
                            monday: [
                                { open: "08:00", close: "18:30" },
                            ],
                            tuesday: [
                                { open: "08:00", close: "18:30" },
                            ],
                            wednesday: [
                                { open: "08:00", close: "18:30" },
                            ],
                            thursday: [
                                { open: "08:00", close: "18:30" },
                            ],
                            friday: [
                                { open: "08:00", close: "18:30" },
                            ],
                            saturday: [
                                { open: "08:00", close: "18:30" },
                            ],
                            sunday: [
                                { open: "08:00", close: "18:30" },
                            ],
                        },
                    },
                    {
                        name: "Automne-Hiver",
                        startDate: "04-01",
                        endDate: "09-30",

                        days: {
                            monday: [
                                { open: "08:00", close: "20:00" },
                            ],
                            tuesday: [
                                { open: "08:00", close: "20:00" },
                            ],
                            wednesday: [
                                { open: "08:00", close: "20:00" },
                            ],
                            thursday: [
                                { open: "08:00", close: "20:00" },
                            ],
                            friday: [
                                { open: "08:00", close: "20:00" },
                            ],
                            saturday: [
                                { open: "08:00", close: "20:00" },
                            ],
                            sunday: [
                                { open: "08:00", close: "20:00" },
                            ],
                        },
                    },
                    {
                        name: "Mois d'Octobre",
                        startDate: "10-01",
                        endDate: "10-15",

                        days: {
                            monday: [
                                { open: "08:00", close: "19:00" },
                            ],
                            tuesday: [
                                { open: "08:00", close: "19:00" },
                            ],
                            wednesday: [
                                { open: "08:00", close: "19:00" },
                            ],
                            thursday: [
                                { open: "08:00", close: "19:00" },
                            ],
                            friday: [
                                { open: "08:00", close: "19:00" },
                            ],
                            saturday: [
                                { open: "08:00", close: "19:00" },
                            ],
                            sunday: [
                                { open: "08:00", close: "19:00" },
                            ],
                        },
                    },
                ],
            },

            regulations: {
                dogsOnLeash: true,
                dogsProhibited: false,
            },
        },

        risks: {
            processionaryCaterpillars: false,
            farmAnimals: false,
            cyanobacteria: false,
        },

        sources: [],

        lastVerifiedAt: "2026-11-22",
    },

    // Forêt communale de Canéjan, Canéjan
    {
        id: "foret-communale-de-canejan",
        name: "Forêt communale de Canéjan",
        commune: "Canéjan",
        postalCode: "33610",
        description:
            "Au cœur d'un environnement boisé composé de pins et de chênes, la Forêt Communale ou Bois de Canéjan se compose de chemins forestiers de terre et de sable, et de sentiers en sous-bois traversés ou bordés par la rivière de l'Eau Bourde. Plusieurs itinéraires permettent de profiter de belles balades à l'ombre, loin de l'agitation urbaine.",

        seo: {
            title: "Forêt de Canéjan : balade avec son chien | Girond’ogs",
            description:
                "Explorez la forêt communale de Canéjan avec votre chien. Chemins de terre et de sable, sous-bois ombragés et sentiers près de l'Eau Bourde : découvrez les accès.",
        },

        location: {
            latitude: 44.75560299067902,
            longitude: -0.6513948600027837,
        },
        images: {
            cover: "/images/places/foret-communale-de-canejan.webp",
            gallery: [
                "/images/places/foret-communale-de-canejan-gallery-01.webp",
                "/images/places/foret-communale-de-canejan-gallery-02.jpeg",
                "/images/places/foret-communale-de-canejan-gallery-03.jpeg",
                "/images/places/foret-communale-de-canejan-gallery-04.webp",
                "/images/places/foret-communale-de-canejan-gallery-05.webp",
                "/images/places/foret-communale-de-canejan-gallery-06.webp",
                "/images/places/foret-communale-de-canejan-gallery-07.webp",
                "/images/places/foret-communale-de-canejan-gallery-08.webp",
                "/images/places/foret-communale-de-canejan-gallery-09.webp",
                "/images/places/foret-communale-de-canejan-gallery-10.webp",
                "/images/places/foret-communale-de-canejan-gallery-11.webp",
                "/images/places/foret-communale-de-canejan-gallery-12.webp",
                "/images/places/foret-communale-de-canejan-gallery-13.webp",
                "/images/places/foret-communale-de-canejan-gallery-14.webp",
                "/images/places/foret-communale-de-canejan-gallery-15.webp",
                "/images/places/foret-communale-de-canejan-gallery-16.webp",
                "/images/places/foret-communale-de-canejan-gallery-17.webp",
                "/images/places/foret-communale-de-canejan-gallery-18.jpg",
                "/images/places/foret-communale-de-canejan-gallery-19.webp",
                "/images/places/foret-communale-de-canejan-gallery-20.jpg",
                "/images/places/foret-communale-de-canejan-gallery-21.webp",
            ],
        },
        environment: {
            types: ["forest"],
            features: {
                shadedAreas: true,
                water: true,
                pineTrees: true,
            },
        },
        accesses: [
            {
                name: "Parking du Cassiot",
                address: "Chemin du Cassiot, 33610 Canéjan",
                details: "Parking qui rejoint directement la plaine avec le choix entre plusieurs itinéraires vers la forêt.",

                parking: {
                    status: "designated",
                    address: "Chemin du Cassiot, 33610 Canéjan",
                    latitude: 44.76161414302961,
                    longitude: -0.6556878905912503,
                    details: "Parking qui rejoint directement la plaine avec le choix entre plusieurs itinéraires vers la forêt.",
                },
            },
            {
                name: "Parking de l'Eau Bourde",
                address: "Chemin Salvador Allende, 33610 Canéjan",
                details: "Entrée forêt rejoignant directement les sentiers bordant l'Eau Bourde.",

                parking: {
                    status: "designated",
                    address: "Chemin Salvador Allende, 33610 Canéjan",
                    latitude: 44.757932796313646,
                    longitude: -0.6519617948980334,
                    details: "Entrée forêt rejoignant directement les sentiers bordant l'Eau Bourde.",
                },
            },
            {
                name: "Accès côté Cestas",
                address: "54 Chemin du Tronqueyra, 33610 Cestas",
                details: "Autre entrée forêt du côté de Cestas.",

                parking: {
                    status: "not_designated",
                    address: "54 Chemin du Tronqueyra, 33610 Cestas",
                    latitude: 44.747007555734186,
                    longitude: -0.6730803973343248,
                    details: "Autre entrée forêt du côté de Cestas.",
                },
            },
            {
                name: "Parking côté Lac Vert",
                address: "Chemin de Campiaran, 33610 Cestas",
                details: "Stationnement au nord du Lac Vert côté forêt de Canéjan.",

                parking: {
                    status: "designated",
                    address: "Chemin de Campiaran, 33610 Cestas",
                    latitude: 44.74724117770025,
                    longitude: -0.65701329742792,
                    details: "Stationnement au nord du Lac Vert côté forêt de Canéjan.",
                },
            },
        ],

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

        lastVerifiedAt: "2026-11-27",
    },

    // Lac Vert, Canéjan
    {
        id: "lac-vert-canejan",
        name: "Le Lac vert",
        commune: "Canéjan",
        postalCode: "33610",
        description:
            "Le Lac Vert de Canéjan est un agréable espace de promenade aménagé autour d'un ancien site de carrière. Avec son plan d'eau de 12 hectares et son chemin qui en fait le tour (environ 1,4 km), il offre un cadre paisible pour une balade au bord de l'eau. \n\nAu niveau des berges il faut rester vigilant par rapport à la profondeur du lac.",

        seo: {
            title: "Lac Vert à Canéjan : promenade avec son chien | Girond’ogs",
            description:
                "Découvrez le Lac Vert de Canéjan pour une balade avec votre chien. Un sentier d'environ 1,4 km fait le tour du plan d'eau. Retrouvez les accès et parkings.",
        },

        location: {
            latitude: 44.74384302885449,
            longitude: -0.651877467719123,
        },

        images: {
            cover: "/images/places/lac-vert-canejan.webp",
            gallery: [
                "/images/places/lac-vert-canejan-gallery-01.png",
                "/images/places/lac-vert-canejan-gallery-02.png",
                "/images/places/lac-vert-canejan-gallery-03.png",
                "/images/places/lac-vert-canejan-gallery-04.jpg",
                "/images/places/lac-vert-canejan-gallery-05.jpeg",
                //"/images/places/lac-vert-canejan-gallery-06.webp",
                "/images/places/lac-vert-canejan-gallery-07.jpeg",
                "/images/places/lac-vert-canejan-gallery-08.webp",
                "/images/places/lac-vert-canejan-gallery-09.JPG",
                "/images/places/lac-vert-canejan-gallery-10.webp",
                "/images/places/lac-vert-canejan-gallery-11.jpeg",
                "/images/places/lac-vert-canejan-gallery-12.webp",
                "/images/places/lac-vert-canejan-gallery-13.webp",
                "/images/places/lac-vert-canejan-gallery-14.webp",
                "/images/places/lac-vert-canejan-gallery-15.webp",
                "/images/places/lac-vert-canejan-gallery-16.webp",
                "/images/places/lac-vert-canejan-gallery-17.webp",
                "/images/places/lac-vert-canejan-gallery-18.webp",
                "/images/places/lac-vert-canejan-gallery-19.webp",
            ],
        },

        environment: {
            types: ["forest", "lake"],
            features: {
                shadedAreas: true,
                water: true,
                pineTrees: true,
            },
        },

        accesses: [
            {
                name: "Parking du Lac Vert",
                address: "D214E4, 33610 Canéjan",
                details: "Parking du Lac Vert, stationnement devant le lac. ⚠️ Hauteur parking à 2m.",

                parking: {
                    status: "designated",
                    address: "D214E4, 33610 Canéjan",
                    latitude: 44.742843886506726,
                    longitude: -0.6513849451097338,
                    details: "Parking du Lac Vert, stationnement devant le lac. ⚠️ Hauteur parking à 2m.",
                },
            },
            {
                name: "Parking côté forêt de Canéjan",
                address: "Chemin de Campiaran, 33610 Cestas",
                details: "Stationnement au nord du Lac Vert côté forêt de Canéjan.",

                parking: {
                    status: "designated",
                    address: "Chemin de Campiaran, 33610 Cestas",
                    latitude: 44.74724117770025,
                    longitude: -0.65701329742792,
                    details: "Stationnement au nord du Lac Vert côté forêt de Canéjan.",
                },
            },
        ],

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

        lastVerifiedAt: "2026-11-27",
    },

    // Tiquetorte, Moulis-en-Médoc
    {
        id: "tiquetorte",
        name: "Tiquetorte",
        commune: "Moulis-en-Médoc",
        postalCode: "33480",
        description:
            "Situé dans un cadre naturel entre forêt et cours d'eau, le Moulin de Tiquetorte offre 2 itinéraires de balade. Côté moulin, une boucle permet de découvrir les chemins forestiers et les sentiers en sous-bois. De l'autre côté, au départ de l'aire de pique-nique, un chemin longe la Jalle de Tiquetorte pour une promenade au fil de l'eau. Ces deux itinéraires offrent des ambiances différentes pour profiter d'une balade en pleine nature.",

        seo: {
            title: "Tiquetorte à Moulis-en-Médoc : balade chien | Girond’ogs",
            description:
                "Découvrez Tiquetorte avec votre chien : deux itinéraires entre chemins forestiers, sous-bois et bords de la Jalle. Retrouvez les points de départ et parkings.",
        },

        location: {
            latitude: 45.05242344300828,
            longitude: -0.7556048034287505,
        },

        images: {
            cover: "/images/places/tiquetorte.webp",
            gallery: [
                "/images/places/tiquetorte-gallery-01.webp",
                "/images/places/tiquetorte-gallery-02.webp",
                // "/images/places/tiquetorte-gallery-03.webp",
                "/images/places/tiquetorte-gallery-04.jpg",
                "/images/places/tiquetorte-gallery-05.jpg",
                "/images/places/tiquetorte-gallery-06.jpg",
                "/images/places/tiquetorte-gallery-07.jpeg",
                "/images/places/tiquetorte-gallery-08.webp",
                // "/images/places/tiquetorte-gallery-09.jpg",
                "/images/places/tiquetorte-gallery-10.jpg",
                "/images/places/tiquetorte-gallery-11.jpg",
                "/images/places/tiquetorte-gallery-12.jpg",
                "/images/places/tiquetorte-gallery-13.jpg",
                "/images/places/tiquetorte-gallery-14.jpeg",
                "/images/places/tiquetorte-gallery-15.jpeg",
                "/images/places/tiquetorte-gallery-16.jpeg",
                "/images/places/tiquetorte-gallery-17.jpeg",
                "/images/places/tiquetorte-gallery-18.jpeg",
                "/images/places/tiquetorte-gallery-19.jpeg",
                "/images/places/tiquetorte-gallery-20.jpeg",
            ],
        },

        environment: {
            types: ["forest"],
            features: {
                shadedAreas: true,
                water: true,
                pineTrees: false,
            },
        },

        accesses: [
            {
                name: "Parking Aire de pique-nique",
                address: "149 Route de Tiquetorte, 33480 Moulis-en-Médoc",
                details: "Parking au niveau de l'aire de pique-nique et des boulodromes.",

                parking: {
                    status: "designated",
                    address: "149 Route de Tiquetorte, 33480 Moulis-en-Médoc",
                    latitude: 45.05251747611329,
                    longitude: -0.754349146300369,
                    details: "Parking au niveau de l'aire de pique-nique et des boulodromes.",
                },
            },
            {
                name: "Stationnement Moulin",
                address: "149 Route de Tiquetorte, 33480 Moulis-en-Médoc",
                details: "Stationnement en bord de route permettant de rejoindre la forêt derrière le Moulin de Tiquetorte.",

                parking: {
                    status: "not_designated",
                    address: "149 Route de Tiquetorte, 33480 Moulis-en-Médoc",
                    latitude: 45.051660047338146,
                    longitude: -0.755286259159008,
                    details: "Stationnement en bord de route permettant de rejoindre la forêt derrière le Moulin de Tiquetorte.",
                },
            },
        ],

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

        lastVerifiedAt: "2026-11-27",
    },

    // Parc de Majolan, Blanquefort
    {
        id: "majolan",
        name: "Majolan",
        commune: "Blanquefort",
        postalCode: "33290",
        description:
            "Le parc de Majolan est un magnifique espace de verdure situé à Blanquefort, réputé pour son atmosphère romantique et ses paysages dignes d'un décor de conte de fées. \n\nCe parc paysager s'étend sur une vingtaine d'hectares autour d'un grand lac de 4 hectares. On y découvre de nombreux ponts, des grottes artificielles, des cascades, des fausses ruines et de petits sentiers sinueux qui serpentent au milieu d'une végétation luxuriante. \n\nSes allées ombragées et ses paysages variés en font un lieu agréable pour se promener, profiter du calme et découvrir un patrimoine naturel et historique remarquable.",

        seo: {
            title: "Parc de Majolan à Blanquefort : balade chien | Girond’ogs",
            description:
                "Promenez votre chien au parc de Majolan à Blanquefort, entre allées ombragées, lac, ponts et jardins paysagers. Chiens en laisse : consultez les accès et horaires.",
        },

        location: {
            latitude: 44.89953848841332,
            longitude: -0.6434206779991262,
        },

        images: {
            cover: "/images/places/majolan.jpeg",
            gallery: [
                "/images/places/majolan-gallery-00.jpeg",
                "/images/places/majolan-gallery-01.jpeg",
                "/images/places/majolan-gallery-02.jpeg",
                "/images/places/majolan-gallery-03.jpeg",
                "/images/places/majolan-gallery-04.jpeg",
                "/images/places/majolan-gallery-05.jpeg",
                "/images/places/majolan-gallery-06.jpeg",
                "/images/places/majolan-gallery-07.webp",
                "/images/places/majolan-gallery-08.webp",
                "/images/places/majolan-gallery-09.webp",
                "/images/places/majolan-gallery-10.webp",
                "/images/places/majolan-gallery-11.webp",
                "/images/places/majolan-gallery-12.webp",
                "/images/places/majolan-gallery-13.webp",
                "/images/places/majolan-gallery-14.webp",
                "/images/places/majolan-gallery-15.webp",
                "/images/places/majolan-gallery-16.webp",
                "/images/places/majolan-gallery-17.webp",
                "/images/places/majolan-gallery-18.webp",
                "/images/places/majolan-gallery-19.webp",
                "/images/places/majolan-gallery-20.webp",
            ],
        },

        environment: {
            types: ["forest", "park", "prairie"],
            features: {
                shadedAreas: true,
                water: true,
                pineTrees: false,
            },
        },

        accesses: [
            {
                name: "Entrée principale",
                address: "Rue François Ransinangue, 33290 Blanquefort",
                details: "Parking le long de la rue de l'entrée principale.",

                parking: {
                    status: "designated",
                    address: "Rue François Ransinangue, 33290 Blanquefort",
                    latitude: 44.899016047537984,
                    longitude: -0.6399912172683173,
                    details: "Parking le long de la rue de l'entrée principale.",
                },
            },
            {
                name: "Parking de la Vacherie",
                address: "44 Rue François Ransinangue, 33290 Blanquefort",
                details: "Parking de terre blanche au niveau de la ferme.",

                parking: {
                    status: "designated",
                    address: "44 Rue François Ransinangue, 33290 Blanquefort",
                    latitude: 44.902933366011695,
                    longitude: -0.6474906854145609,
                    details: "Parking de terre blanche au niveau de la ferme.",
                },
            },
        ],

        practicalInformation: {
            hasOpeningHours: true,

            openingHours: {
                periods: [
                    {
                        name: "Été",
                        startDate: "04-01",
                        endDate: "09-30",

                        days: {
                            monday: [
                                { open: "08:00", close: "20:30" },
                            ],
                            tuesday: [
                                { open: "08:00", close: "20:30" },
                            ],
                            wednesday: [
                                { open: "08:00", close: "20:30" },
                            ],
                            thursday: [
                                { open: "08:00", close: "20:30" },
                            ],
                            friday: [
                                { open: "08:00", close: "20:30" },
                            ],
                            saturday: [
                                { open: "08:00", close: "20:30" },
                            ],
                            sunday: [
                                { open: "08:00", close: "20:30" },
                            ],
                        },
                    },
                    {
                        name: "Hiver",
                        startDate: "10-01",
                        endDate: "03-31",

                        days: {
                            monday: [
                                { open: "08:30", close: "18:00" },
                            ],
                            tuesday: [
                                { open: "08:30", close: "18:00" },
                            ],
                            wednesday: [
                                { open: "08:30", close: "18:00" },
                            ],
                            thursday: [
                                { open: "08:30", close: "18:00" },
                            ],
                            friday: [
                                { open: "08:30", close: "18:00" },
                            ],
                            saturday: [
                                { open: "08:30", close: "18:00" },
                            ],
                            sunday: [
                                { open: "08:30", close: "18:00" },
                            ],
                        },
                    },
                ],
            },

            regulations: {
                dogsOnLeash: true,
                dogsProhibited: false,
            },
        },

        risks: {
            processionaryCaterpillars: false,
            farmAnimals: true,
            cyanobacteria: false,
        },

        sources: [],

        lastVerifiedAt: "2026-11-29",
    },

    // Mandavit, Gradignan
    {
        id: "manadavit",
        name: "Mandavit",
        commune: "Gradignan",
        postalCode: "33170",
        description:
            "Le parc de Mandavit est un vaste espace naturel situé à Gradignan, composé de grandes prairies et de zones boisées. \n\nIdéal pour profiter de la nature ou faire une pause au calme, il propose de nombreux chemins à travers les bois et des espaces ouverts. On y trouve également des parcours sportifs et de nombreuses installations de sports et de loisirs.",

        seo: {
            title: "Parc de Mandavit à Gradignan : balade avec son chien | Girond’ogs",
            description:
                "Découvrez le parc de Mandavit à Gradignan avec votre chien. Bois, prairies et nombreux chemins permettent de varier les promenades. Plusieurs parkings sont disponibles.",
        },

        location: {
            latitude: 44.76728433547764,
            longitude: -0.6072656126680935,
        },

        images: {
            cover: "/images/places/mandavit.webp",
            gallery: [
                "/images/places/mandavit-gallery-00.jpg",
                "/images/places/mandavit-gallery-01.webp",
                "/images/places/mandavit-gallery-02.webp",
                "/images/places/mandavit-gallery-03.jpg",
                "/images/places/mandavit-gallery-04.jpg",
                "/images/places/mandavit-gallery-05.jpg",
                "/images/places/mandavit-gallery-06.jpg",
                "/images/places/mandavit-gallery-07.webp",
                "/images/places/mandavit-gallery-08.webp",
                "/images/places/mandavit-gallery-09.webp",
                "/images/places/mandavit-gallery-10.webp",
                "/images/places/mandavit-gallery-11.webp",
                "/images/places/mandavit-gallery-12.webp",
                "/images/places/mandavit-gallery-13.webp",
                "/images/places/mandavit-gallery-14.webp",
                "/images/places/mandavit-gallery-15.webp",
            ],
        },

        environment: {
            types: ["forest", "park", "prairie"],
            features: {
                shadedAreas: true,
                water: false,
                pineTrees: true,
            },
        },

        accesses: [
            {
                name: "Parking Tennis de table",
                address: "Rue de Mandavit, 33170 Gradignan",
                details: "Parking de terre blanche entre le club de tennis de table, d'Athlé et le fronton. ⚠️ Hauteur à 1m90.",

                parking: {
                    status: "designated",
                    address: "Rue de Mandavit, 33170 Gradignan",
                    latitude: 44.76364667772682,
                    longitude: -0.6084355723254652,
                    details: "Parking de terre blanche entre le club de tennis de table, d'Athlé et le fronton. ⚠️ Hauteur à 1m90.",
                },
            },
            {
                name: "Grand parking terrains",
                address: "Route de Léognan, 33170 Gradignan",
                details: "Grand parking en longeur face aux terrains de rugby. ⚠️ Hauteur à 1m90.",

                parking: {
                    status: "designated",
                    address: "Route de Léognan, 33170 Gradignan",
                    latitude: 44.76621972741714,
                    longitude: -0.6116651002823955,
                    details: "Grand parking en longeur face aux terrains de rugby. ⚠️ Hauteur à 1m90.",
                },
            },
            {
                name: "Parking Skate park",
                address: "Allée de Pfungstadt, 33170 Gradignan",
                details: "En passant le théêtre des 4 saisons et la médiathèque on rejoint un parking au niveau du skate park qui donne sur la plaine de l'école de musique avec des sentiers rejoingnant le parc ou la forêt.",

                parking: {
                    status: "designated",
                    address: "Allée de Pfungstadt, 33170 Gradignan",
                    latitude: 44.76723545398902,
                    longitude: -0.6080438804487615,
                    details: "En passant le théêtre des 4 saisons et la médiathèque on rejoint un parking au niveau du skate park qui donne sur la plaine de l'école de musique avec des sentiers rejoingnant le parc ou la forêt.",
                },
            },
            {
                name: "Entrée forêt limite Villenave",
                address: "15 allée de Chambéry, 33170 Gradignan",
                details: "Stationnement en bord de cette route, donnant accès à une des extrémités de la forêt de Mandavit.",

                parking: {
                    status: "designated",
                    address: "15 allée de Chambéry, 33170 Gradignan",
                    latitude: 44.767778970111095,
                    longitude: -0.5928504807569701,
                    details: "Stationnement en bord de cette route, donnant accès à une des extrémités de la forêt de Mandavit.",
                },
            },
            {
                name: "Entrée forêt",
                address: "32 rue de Mandavit, 33170 Gradignan",
                details: "Stationnement à l'entrée directe dans la forêt.",

                parking: {
                    status: "not_designated",
                    address: "32 rue de Mandavit, 33170 Gradignan",
                    latitude: 44.763048188372956,
                    longitude: -0.6055202668144498,
                    details: "Stationnement à l'entrée directe dans la forêt.",
                },
            },
            {
                name: "Entrée côté parc",
                address: "2 Rés Barthez, 33170 Gradignan",
                details: "Parking de la Résidence Barthez, le stationnement se fait sur les places non numérotées. \n\nOn accède directement à la partie Mandavit du côté du Parc du Moulineau. On a le choix entre partir vers les plaines ou directement dans un sentier forestier.",

                parking: {
                    status: "designated",
                    address: "2 Rés Barthez, 33170 Gradignan",
                    latitude: 44.76876931194095,
                    longitude: -0.6057268216857877,
                    details: "Parking de la Résidence Barthez, le stationnement se fait sur les places non numérotées. \n\nOn accède directement à la partie Mandavit du côté du Parc du Moulineau. On a le choix entre partir vers les plaines ou directement dans un sentier forestier.",
                },
            },
        ],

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

        lastVerifiedAt: "2026-12-01",
    },

    // Site naturel du Moron, Prignac-et-Marcamps
    {
        id: "moron-prignac-et-marcamps",
        name: "Site naturel du Moron",
        commune: "Prignac-et-Marcamps",
        postalCode: "33710",
        description:
            "Le site naturel du Moron est un magnifique espace naturel de plus de 90 hectares composé de plans d’eau, de marais et de zones boisées. Idéal pour une balade au calme. \n\nLe site dispose de chemins de promenade et d’espaces de pique-nique et également d’un parcours de santé. Une belle escapade pour profiter de la nature et se ressourcer au bord de l’eau !",

        seo: {
            title: "Site naturel du Moron : balade chien en Gironde | Girond’ogs",
            description:
                "Explorez le site naturel du Moron avec votre chien : plans d'eau, marais, bois et chemins de promenade. Chiens en laisse : retrouvez les accès et le parking.",
        },

        location: {
            latitude: 45.041695349063644,
            longitude: -0.49176782741941877,
        },

        images: {
            cover: "/images/places/moron-prignac-et-marcamps.jpg",
            gallery: [
                "/images/places/moron-prignac-et-marcamps-gallery-01.webp",
                "/images/places/moron-prignac-et-marcamps-gallery-02.webp",
                "/images/places/moron-prignac-et-marcamps-gallery-03.webp",
                "/images/places/moron-prignac-et-marcamps-gallery-04.webp",
                "/images/places/moron-prignac-et-marcamps-gallery-05.webp",
                "/images/places/moron-prignac-et-marcamps-gallery-06.webp",
                "/images/places/moron-prignac-et-marcamps-gallery-07.jpeg",
                "/images/places/moron-prignac-et-marcamps-gallery-08.jpg",
                "/images/places/moron-prignac-et-marcamps-gallery-09.jpg",
                "/images/places/moron-prignac-et-marcamps-gallery-10.jpg",
                "/images/places/moron-prignac-et-marcamps-gallery-11.jpg",
                "/images/places/moron-prignac-et-marcamps-gallery-12.jpg",
                "/images/places/moron-prignac-et-marcamps-gallery-13.jpg",
                "/images/places/moron-prignac-et-marcamps-gallery-14.jpg",
                "/images/places/moron-prignac-et-marcamps-gallery-15.jpg",
                "/images/places/moron-prignac-et-marcamps-gallery-16.jpg",
                "/images/places/moron-prignac-et-marcamps-gallery-17.jpg",
                "/images/places/moron-prignac-et-marcamps-gallery-18.jpg",
                "/images/places/moron-prignac-et-marcamps-gallery-19.jpg",
                "/images/places/moron-prignac-et-marcamps-gallery-20.jpg",
                "/images/places/moron-prignac-et-marcamps-gallery-21.jpg",
                "/images/places/moron-prignac-et-marcamps-gallery-22.jpg",
            ],
        },
        environment: {
            types: ["natureReserve", "forest", "prairie", "pond"],
            features: {
                shadedAreas: true,
                water: true,
                pineTrees: false,
            },
        },
        accesses: [
            {
                name: "Parking principal",
                address: "Chemin du Moulin de Landard, 33710 Prignac-et-Marcamps",
                details: "Grand parking au départ du Site naturel du Moron",

                parking: {
                    status: "designated",
                    address: "Chemin du Moulin de Landard, 33710 Prignac-et-Marcamps",
                    latitude: 45.04221921978812,
                    longitude: -0.4915975325093874,
                    details: "Grand parking au départ du Site naturel du Moron",
                },
            },
        ],
        practicalInformation: {

            hasOpeningHours: false,

            regulations: {
                dogsOnLeash: true,
                dogsProhibited: false,
            },
        },
        risks: {
            processionaryCaterpillars: false,
            farmAnimals: true,
            cyanobacteria: false,
        },

        sources: [],

        lastVerifiedAt: "2026-12-01",
    },

    // Forêt de Cadaujac, Cadaujac
    {
        id: "foret-de-cadaujac",
        name: "Forêt de Cadaujac",
        commune: "Cadaujac",
        postalCode: "33140",
        description:
            "Espace boisé situé à proximité du parc du Château et des bords de Garonne. \nCette forêt offre un cadre naturel agréable pour se promener où plusieurs itinéraires sont possibles. Tout en profitant de l'ombre des arbres et en s'éloignant un peu de l'agitation du centre-ville. \nSes chemins permettent de profiter d'une balade au calme dans un environnement verdoyant, à proximité du fleuve. Un petit coin de nature idéal pour prendre l'air!",

        seo: {
            title: "Forêt de Cadaujac : promenade avec son chien | Girond’ogs",
            description:
                "Découvrez la forêt de Cadaujac pour une balade avec votre chien, entre chemins boisés, espaces naturels et proximité des bords de Garonne. Consultez les accès.",
        },

        location: {
            latitude: 44.750837581233185,
            longitude: -0.5222963817090506,
        },

        images: {
            cover: "/images/places/foret-cadaujac.jpg",
            gallery: [
                "/images/places/foret-cadaujac-gallery-01.jpg",
                "/images/places/foret-cadaujac-gallery-02.jpg",
                "/images/places/foret-cadaujac-gallery-03.jpg",
                "/images/places/foret-cadaujac-gallery-04.jpg",
                "/images/places/foret-cadaujac-gallery-05.jpg",
                "/images/places/foret-cadaujac-gallery-06.jpg",
                "/images/places/foret-cadaujac-gallery-07.jpg",
                "/images/places/foret-cadaujac-gallery-08.jpg",
                "/images/places/foret-cadaujac-gallery-09.jpg",
                "/images/places/foret-cadaujac-gallery-10.jpg",
                "/images/places/foret-cadaujac-gallery-11.jpeg",
                "/images/places/foret-cadaujac-gallery-12.jpeg",
                "/images/places/foret-cadaujac-gallery-13.jpeg",
                "/images/places/foret-cadaujac-gallery-14.jpeg",
            ],
        },

        environment: {
            types: ["forest", "prairie"],
            features: {
                shadedAreas: true,
                water: false,
                pineTrees: false,
            },
        },

        accesses: [
            {
                name: "Parking Collège",
                address: "Chemin du Château, 33140 Cadaujac",
                details: "Parking du collège donnant sur l'entrée avec d'un côté le chemin  qui longe les installations sportives du collège et le parc et de l'autre côté un cheminn traversant les champs de chevaux avant de rejoindre la forêt.",

                parking: {
                    status: "designated",
                    address: "Chemin du Château, 33140 Cadaujac",
                    latitude: 44.7501042144432,
                    longitude: -0.5273791335965744,
                    details: "Parking du collège donnant sur l'entrée avec d'un côté le chemin  qui longe les installations sportives du collège et le parc et de l'autre côté un cheminn traversant les champs de chevaux avant de rejoindre la forêt.",
                },
            },
            {
                name: "Départ chevaux",
                address: "405 rue du Clauzet, 33140 Cadaujac",
                details: "Stationnement dans le large virage. Longue allée de terre blanche pour rejoindre d'autres sentiers, le parc du Château ou la forêt. Le stationnement ne doit pas gêner l'accès en voiture par la barrière.",

                parking: {
                    status: "not_designated",
                    address: "405 rue du Clauzet, 33140 Cadaujac",
                    latitude: 44.75309478014384,
                    longitude: -0.524987496636348,
                    details: "Stationnement dans le large virage. Longue allée de terre blanche pour rejoindre d'autres sentiers, le parc du Château ou la forêt. Le stationnement ne doit pas gêner l'accès en voiture par la barrière.",
                },
            },
        ],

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

        lastVerifiedAt: "2026-12-01",
    },

    // Parc du Château, Cadaujac
    {
        id: "parc-du-chateau-cadaujac",
        name: "Parc du Château",
        commune: "Cadaujac",
        postalCode: "33140",
        description:
            "Le Parc du Château, également appelé parc du Château de Saige, est un espace vert municipal de 11 hectares situé au cœur de la commune. Le parc dispose de nombreux équipements de loisirs, une aire de jeux pour enfants, un citystade, un terrain multisports et un pumptrack. Avec ses espaces ouverts et ses aménagements, c'est un lieu convivial pour une balade, différents accès permettent facilement de rejoindre la forêt toute proche. Plusieurs évènements tout au long de l'année sont organisés dans le parc (animations médiévales, fête forraine). \n\n⚠ Lieu indentifié comme ‘‘sans pin‘‘ car il n'y en a qu'un seul au milieu du parc.",

        seo: {
            title: "Parc du Château à Cadaujac : balade chien | Girond’ogs",
            description:
                "Découvrez le parc du Château à Cadaujac avec votre chien. Espaces ouverts, équipements de loisirs et accès vers la forêt voisine : préparez votre promenade.",
        },

        location: {
            latitude: 44.752953849201724,
            longitude: -0.5289978466184041,
        },

        images: {
            cover: "/images/places/parc-du-chateau-cadaujac.jpg",
            gallery: [
                "/images/places/parc-du-chateau-cadaujac-gallery-01.jpg",
                "/images/places/parc-du-chateau-cadaujac-gallery-02.jpg",
                "/images/places/parc-du-chateau-cadaujac-gallery-03.jpg",
                "/images/places/parc-du-chateau-cadaujac-gallery-04.jpg",
                "/images/places/parc-du-chateau-cadaujac-gallery-05.webp",
                "/images/places/parc-du-chateau-cadaujac-gallery-06.webp",
                "/images/places/parc-du-chateau-cadaujac-gallery-07.jpeg",
            ],
        },

        environment: {
            types: ["park", "forest", "prairie", "urban"],
            features: {
                shadedAreas: false,
                water: false,
                pineTrees: false,
            },
        },

        accesses: [
            {
                name: "Parking salle des fêtes",
                address: "158 Chemin du Château, 33140 Cadaujac",
                details: "Parking entre la salle des fêtes, les boulodromes et les salles de sports. ⚠️ Hauteur parking à 1m90.",

                parking: {
                    status: "designated",
                    address: "158 Chemin du Château, 33140 Cadaujac",
                    latitude: 44.75104778404226,
                    longitude: -0.5300952005361289,
                    details: "Parking entre la salle des fêtes, les boulodromes et les salles de sports. ⚠️ Hauteur parking à 1m90.",
                },
            },
            {
                name: "Stationnement côté Intermarché",
                address: "130 Avenue de Saint-Médard d'Eyrans, 33140 Cadaujac",
                details: "Stationnement à côté du Intermarché, donnant sur la grande entrée du parc.",

                parking: {
                    status: "not_designated",
                    address: "130 Avenue de Saint-Médard d'Eyrans, 33140 Cadaujac",
                    latitude: 44.75233615178983,
                    longitude: -0.5307328505551592,
                    details: "Stationnement à côté du Intermarché, donnant sur la grande entrée du parc.",
                },
            },
            {
                name: "Parking proche crèche",
                address: "358-300 rue du Clauzet, 33140 Cadaujac, 33140 Cadaujac",
                details: "Parking de terre blanche au niveau du stade et du multi-accueil La Souris Verte.",

                parking: {
                    status: "designated",
                    address: "358-300 rue du Clauzet, 33140 Cadaujac, 33140 Cadaujac",
                    latitude: 44.75348078876274,
                    longitude: -0.5271040726322408,
                    details: "Parking de terre blanche au niveau du stade et du multi-accueil La Souris Verte.",
                },
            },
        ],

        practicalInformation: {

            hasOpeningHours: false,

            regulations: {
                dogsOnLeash: true,
                dogsProhibited: false,
            },
        },

        risks: {
            processionaryCaterpillars: false,
            farmAnimals: true,
            cyanobacteria: false,
        },

        sources: [],

        lastVerifiedAt: "2026-12-01",
    },

    // La Lac de Bègles, Bègles
    {
        id: "lac-begles",
        name: "Le Lac de Bègles",
        commune: "Bègles",
        postalCode: "33130",
        description:
            "Situé au cœur du Delta Vert, entre le parc des Berges et le parc de Mussonville, le lac de Bègles est un espace de loisirs. \n\nCe site de 7 hectares propose une plage de sable, de grandes pelouses, des espaces de pique-nique et des équipements de loisirs. En été, une zone de baignade surveillée est aménagée. C'est aussi un endroit agréable pour se promener et profiter d'un cadre naturel à proximité de la ville. \n\nLa baignade est interdite du 1er septembre 2026 à juin 2027.",

        seo: {
            title: "Lac de Bègles : promenade avec son chien | Girond’ogs",
            description:
                "Découvrez le lac de Bègles avec votre chien, entre plage, pelouses et espaces de promenade. Chiens en laisse et vigilance particulière en cas de risque de cyanobactéries.",
        },

        location: {
            latitude: 44.80414677130046,
            longitude: -0.5381835559176357,
        },

        images: {
            cover: "/images/places/lac-begles.png",
            gallery: [
                "/images/places/lac-begles-gallery-01.jpg",
                "/images/places/lac-begles-gallery-02.jpg",
                "/images/places/lac-begles-gallery-03.jpg",
                "/images/places/lac-begles-gallery-04.jpg",
                "/images/places/lac-begles-gallery-05.webp",
                "/images/places/lac-begles-gallery-10.jpg",
                "/images/places/lac-begles-gallery-11.webp",
                "/images/places/lac-begles-gallery-12.webp",
                "/images/places/lac-begles-gallery-13.webp",
                "/images/places/lac-begles-gallery-14.webp",
                "/images/places/lac-begles-gallery-15.webp",
                "/images/places/lac-begles-gallery-16.webp",
                "/images/places/lac-begles-gallery-17.webp",
                "/images/places/lac-begles-gallery-18.webp",
            ],
        },

        environment: {
            types: ["park", "urban", "beach"],
            features: {
                shadedAreas: false,
                water: true,
                pineTrees: false,
            },
        },

        accesses: [
            {
                name: "Parking Bègles Plage",
                address: "Avenue Pierre Mendès-France, 33130 Bègles",
                details: "Parking au bord du lac, au niveau des terrains de sport.",

                parking: {
                    status: "designated",
                    address: "Avenue Pierre Mendès-France, 33130 Bègles",
                    latitude: 44.8021689601269,
                    longitude: -0.537725351724016,
                    details: "Parking au bord du lac, au niveau des terrains de sport.",
                },
            },
        ],

        practicalInformation: {

            hasOpeningHours: false,

            regulations: {
                dogsOnLeash: true,
                dogsProhibited: false,
            },
        },

        risks: {
            processionaryCaterpillars: false,
            farmAnimals: true,
            cyanobacteria: true,
        },

        cyanobacteriaReport: {
            level: "suspected",
            date: "2026-12-01",
            description: "Présence suspectée de cyanobactéries faite par la Mairie de Bègles et panneaux autour du lac.",
            photos: [
                "/images/reports/cyanobacteries/lac-begles-cyanobacterie-2026-12-01.png",
            ],
        },

        sources: [],

        lastVerifiedAt: "2026-12-01",
    },

    // Étang des Jaugas et la gravière Bronturon, Avensan
    {
        id: "graviere-bronturon",
        name: "Étang des Jaugas et Gravière Bronturon",
        commune: "Avensan",
        postalCode: "33480",
        description:
            "Ancienne gravière aujourd’hui devenue un joli plan d’eau entouré de verdure, l'Étang des Jaugas offre un cadre paisible pour une balade au bord de l’eau. Un sentier permet d'en faire le tour sur environ 1,3 km, avec des possibilités de rejoindre les autres étangs d’Avensan. \n\nLe site est également apprécié pour la pêche.",

        seo: {
            title: "Étang des Jaugas à Avensan : balade chien | Girond’ogs",
            description:
                "Découvrez l'étang des Jaugas et la gravière Bronturon à Avensan. Un sentier d'environ 1,3 km longe le plan d'eau pour une promenade avec votre chien.",
        },

        location: {
            latitude: 45.04504529537905,
            longitude: -0.7341333177829662,
        },

        images: {
            cover: "/images/places/graviere-bronturon.webp",
            gallery: [
                "/images/places/graviere-bronturon-gallery-01.webp",
                "/images/places/graviere-bronturon-gallery-02.webp",
                "/images/places/graviere-bronturon-gallery-03.webp",
                "/images/places/graviere-bronturon-gallery-04.webp",
                "/images/places/graviere-bronturon-gallery-05.jpeg",
                "/images/places/graviere-bronturon-gallery-06.webp",
                "/images/places/graviere-bronturon-gallery-07.jpeg",
                "/images/places/graviere-bronturon-gallery-08.webp",
                "/images/places/graviere-bronturon-gallery-09.webp",
                "/images/places/graviere-bronturon-gallery-10.webp",
                "/images/places/graviere-bronturon-gallery-11.webp",
                "/images/places/graviere-bronturon-gallery-12.webp",
                "/images/places/graviere-bronturon-gallery-13.webp",
                "/images/places/graviere-bronturon-gallery-14.webp",
            ],
        },

        environment: {
            types: ["forest", "lake"],
            features: {
                shadedAreas: false,
                water: true,
                pineTrees: true,
            },
        },

        accesses: [
            {
                name: "Parking Gravière Bronturon",
                address: "Route de la Gravière Bleue, 33480 Avensan",
                details: "Parkings terre blanche soit côté gravière, soit côté étang.",

                parking: {
                    status: "designated",
                    address: "Route de la Gravière Bleue, 33480 Avensan",
                    latitude: 45.044769351178246,
                    longitude: -0.7342107778689633,
                    details: "Parkings terre blanche soit côté gravière, soit côté étang.",
                },
            },
        ],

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

        lastVerifiedAt: "2026-12-04",
    },

    // Le skate-park, le Pian-Médoc
    {
        id: "skate-park-pian-medoc",
        name: "Forêt du Parc naturel communal du Pian-Médoc",
        commune: "Le Pian-Médoc",
        postalCode: "33290",
        description:
            "Un espace naturel composé de larges pare-feux offrant de belles allées dégagées pour se promener, ainsi que de zones plus densément boisées pour profiter de l'ombre et du calme de la forêt. \n\nSitué à proximité de l'étang et du skatepark, ce lieu permet de varier les ambiances au fil de la balade.",

        seo: {
            title: "Forêt du Pian-Médoc : balade avec son chien | Girond’ogs",
            description:
                "Explorez la forêt du parc naturel communal du Pian-Médoc avec votre chien. Larges allées dégagées, sentiers boisés et proximité de l'étang : découvrez les accès.",
        },

        location: {
            latitude: 44.97236356008935,
            longitude: -0.6562156158349656,
        },

        images: {
            cover: "/images/places/skate-park-pian-medoc.webp",
            gallery: [
                "/images/places/skate-park-pian-medoc-gallery-01.jpg",
                "/images/places/skate-park-pian-medoc-gallery-02.jpeg",
                "/images/places/skate-park-pian-medoc-gallery-03.webp",
                "/images/places/skate-park-pian-medoc-gallery-04.jpg",
                "/images/places/skate-park-pian-medoc-gallery-05.jpg",
                "/images/places/skate-park-pian-medoc-gallery-06.jpg",
                "/images/places/skate-park-pian-medoc-gallery-07.webp",
                "/images/places/skate-park-pian-medoc-gallery-08.jpg",
            ],
        },

        environment: {
            types: ["forest", "pond", "lake", "prairie"],
            features: {
                shadedAreas: true,
                water: true,
                pineTrees: true,
            },
        },

        accesses: [
            {
                name: "Parking Étang",
                address: "924-986 Allée Balzac, 33290 Le Pian-Médoc",
                details: "Parking de terre blanche devant l'étang donnant accès à la partie boisée.",

                parking: {
                    status: "designated",
                    address: "924-986 Allée Balzac, 33290 Le Pian-Médoc",
                    latitude: 44.96549344343961,
                    longitude: -0.6680755389836919,
                    details: "Parking de terre blanche devant l'étang donnant accès à la partie boisée.",
                },
            },
            {
                name: "Stationnement SkatePark",
                address: "1256-1306 Allée Balzac, 33290 Le Pian-Médoc",
                details: "Stationnement le long de la route face au SkatePark donnant accès aux larges pare-feux.",

                parking: {
                    status: "not_designated",
                    address: "924-986 Allée Balzac, 33290 Le Pian-Médoc",
                    latitude: 44.96847332037579,
                    longitude: -0.668962557960975,
                    details: "Stationnement le long de la route face au SkatePark donnant accès aux larges pare-feux.",
                },
            },
        ],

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

        lastVerifiedAt: "2026-12-04",
    },

    // La forêt communale de Castelnau, Castelnau-Médoc
    {
        id: "foret-communale-castelnau",
        name: "Forêt communale de Castelnau",
        commune: "Castelnau-Médoc",
        postalCode: "33480",
        description:
            "Une belle étendue de forêt médocaine située autour des Écuries de Landriole, au lieu-dit Les Lamberts. Elle offre un cadre naturel et paisible, avec de nombreux chemins forestiers permettant de profiter de longues balades au milieu des bois. Cette forêt est traversée par la Jalle de Castelnau qui est accessible depuis différents chemins. \n\nLe secteur est également fréquenté par des cavaliers.",

        seo: {
            title: "Forêt de Castelnau-Médoc : balade avec son chien | Girond’ogs",
            description:
                "Découvrez la forêt communale de Castelnau-Médoc avec votre chien. Profitez des chemins forestiers et des abords de la Jalle pour une promenade au calme.",
        },

        location: {
            latitude: 45.01764661298546,
            longitude: -0.8293439166191777,
        },

        images: {
            cover: "/images/places/foret-communale-castelnau.jpg",
            gallery: [
                "/images/places/foret-communale-castelnau-gallery-01.jpg",
                "/images/places/foret-communale-castelnau-gallery-02.webp",
                "/images/places/foret-communale-castelnau-gallery-03.webp",
                "/images/places/foret-communale-castelnau-gallery-04.jpg",
                "/images/places/foret-communale-castelnau-gallery-05.jpg",
            ],
        },

        environment: {
            types: ["forest"],
            features: {
                shadedAreas: true,
                water: true,
                pineTrees: true,
            },
        },

        accesses: [
            {
                name: "Stationnement proche Centre de Castelnau",
                address: "82 rue de Campet, 33480 Castelnau-Médoc",
                details: "Stationnement dans la rue, puis pour rejoindre la forêt il faut traverser le pont et dépasser les maisons.",

                parking: {
                    status: "not_designated",
                    address: "82 rue de Campet, 33480 Castelnau-Médoc",
                    latitude: 45.025973538194606,
                    longitude: -0.814584559029526,
                    details: "Stationnement dans la rue, puis pour rejoindre la forêt il faut traverser le pont et dépasser les maisons.",
                },
            },
            {
                name: "Stationnement Les Lamberts",
                address: "Chemin des Lamberts, 33480 Castelnau-Médoc",
                details: "Stationnement à l'intersection d'un chemin forestier.",

                parking: {
                    status: "not_designated",
                    address: "Chemin des Lamberts, 33480 Castelnau-Médoc",
                    latitude: 45.025195862884665,
                    longitude: -0.8295447352632771,
                    details: "Stationnement à l'intersection d'un chemin forestier.",
                },
            },
        ],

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

        lastVerifiedAt: "2026-12-04",
    },

    // Les Marais de Labarde, Labarde
    {
        id: "marais-de-labarde",
        name: "Marais de Labarde",
        commune: "Labarde",
        postalCode: "33460",
        description:
            "Un joli parcours nature qui alterne entre chemins au cœur des marais, zones boisées et paysages de vignes. La balade permet de découvrir la végétation humide composée de saules, frênes et peupliers, avant de longer les vignobles et de passer à proximité du prestigieux Château Giscours (⚠️ présence de moutons au niveau du château). \n\nUn cadre varié qui mêle nature et patrimoine viticole médocain.",

        seo: {
            title: "Marais de Labarde : balade avec son chien en Médoc | Girond’ogs",
            description:
                "Explorez les marais de Labarde avec votre chien, entre chemins humides, boisements et paysages de vignes. Attention à la présence de moutons près du Château Giscours.",
        },

        location: {
            latitude: 45.01584917175145,
            longitude: -0.6514749796869503,
        },

        images: {
            cover: "/images/places/marais-de-labarde.webp",
            gallery: [
                "/images/places/marais-de-labarde-gallery-02.jpg",
                "/images/places/marais-de-labarde-gallery-03.webp",
                "/images/places/marais-de-labarde-gallery-04.jpg",
                "/images/places/marais-de-labarde-gallery-05.jpeg",
                "/images/places/marais-de-labarde-gallery-06.jpg",
                "/images/places/marais-de-labarde-gallery-07.webp",
                "/images/places/marais-de-labarde-gallery-08.webp",
                "/images/places/marais-de-labarde-gallery-09.webp",
                "/images/places/marais-de-labarde-gallery-10.webp",
            ],
        },

        environment: {
            types: ["forest", "pond", 'vineyard'],
            features: {
                shadedAreas: true,
                water: true,
                pineTrees: false,
            },
        },

        accesses: [
            {
                name: "Parking du marais",
                address: "Chemin du Château, 33460 Labarde",
                details: "Parking de terre blanche au départ des sentiers du Marais de Labarde.",

                parking: {
                    status: "designated",
                    address: "Chemin du Château, 33460 Labarde",
                    latitude: 45.02167456232416,
                    longitude: -0.6419389128879086,
                    details: "Parking de terre blanche au départ des sentiers du Marais de Labarde.",
                },
            },
            {
                name: "Départ vignes",
                address: "Avenue de Ligondras, 33460 Arsac",
                details: "Stationnement à côté des vignes Château du Tertre (attention de ne pas gêner le passage des viticulteurs).",
                parking: {
                    status: "not_designated",
                    address: "Avenue de Ligondras, 33460 Arsac",
                    latitude: 45.01222537085025,
                    longitude: -0.6795120558282631,
                    details: "Stationnement à côté des vignes Château du Tertre (attention de ne pas gêner le passage des viticulteurs).",
                },
            },
        ],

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

        lastVerifiedAt: "2026-12-04",
    },

    // Les Marais d'Arcins-Soussans, Soussans
    {
        id: "marais-soussans",
        name: "Les Marais d'Arcins-Soussans",
        commune: "Soussans",
        postalCode: "33460",
        description:
            "Un vaste espace naturel préservé au cœur du Médoc, composé de prairies humides, de boisements, et de vignes. \n\nPlusieurs sentiers permettent de découvrir ces paysages variés du Médoc.",

        seo: {
            title: "Marais d'Arcins-Soussans : balade chien en Médoc | Girond’ogs",
            description:
                "Découvrez les marais d'Arcins-Soussans avec votre chien. Prairies humides, boisements et paysages viticoles composent cette promenade nature au cœur du Médoc.",
        },

        location: {
            latitude: 45.069728642016905,
            longitude: -0.7044828063248926,
        },
        images: {
            cover: "/images/places/marais-soussans.jpg",
            gallery: [
                "/images/places/marais-soussans-gallery-01.webp",
                "/images/places/marais-soussans-gallery-02.webp",
                "/images/places/marais-soussans-gallery-03.jpeg",
                "/images/places/marais-soussans-gallery-04.jpeg",
                "/images/places/marais-soussans-gallery-05.jpeg",
                "/images/places/marais-soussans-gallery-06.jpeg",
                "/images/places/marais-soussans-gallery-07.jpeg",
                "/images/places/marais-soussans-gallery-08.jpeg",
                "/images/places/marais-soussans-gallery-09.jpeg",
                "/images/places/marais-soussans-gallery-10.jpeg",
                "/images/places/marais-soussans-gallery-11.jpeg",
                "/images/places/marais-soussans-gallery-12.jpeg",
                "/images/places/marais-soussans-gallery-13.jpeg",
                "/images/places/marais-soussans-gallery-14.jpeg",
                "/images/places/marais-soussans-gallery-15.jpeg",
            ],
        },

        environment: {
            types: ["forest", "pond", 'vineyard'],
            features: {
                shadedAreas: false,
                water: true,
                pineTrees: false,
            },
        },

        accesses: [
            {
                name: "Parking pont",
                address: "Chemin du Grand Soussans, 33460 Soussans",
                details: "Stationnement juste avant le pont, proche des vignes (la route pour y accéder est en mauvais état).",

                parking: {
                    status: "designated",
                    address: "Chemin du Grand Soussans, 33460 Soussans",
                    latitude: 45.065168814630866,
                    longitude: -0.7028414061068008,
                    details: "Stationnement juste avant le pont, proche des vignes (la route pour y accéder est en mauvais état).",
                },
            },
            {
                name: "Stationnement forêt des Marais",
                address: "Chemin du Marais, 33460 Arcins",
                details: "Stationnement à l'intersection de plusieurs chemins à l'entrée du Marais.",
                parking: {
                    status: "not_designated",
                    address: "Chemin du Marais, 33460 Arcins",
                    latitude: 45.07546947537928,
                    longitude: -0.7050816115317171,
                    details: "Stationnement à l'intersection de plusieurs chemins à l'entrée du Marais.",
                },
            },
        ],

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

        lastVerifiedAt: "2026-12-04",
    },

    // Parc des deux Jalles, Castelnau-Médoc
    {
        id: "parc-des-deux-jalles-castelnau",
        name: "Parc des deux Jalles",
        commune: "Castelnau-Médoc",
        postalCode: "33480",
        description:
            "Un agréable parc arboré au cœur de Castelnau-de-Médoc, traversé par deux petits cours d’eau, les Jalles. On y trouve des chemins de promenade, des zones ombragées, des passerelles et de beaux espaces de verdure pour profiter d'une balade au calme entre nature et urbain. \n\nLe parc dispose également de nombreux équipements de loisirs : aire de jeux, pumptrack, skatepark, city-stade et tables de pique-nique.",

        seo: {
            title: "Parc des deux Jalles : balade chien à Castelnau | Girond’ogs",
            description:
                "Promenez votre chien au parc des deux Jalles à Castelnau-de-Médoc. Chemins, cours d'eau, passerelles et espaces verts : retrouvez les accès et parkings.",
        },

        location: {
            latitude: 45.02562718891534,
            longitude: -0.7981729760419807,
        },
        images: {
            cover: "/images/places/parc-des-deux-jalles-castelnau.webp",
            gallery: [
                "/images/places/parc-des-deux-jalles-castelnau-gallery-01.webp",
                "/images/places/parc-des-deux-jalles-castelnau-gallery-02.jpg",
                "/images/places/parc-des-deux-jalles-castelnau-gallery-03.jpg",
                "/images/places/parc-des-deux-jalles-castelnau-gallery-04.jpg",
                "/images/places/parc-des-deux-jalles-castelnau-gallery-05.jpeg",
                "/images/places/parc-des-deux-jalles-castelnau-gallery-06.webp",
                "/images/places/parc-des-deux-jalles-castelnau-gallery-07.webp",
                "/images/places/parc-des-deux-jalles-castelnau-gallery-08.webp",
                "/images/places/parc-des-deux-jalles-castelnau-gallery-09.webp",
                "/images/places/parc-des-deux-jalles-castelnau-gallery-10.webp",
                "/images/places/parc-des-deux-jalles-castelnau-gallery-11.webp",
                "/images/places/parc-des-deux-jalles-castelnau-gallery-12.webp",
                "/images/places/parc-des-deux-jalles-castelnau-gallery-13.webp",
                "/images/places/parc-des-deux-jalles-castelnau-gallery-14.webp",
                "/images/places/parc-des-deux-jalles-castelnau-gallery-15.avif",

            ],
        },

        environment: {
            types: ["park", "prairie", "urban"],
            features: {
                shadedAreas: false,
                water: true,
                pineTrees: false,
            },
        },

        accesses: [
            {
                name: "Parking de la Mairie",
                address: "D212, 33480 Castelnau-de-Médoc",
                details: "Parking face au parc et la Mairie de Castelnau.",

                parking: {
                    status: "designated",
                    address: "D212, 33480 Castelnau-de-Médoc",
                    latitude: 45.025692501972046,
                    longitude: -0.797357611374686,
                    details: "Parking face au parc et la Mairie de Castelnau.",
                },
            },
            {
                name: "Parking de l'Église",
                address: "Place de l'Église, 33480 Castelnau-de-Médoc",
                details: "Parking de l'Église de Castelnau.",

                parking: {
                    status: "designated",
                    address: "Place de l'Église, 33480 Castelnau-de-Médoc",
                    latitude: 45.02632451719775,
                    longitude: -0.7988079646406245,
                    details: "Parking de l'Église de Castelnau.",
                },
            },
            {
                name: "Parking du côté de l'École",
                address: "12-4 Avenue du Stade, 33480 Castelnau-de-Médoc",
                details: "Parking du côté de l'École maternelle la Charmille.",

                parking: {
                    status: "designated",
                    address: "12-4 Avenue du Stade, 33480 Castelnau-de-Médoc",
                    latitude: 45.023744692925355,
                    longitude: -0.7986136038681463,
                    details: "Parking du côté de l'École maternelle la Charmille.",
                },
            },
        ],

        practicalInformation: {

            hasOpeningHours: false,

            regulations: {
                dogsOnLeash: true,
                dogsProhibited: false,
            },
        },

        risks: {
            processionaryCaterpillars: false,
            farmAnimals: false,
            cyanobacteria: false,
        },

        sources: [],

        lastVerifiedAt: "2026-12-05",
    },

    // La Gracieuse, Carcans
    {
        id: "la-gracieuse-carcans",
        name: "La Gracieuse",
        commune: "Carcans",
        postalCode: "33990",
        description:
            "Une longue balade au cœur de la forêt domaniale de Bombannes, en suivant principalement l'ancienne piste cyclable de la Gracieuse. Ce chemin traverse une vaste pinède et mène jusqu'à la maison forestière, puis à la plage sauvage de la Gracieuse, au bord du lac de Carcans-Hourtin. \n\nUn itinéraire agréable pour profiter du calme de la forêt et terminer la promenade avec un joli point de vue sur le lac.",

        seo: {
            title: "La Gracieuse à Carcans : balade chien en forêt | Girond’ogs",
            description:
                "Découvrez la Gracieuse à Carcans avec votre chien. Une promenade en forêt de pins sur l'ancienne piste cyclable mène jusqu'à une plage sauvage du lac.",
        },

        location: {
            latitude: 45.13009336430455,
            longitude: -1.1399758858410463,
        },

        images: {
            cover: "/images/places/la-gracieuse-carcans.webp",
            gallery: [
                "/images/places/la-gracieuse-carcans-gallery-01.webp",
                "/images/places/la-gracieuse-carcans-gallery-02.webp",
                "/images/places/la-gracieuse-carcans-gallery-03.webp",
                "/images/places/la-gracieuse-carcans-gallery-04.webp",
                "/images/places/la-gracieuse-carcans-gallery-05.webp",
                "/images/places/la-gracieuse-carcans-gallery-06.webp",
                "/images/places/la-gracieuse-carcans-gallery-07.webp",
                "/images/places/la-gracieuse-carcans-gallery-08.webp",
                "/images/places/la-gracieuse-carcans-gallery-09.webp",
                "/images/places/la-gracieuse-carcans-gallery-10.webp",
                "/images/places/la-gracieuse-carcans-gallery-11.jpg",
                "/images/places/la-gracieuse-carcans-gallery-12.jpg",
                "/images/places/la-gracieuse-carcans-gallery-13.jpg",
            ],
        },

        environment: {
            types: ["beach", "lake", "forest"],
            features: {
                shadedAreas: true,
                water: true,
                pineTrees: true,
            },
        },

        accesses: [
            {
                name: "Parking de la Gracieuse",
                address: "33121, La Gracieuse, 33990 Carcans",
                details: "Parking sous les pins tout proche du lac.",

                parking: {
                    status: "designated",
                    address: "33121, La Gracieuse, 33990 Carcans",
                    latitude: 45.106857812348665,
                    longitude: -1.1405194863111472,
                    details: "Parking sous les pins tout proche du lac.",
                },
            },
        ],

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

        lastVerifiedAt: "2026-12-04",
    },

    // Forêt communale de Saint-Aubin, Saint-Aubin-de-Médoc
    {
        id: "foret-communale-saint-aubin",
        name: "Forêt Communale de Saint Aubin",
        commune: "Saint-Aubin-de-Médoc",
        postalCode: "33160",
        description:
            "Une forêt principalement composée de très larges pare-feux qui offrent de longues allées dégagées pour se promener. Au milieu des pins, de petits sentiers traversants permettent de s'enfoncer dans les sous-bois et de rejoindre les différents pare-feux. On y trouve également quelques petits points d'eau qui viennent agrémenter les balades. \n\nPlusieurs itinéraires sont possibles, permettant de varier les parcours et la durée des promenades.",

        seo: {
            title: "Forêt de Saint-Aubin-de-Médoc : balade chien | Girond’ogs",
            description:
                "Explorez la forêt communale de Saint-Aubin-de-Médoc avec votre chien. Larges pare-feux, sentiers sous les pins et petits points d'eau permettent plusieurs itinéraires.",
        },

        location: {
            latitude: 44.9403431138758,
            longitude: -0.7763505763135111,
        },

        images: {
            cover: "/images/places/foret-communale-saint-aubin.jpg",
            gallery: [
                "/images/places/foret-communale-saint-aubin-gallery-01.webp",
                "/images/places/foret-communale-saint-aubin-gallery-02.jpeg",
                "/images/places/foret-communale-saint-aubin-gallery-03.jpeg",
                "/images/places/foret-communale-saint-aubin-gallery-04.webp",
                "/images/places/foret-communale-saint-aubin-gallery-05.webp",
            ],
        },

        environment: {
            types: ["forest", "pond"],
            features: {
                shadedAreas: false,
                water: true,
                pineTrees: true,
            },
        },

        accesses: [
            {
                name: "Route de Salaunes",
                address: "Route de Salaunes, 33160 Salaunes",
                details: "Petit parking en bord de route.",

                parking: {
                    status: "designated",
                    address: "Route de Salaunes, 33160 Salaunes",
                    latitude: 44.931877481833624,
                    longitude: -0.7697598075395259,
                    details: "Petit parking en bord de route.",
                },
            },
            {
                name: "Route de Salaunes 2",
                address: "Route de Salaunes, 33160 Salaunes",
                details: "Autre petit parking en bord de route.",

                parking: {
                    status: "designated",
                    address: "Route de Salaunes, 33160 Salaunes",
                    latitude: 44.931038616526216,
                    longitude: -0.7914168359928379,
                    details: "Autre petit parking en bord de route.",
                },
            },
            {
                name: "Forêt côté Salaunes",
                address: "Route de Saint-Raphaël, 33160 Salaunes",
                details: "Parking en bord de route proche forêt.",

                parking: {
                    status: "designated",
                    address: "Route de Salaunes, 33160 Salaunes",
                    latitude: 44.956326503022815,
                    longitude: -0.8112223726868572,
                    details: "Parking en bord de route proche forêt.",
                },
            },
        ],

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

        lastVerifiedAt: "2026-12-04",
    },

    // Sentier de découverte de St-Queyran, Saint-Laurent-Médoc
    {
        id: "sentier-decouverte-st-queyran",
        name: "Sentier de découverte de St-Queyran",
        commune: "Saint-Laurent-Médoc",
        postalCode: "33112",
        description:
            "Un joli sentier forestier qui traverse l'ancien domaine de Saint-Queyran, au cœur de la forêt médocaine. La promenade emprunte notamment une ancienne allée de parc bordée de magnifiques massifs de rhododendrons, qui offrent un superbe spectacle au printemps, particulièrement en avril et mai. \n\nUne balade agréable pour profiter du calme des sous-bois, avec la posibilité de longer le cours d'eau La Berle.",

        seo: {
            title: "Sentier de Saint-Queyran : balade chien en Médoc | Girond’ogs",
            description:
                "Découvrez le sentier de Saint-Queyran à Saint-Laurent-Médoc avec votre chien. Sous-bois, ancienne allée bordée de rhododendrons et proximité du cours d'eau La Berle.",
        },

        location: {
            latitude: 45.10156145985819,
            longitude: -0.8639856757906488,
        },
        images: {
            cover: "/images/places/sentier-decouverte-st-queyran.webp",
            gallery: [
                "/images/places/sentier-decouverte-st-queyran-gallery-01.jpg",
                "/images/places/sentier-decouverte-st-queyran-gallery-02.jpg",
                "/images/places/sentier-decouverte-st-queyran-gallery-03.webp",
                "/images/places/sentier-decouverte-st-queyran-gallery-04.webp",
                "/images/places/sentier-decouverte-st-queyran-gallery-05.jpg",
                "/images/places/sentier-decouverte-st-queyran-gallery-06.png",
                "/images/places/sentier-decouverte-st-queyran-gallery-07.png",
            ],
        },

        environment: {
            types: ["forest"],
            features: {
                shadedAreas: true,
                water: true,
                pineTrees: true,
            },
        },

        accesses: [
            {
                name: "Stationnement Sénajou",
                address: "447R+9HH Saint-Laurent-Médoc",
                details: "Stationnement au niveau des habitations au départ du sentier (plusieurs chiens se trouvent dans le jardin sur la gauche, ils peuvent beaucoup aboyer à notre passage).",

                parking: {
                    status: "not_designated",
                    address: "447R+9HH Saint-Laurent-Médoc",
                    latitude: 45.1133945778132,
                    longitude: -0.8584926303161703,
                    details: "Stationnement au niveau des habitations au départ du sentier (plusieurs chiens se trouvent dans le jardin sur la gauche, ils peuvent beaucoup aboyer à notre passage).",
                },
            },
            {
                name: "Stationnement Pudos",
                address: "Pudos, 33112 Saint-Laurent-Médoc",
                details: "Stationnement au niveau de la piste.",

                parking: {
                    status: "not_designated",
                    address: "Pudos, 33112 Saint-Laurent-Médoc",
                    latitude: 45.07637817425399,
                    longitude: -0.8464498063805296,
                    details: "Stationnement au niveau de la piste.",
                },
            },
        ],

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

        lastVerifiedAt: "2026-12-04",
    },

    // Plaine des Sports la Garosse, Saint-Sauveur (33250)
    {
        id: "plaine-des-sports-la-garosse",
        name: "Plaine des Sports la Garosse",
        commune: "Saint-Sauveur",
        postalCode: "33250",
        description:
            "Un vaste espace naturel boisé traversé par plusieurs chemins pédestres qui permettent de réaliser différentes boucles de promenade, pour un total d'environ 6 à 7 km selon l'itinéraire choisi. Les sentiers serpentent au milieu des bois et offrent un cadre agréable pour se promener au calme, à l'ombre des arbres. \n\nLe site dispose également d'un parcours de santé, d'aires de jeux et d'espaces de pique-nique.",

        seo: {
            title: "Plaine des Sports la Garosse : balade chien | Girond’ogs",
            description:
                "Découvrez la Plaine des Sports la Garosse à Saint-Sauveur avec votre chien. Plusieurs boucles forestières totalisant 6 à 7 km, avec parcours de santé et espaces de pique-nique.",
        },

        location: {
            latitude: 45.20818354821631,
            longitude: -0.7977853712907725,
        },
        images: {
            cover: "/images/places/plaine-des-sports-la-garosse.jpg",
            gallery: [
                "/images/places/plaine-des-sports-la-garosse-gallery-01.webp",
                "/images/places/plaine-des-sports-la-garosse-gallery-02.webp",
                "/images/places/plaine-des-sports-la-garosse-gallery-03.jpg",
                "/images/places/plaine-des-sports-la-garosse-gallery-04.jpeg",
            ],
        },
        environment: {
            types: ["forest", "prairie", "park"],
            features: {
                shadedAreas: true,
                water: false,
                pineTrees: true,
            },
        },
        accesses: [
            {
                name: "Parking de la Garosse",
                address: "21 Rte de la Garosse, 33250 Saint-Sauveur",
                details: "Grand parking de la Garosse entre le Centre de Loisirs et la salle des fêtes.",

                parking: {
                    status: "designated",
                    address: "21 Rte de la Garosse, 33250 Saint-Sauveur",
                    latitude: 45.20625311212219,
                    longitude: -0.7972793951182221,
                    details: "Grand parking de la Garosse entre le Centre de Loisirs et la salle des fêtes.",
                },
            },
        ],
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

        lastVerifiedAt: "2026-12-04",
    },

    // Forêt de Montalivet
    {
        id: "foret-communale-vendays-montalivet",
        name: "Forêt communale",
        commune: "Vendays-Montalivet",
        postalCode: "33930",
        description:
            "La forêt de Robin est un espace boisé, dans un environnement typique du Médoc, avec une végétation principalement composée de pins. C‘est un cadre naturel pour profiter d'une balade à l'ombre des arbres. Une voie verte reliant Vendays-Montalivet à Montalivet-les-Bains traverse notamment le secteur forestier et permet de profiter des environs à pied ou à vélo. \n\n🐕 Pour votre chien : pensez à prévoir de l'eau, notamment en période chaude, et restez attentifs aux cyclistes à proximité de la piste.",

        seo: {
            title: "Forêt de Robin à Vendays-Montalivet : balade chien | Girond’ogs",
            description:
                "Découvrez la forêt de Robin à Vendays-Montalivet avec votre chien. Pins, chemins forestiers et voie verte traversant le secteur. Attention aux chenilles processionnaires signalées.",
        },

        location: {
            latitude: 45.35082193575842,
            longitude: -1.1291604810173372,
        },

        images: {

            cover: "/images/places/foret-communale-vendays-montalivet.webp",

            gallery: [
                "/images/places/foret-communale-vendays-montalivet-gallery-01.webp",
                "/images/places/foret-communale-vendays-montalivet-gallery-02.webp",
                "/images/places/foret-communale-vendays-montalivet-gallery-03.webp",
                "/images/places/foret-communale-vendays-montalivet-gallery-04.webp",
                "/images/places/foret-communale-vendays-montalivet-gallery-05.webp",
                "/images/places/foret-communale-vendays-montalivet-gallery-06.jpeg",
                "/images/places/foret-communale-vendays-montalivet-gallery-07.jpeg",
            ],
        },

        environment: {
            types: ["forest", "urban"],
            features: {
                shadedAreas: true,
                water: false,
                pineTrees: true,
            },
        },

        accesses: [
            {
                name: "Stationnement Aire de jeux",
                address: "Lède de Montalivet, 33930 Vendays-Montalivet",
                details: "Stationnement le long de la route donnant sur une plaine avant la forêt.",

                parking: {
                    name: "Stationnement Aire de jeux",
                    status: "not_designated",
                    address: "Lède de Montalivet, 33930 Vendays-Montalivet",
                    latitude: 45.36270418004131,
                    longitude: -1.1008921456429666,
                    details: "Stationnement le long de la route donnant sur une plaine avant la forêt.",
                },
            },
            {
                name: "Stationnement entrée forêt",
                address: "Route de Montalivet, 33930 Vendays-Montalivet",
                details: "Stationnement à côté du Centre equestre de Perigueys, MONTALIVET EQUITATION.",

                parking: {
                    name: "Stationnement entrée forêt",
                    status: "not_designated",
                    address: "Route de Montalivet, 33930 Vendays-Montalivet",
                    latitude: 45.374559383705865,
                    longitude: -1.1327226300488749,
                    details: "Stationnement à côté du Centre equestre de Perigueys, MONTALIVET EQUITATION.",
                },
            },
        ],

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
            cyanobacteria: false,
        },

        processionaryCaterpillarsReport: {
            level: "reported",
            date: "2026-12-08",
            description: "Présence de chenilles processionnaires signalée au niveau de la piste cyclable.",
            photos: [
                "/images/reports/chenilles/montalivet-chenilles-2026-12-03_01.png",
                "/images/reports/chenilles/montalivet-chenilles-2026-12-03_02.png",
                "/images/reports/chenilles/montalivet-chenilles-2026-12-03_03.png",
            ],
        },

        sources: [],

        lastVerifiedAt: "2026-12-08",
    },

    // Forêt de Sadirac
    {
        id: "foret-pimpine-sadirac",
        name: "Forêt de la Pimpine",
        commune: "Sadirac",
        postalCode: "33670",
        description:
            "Située derrière la Maison du Patrimoine Naturel du Créonnais à Sadirac, cette balade permet de profiter d'un cadre verdoyant et ombragé au cœur de la vallée de la Pimpine. \n\nDes chemins traversent les bois et longent par endroits la rivière La Pimpine, offrant un environnement agréable pour se promener. La piste cyclable Roger Lapébie passe également à proximité et permet de prolonger la sortie.",

        seo: {
            title: "Forêt alluviale de Sadirac : balade avec son chien en Gironde | Girond’ogs",
            description:
                "Découvrez la forêt alluviale de Sadirac, une balade ombragée avec votre chien le long de la Pimpine, près de la piste cyclable Roger Lapébie.",
        },

        location: {
            latitude: 44.779685850269836,
            longitude: -0.4050150292896671,
        },

        images: {
            cover: "/images/places/foret-pimpine-sadirac.webp",
            gallery: [
                "/images/places/foret-pimpine-sadirac-gallery-01.jpg",
                "/images/places/foret-pimpine-sadirac-gallery-02.jpg",
                "/images/places/foret-pimpine-sadirac-gallery-03.webp",
                "/images/places/foret-pimpine-sadirac-gallery-04.webp",
                "/images/places/foret-pimpine-sadirac-gallery-05.webp",
                "/images/places/foret-pimpine-sadirac-gallery-06.jpg",
                "/images/places/foret-pimpine-sadirac-gallery-07.webp",
                "/images/places/foret-pimpine-sadirac-gallery-08.webp",
            ],
        },

        environment: {
            types: ["forest", "urban"],
            features: {
                shadedAreas: true,
                water: true,
                pineTrees: false,
            },
        },

        accesses: [
            {
                name: "Parking Maison du Patrimoine",
                address: "23 Route de Créon 33670 Sadirac",
                details: "Parking devant la Maison du Patrimoine Naturel du Créonnais.",

                parking: {
                    name: "Parking Maison du Patrimoine",
                    status: "designated",
                    address: "23 Route de Créon 33670 Sadirac",
                    latitude: 44.78093426748676,
                    longitude: -0.4059420731702655,
                    details: "Parking devant la Maison du Patrimoine Naturel du Créonnais.",
                },
            },
            {
                name: "Stationnement côté forêt",
                address: "13 D115E8, 33670 Sadirac",
                details: "Stationnement en bord de route de Créon à l'entrée de la forêt de Sadirac.",

                parking: {
                    name: "Stationnement côté forêt",
                    status: "designated",
                    address: "13 D115E8, 33670 Sadirac",
                    latitude: 44.78117317600825,
                    longitude: -0.40813745066366797,
                    details: "Stationnement en bord de route de Créon à l'entrée de la forêt de Sadirac.",
                },
            },
        ],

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

        lastVerifiedAt: "2026-12-10",
    },

    // Parc de la Mairie, Artigues-près-de-Bordeaux
    {
        id: "parc-de-la-mairie-artigues",
        name: "Parc de la Mairie",
        commune: "Artigues-près-Bordeaux",
        postalCode: "33370",
        description:
            "Le parc de la Mairie est un vaste espace vert situé à Artigues-près-Bordeaux, avec ses grandes pelouses, ses allées arborées et ses espaces boisés, il offre un cadre agréable entre nature et ville. Le parc abrite également un petit étang de pêche, traversé par le ruisseau du Desclaux, ainsi que de beaux arbres anciens. Plusieurs cheminements permettent de se promener et de profiter des différents espaces du parc.",

        seo: {
            title: "Parc de la Mairie à Artigues : balade avec son chien | Girond’ogs",
            description:
                "Découvrez le parc de la Mairie à Artigues-près-Bordeaux : un grand espace vert avec étang, bois et allées arborées pour une promenade avec votre chien.",
        },

        location: {
            latitude: 44.85990455689936,
            longitude: -0.49505615789841056,
        },

        images: {
            cover: "/images/places/parc-de-la-mairie-artigues.jpg",
            gallery: [
                "/images/places/parc-de-la-mairie-artigues-gallery-01.jpeg",
                "/images/places/parc-de-la-mairie-artigues-gallery-02.jpeg",
                "/images/places/parc-de-la-mairie-artigues-gallery-03.jpg",
                "/images/places/parc-de-la-mairie-artigues-gallery-04.jpg",
                "/images/places/parc-de-la-mairie-artigues-gallery-05.jpg",
                "/images/places/parc-de-la-mairie-artigues-gallery-06.jpeg",
            ],
        },

        environment: {
            types: ["forest", "urban", "park", "prairie"],
            features: {
                shadedAreas: true,
                water: true,
                pineTrees: false,
            },
        },

        accesses: [
            {
                name: "Parking de l'Église",
                address: "Allée Betailhe 33370 Artigues-près-Bordeaux",
                details: "Parking au niveau des Jardins de l'Église Romane et de l'Église Saint-Seurin.",

                parking: {
                    name: "Parking de l'Église",
                    status: "designated",
                    address: "Allée Betailhe 33370 Artigues-près-Bordeaux",
                    latitude: 44.85894846995998,
                    longitude: -0.49798785089142644,
                    details: "Parking au niveau des Jardins de l'Église Romane et de l'Église Saint-Seurin.",
                },
            },
            {
                name: "Parking espaces scolaires et périscolaires",
                address: "Allée du Parc 33370 Artigues-près-Bordeaux",
                details: "Plusieurs parkings au centre des espaces scolaires (Ecole Maternelle de la Plaine, Ecole Elémentaire du Parc) et périscolaires (ALPE, Société de Jeunesse d'Artigues).",

                parking: {
                    name: "Parking espaces scolaires et périscolaires",
                    status: "designated",
                    address: "Allée du Parc 33370 Artigues-près-Bordeaux",
                    latitude: 44.863686811830455,
                    longitude: -0.4916396630136301,
                    details: "Plusieurs parkings au centre des espaces scolaires (Ecole Maternelle de la Plaine, Ecole Elémentaire du Parc) et périscolaires (ALPE, Société de Jeunesse d'Artigues).",
                },
            },
            {
                name: "Parking Pont du Ruisseau",
                address: "34-36 Avenue de l'Église Romanec 33370 Artigues-près-Bordeaux",
                details: "Parking de terre blanche au niveau du Pont au-dessus du ruisseau Desclaux.",

                parking: {
                    name: "Parking Pont du Ruisseau",
                    status: "designated",
                    address: "34-36 Avenue de l'Église Romane 33370 Artigues-près-Bordeaux",
                    latitude: 44.863309956251285,
                    longitude: -0.49702956356400135,
                    details: "Parking de terre blanche au niveau du Pont au-dessus du ruisseau Desclaux.",
                },
            },
        ],

        practicalInformation: {

            hasOpeningHours: false,

            regulations: {
                dogsOnLeash: true,
                dogsProhibited: false,
            },
        },

        risks: {
            processionaryCaterpillars: false,
            farmAnimals: false,
            cyanobacteria: false,
        },


        sources: [],

        lastVerifiedAt: "2026-12-10",
    },

    // Bois de Loc Boué, Bouliac
    {
        id: "bois-loc-boue",
        name: "Bois De Loc Boué",
        commune: "Bouliac",
        postalCode: "33270",
        description:
            "Le bois de Loc Boué est un vaste espace naturel situé à Bouliac, sa forêt très variée offre de nombreux chemins et sentiers à explorer, avec des paysages qui changent au fil de la promenade. \n\nLe terrain est vallonné et certaines portions montent bien ! Au fil des chemins, vous pourrez également apercevoir des prairies où pâturent des vaches ou des chevaux. Plusieurs accès à des points d'eau sont présents dans le secteur. \n\nAprès plusieurs jours de pluie, les chemins peuvent devenir très boueux et glissants.",

        seo: {
            title: "Bois de Loc Boué à Bouliac : balade avec son chien | Girond’ogs",
            description:
                "Explorez le bois de Loc Boué à Bouliac avec votre chien : sentiers forestiers, chemins vallonnés, points d'eau et prairies avec animaux.",
        },

        location: {
            latitude: 44.81354694048851,
            longitude: -0.4949527805552054,
        },

        images: {
            cover: "/images/places/bois-loc-boue.webp",
            gallery: [
                "/images/places/bois-loc-boue-gallery-01.webp",
                "/images/places/bois-loc-boue-gallery-02.webp",
                "/images/places/bois-loc-boue-gallery-03.webp",
                "/images/places/bois-loc-boue-gallery-04.webp",
                "/images/places/bois-loc-boue-gallery-05.webp",
                "/images/places/bois-loc-boue-gallery-06.webp",
                "/images/places/bois-loc-boue-gallery-07.webp",
                "/images/places/bois-loc-boue-gallery-08.webp",
                "/images/places/bois-loc-boue-gallery-09.webp",
                "/images/places/bois-loc-boue-gallery-10.webp",
                "/images/places/bois-loc-boue-gallery-11.webp",
                "/images/places/bois-loc-boue-gallery-12.webp",
                "/images/places/bois-loc-boue-gallery-13.webp",
                "/images/places/bois-loc-boue-gallery-14.webp",
                "/images/places/bois-loc-boue-gallery-15.webp",
                "/images/places/bois-loc-boue-gallery-16.webp",
                "/images/places/bois-loc-boue-gallery-17.webp",
                "/images/places/bois-loc-boue-gallery-18.webp",
                "/images/places/bois-loc-boue-gallery-19.webp",
                "/images/places/bois-loc-boue-gallery-20.webp",
            ],
        },

        environment: {
            types: ["forest", "prairie"],
            features: {
                shadedAreas: true,
                water: true,
                pineTrees: false,
            },
        },

        accesses: [
            {
                name: "Stationnement Rue Boris Vian",
                address: "Rue Boris Vian 33270 Bouliac",
                details: "Entrée via le pont en bois donnant sur la plaine.",

                parking: {
                    name: "Stationnement Rue Boris Vian",
                    status: "designated",
                    address: "Rue Boris Vian 33270 Bouliac",
                    latitude: 44.81271699241669,
                    longitude: -0.49585761081584806,
                    details: "Rue Boris Vian 33270 Bouliac.",
                },
            },
            {
                name: "Entrée côté forêt limite Carignan",
                address: "14 allée du ruisseau 33270 Bouliac",
                details: "Parking dans le lotissement.",

                parking: {
                    name: "Entrée côté forêt limite Carignan",
                    status: "designated",
                    address: "14 allée du ruisseau 33270 Bouliac",
                    latitude: 44.822212574557824,
                    longitude: -0.48007256545974025,
                    details: "Parking dans le lotissement.",
                },
            },
            {
                name: "Parking côté Carignan",
                address: "11-7 Av. de Cassiopée, 33360 Carignan-de-Bordeaux",
                details: "Parking à côté du cimetière avec petit passage rejoignant le Parcours de Santé.",

                parking: {
                    name: "Parking côté Carignan",
                    status: "designated",
                    address: "11-7 Av. de Cassiopée, 33360 Carignan-de-Bordeaux",
                    latitude: 44.82002275923881,
                    longitude: -0.47619267949193017,
                    details: "Parking à côté du cimetière avec petit passage rejoignant le Parcours de Santé.",
                },
            },
        ],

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

        lastVerifiedAt: "2026-12-10",
    },

    // Lac de la Blanche, Ambarès-la-Grave
    {
        id: "lac-de-la-blanche-ambares",
        name: "Lac de la Blanche",
        commune: "Ambarès-la-Grave",
        postalCode: "33440",
        description:
            "Le lac de la Blanche est un vaste espace naturel composé de plusieurs étangs entourés de zones boisées et de prairies. C'est un endroit agréable pour profiter d'une balade au bord de l'eau, dans un environnement ouvert où la nature occupe une place importante. \n\n Plusieurs chemins permettent de longer les étangs et de profiter de différents points de vue sur l'eau. Les rives enherbées, les arbres et les espaces de pique-nique offrent plusieurs possibilités pour faire une pause et explorer les environs. \n\nLe lieu est fréquenté par des pêcheurs, des promeneurs, des joggeurs et des cyclistes.",

        seo: {
            title: "Lac de la Blanche à Ambarès : balade avec son chien | Girond’ogs",
            description:
                "Découvrez le lac de la Blanche à Ambarès-et-Lagrave : une balade avec votre chien entre étangs, chemins boisés et espaces naturels près de Bordeaux.",
        },

        location: {
            latitude: 44.943052357420164,
            longitude: -0.5143187402626367,
        },

        images: {
            cover: "/images/places/lac-de-la-blanche-ambares.jpg",
            gallery: [
                "/images/places/lac-de-la-blanche-ambares-gallery-01.jpg",
                "/images/places/lac-de-la-blanche-ambares-gallery-02.jpg",
                "/images/places/lac-de-la-blanche-ambares-gallery-03.jpg",
                "/images/places/lac-de-la-blanche-ambares-gallery-04.jpg",
                "/images/places/lac-de-la-blanche-ambares-gallery-05.webp",
                "/images/places/lac-de-la-blanche-ambares-gallery-06.webp",
                "/images/places/lac-de-la-blanche-ambares-gallery-07.webp",
                "/images/places/lac-de-la-blanche-ambares-gallery-08.webp",
                "/images/places/lac-de-la-blanche-ambares-gallery-09.webp",
                "/images/places/lac-de-la-blanche-ambares-gallery-10.webp",
                "/images/places/lac-de-la-blanche-ambares-gallery-11.webp",
                "/images/places/lac-de-la-blanche-ambares-gallery-12.webp",
                "/images/places/lac-de-la-blanche-ambares-gallery-13.webp",
                "/images/places/lac-de-la-blanche-ambares-gallery-14.jpg",
                "/images/places/lac-de-la-blanche-ambares-gallery-15.jpg",
                "/images/places/lac-de-la-blanche-ambares-gallery-16.jpg",
            ],
        },

        environment: {
            types: ["forest", "prairie", "urban"],
            features: {
                shadedAreas: true,
                water: true,
                pineTrees: false,
            },
        },

        accesses: [
            {
                name: "Stationnement sentier Lac de la Blanche",
                address: "Chemin de la Palue de la Blanche, 33440 Ambarès-et-Lagrave",
                details: "Stationnement devant la barrière qui donne sur le sentier pour la boucle du Lac de la Blanche.",

                parking: {
                    name: "Stationnement sentier Lac de la Blanche",
                    status: "not_designated",
                    address: "Chemin de la Palue de la Blanche, 33440 Ambarès-et-Lagrave",
                    latitude: 44.9428624700071,
                    longitude: -0.5143564534842427,
                    details: "Stationnement devant la barrière qui donne sur le sentier pour la boucle du Lac de la Blanche.",
                },
            },
            {
                name: "Parking au centre du Lac de la Blanche",
                address: "Chemin de Beaujet, 33440 Ambarès-et-Lagrave",
                details: "Parking au nord traversant entre les différents plans d'eau.",

                parking: {
                    name: "Parking au centre du Lac de la Blanche",
                    status: "designated",
                    address: "Chemin de Beaujet, 33440 Ambarès-et-Lagrave",
                    latitude: 44.947578149818646,
                    longitude: -0.5172970663040882,
                    details: "Parking au nord traversant entre les différents plans d'eau.",
                },
            },
        ],

        practicalInformation: {

            hasOpeningHours: false,

            regulations: {
                dogsOnLeash: true,
                dogsProhibited: false,
            },
        },

        risks: {
            processionaryCaterpillars: false,
            farmAnimals: false,
            cyanobacteria: false,
        },


        sources: [],

        lastVerifiedAt: "2026-12-10",
    },

    // La Ceinture Verte, Pompignac
    {
        id: "ceinture-verte-pompignac",
        name: "La Ceinture Verte",
        commune: "Pompignac",
        postalCode: "33370",
        description:
            "Cette balade permet de profiter des chemins boisés de Pompignac, dans un environnement naturel faisant partie de la Ceinture Verte, un itinéraire qui entoure le village et alterne entre forêt et campagne. \n\nDe nombreux chemins permettent de se promener au milieu de la forêt et de profiter d'un cadre verdoyant, à proximité du parc de Cadouin (Attention celui-ci, avec son aire de jeux et ses espaces aménagés, est interdit aux chiens).",

        seo: {
            title: "Forêt de Pompignac appelée La Ceinture Verte / La découVerte : balade avec son chien en Gironde | Girond’ogs",
            description:
                "Découvrez les chemins boisés de la Ceinture Verte à Pompignac pour une balade avec votre chien, entre forêt et campagne, près de Bordeaux.",
        },

        location: {
            latitude: 44.8541656302928,
            longitude: -0.43712234459922417,
        },

        images: {
            cover: "/images/places/ceinture-verte-pompignac.jpg",
            gallery: [
                "/images/places/ceinture-verte-pompignac-gallery-01.jpg",
                "/images/places/ceinture-verte-pompignac-gallery-02.jpg",
                "/images/places/ceinture-verte-pompignac-gallery-03.jpg",
                "/images/places/ceinture-verte-pompignac-gallery-04.jpg",
                "/images/places/ceinture-verte-pompignac-gallery-05.jpg",
                "/images/places/ceinture-verte-pompignac-gallery-06.jpg",
                "/images/places/ceinture-verte-pompignac-gallery-07.webp",

            ],
        },

        environment: {
            types: ["forest", "prairie", "urban"],
            features: {
                shadedAreas: true,
                water: true,
                pineTrees: false,
            },
        },

        accesses: [
            {
                name: "Stationnement côté plaine",
                address: "Lot. le Parc Saint-Martin, 33370 Pompignac",
                details: "Stationnement devant un petit sentier au niveau du panneau Parc communal.",

                parking: {
                    name: "Stationnement côté plaine",
                    status: "not_designated",
                    address: "Lot. le Parc Saint-Martin, 33370 Pompignac",
                    latitude: 44.8541656302928,
                    longitude: -0.43712234459922417,
                    details: "Stationnement devant un petit sentier au niveau du panneau Parc communal.",
                },
            }
        ],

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

        lastVerifiedAt: "2026-12-11",
    },

    // Vignes du Château Pey La Tour Salleboeuf
    {
        id: "vignes-chateau-pey-la-tour-salleboeuf",
        name: "Boucle des vignes du Château Pey La Tour",
        commune: "Salleboeuf",
        postalCode: "33370",
        description:
            "Cette balade permet de découvrir les paysages viticoles de l'Entre-deux-Mers. Le parcours traverse notamment les vignes du Château Pey La Tour et offre de jolies vues sur les domaines viticoles et la campagne environnante. \n\nLe chemin alterne entre passages au milieu des vignes, petites routes et sentiers boisés, avec quelques portions vallonnées. Une promenade agréable pour changer des balades en forêt et profiter de paysages ouverts.",

        seo: {
            title: "Balade dans les vignes à Sallebœuf avec son chien | Girond’ogs",
            description:
                "Découvrez une balade au départ du cimetière de Sallebœuf, entre les vignes du Château Pey La Tour, chemins boisés et paysages vallonnés.",
        },

        location: {
            latitude: 44.84717430378,
            longitude: -0.39224512814316637,
        },

        images: {
            cover: "/images/places/vignes-chateau-pey-la-tour-salleboeuf.jpg",
            gallery: [
                "/images/places/vignes-chateau-pey-la-tour-salleboeuf-gallery-01.webp",
                "/images/places/vignes-chateau-pey-la-tour-salleboeuf-gallery-02.webp",
                "/images/places/vignes-chateau-pey-la-tour-salleboeuf-gallery-03.jpg",
                "/images/places/vignes-chateau-pey-la-tour-salleboeuf-gallery-04.jpg",

            ],
        },

        environment: {
            types: ["vineyard", "forest"],
            features: {
                shadedAreas: false,
                water: true,
                pineTrees: false,
            },
        },

        accesses: [
            {
                name: "Parking du cimetière",
                address: "8 Rue des Carbouneires, 33370 Sallebœuf",
                details: "Parking au niveau du cimetière de Salleboeuf donnant accès aux vignes.",

                parking: {
                    name: "Parking du cimetière",
                    status: "designated",
                    address: "8 Rue des Carbouneires, 33370 Sallebœuf",
                    latitude: 44.842676990997994,
                    longitude: -0.39388177955357756,
                    details: "Parking au niveau du cimetière de Salleboeuf donnant accès aux vignes.",
                },
            }
        ],

        practicalInformation: {

            hasOpeningHours: false,

            regulations: {
                dogsOnLeash: false,
                dogsProhibited: false,
            },

            temporaryConditions: [

                // Événement(s) organisé(s) sur le lieu

                // Fermetures exceptionnelles
                {
                    // Accès interdit durant une période 
                    id: "acces_interdit_2026_2027",
                    type: "access-ban",
                    startDate: "2026-09-26",
                    endDate: "2027-03-01",
                    description: "Accès interdit au public du deuxième week-end de septembre jusqu'au mois de mars, conformément à la signalisation sur place.",
                    source: {
                        name: "Panneau en bois portant le logo de la Gironde, au début des vignes ‘‘en accord avec le propriétaire, l'accès n'est pas autorisé à partir du 2eme WE de septembre jusqu'à mars‘‘",
                    },
                },
            ],
        },

        risks: {
            processionaryCaterpillars: false,
            farmAnimals: false,
            cyanobacteria: false,
        },


        sources: [],

        lastVerifiedAt: "2026-12-11",
    },

    // Étang des Sources, Cénac
    {
        id: "etang-des-sources-cenac",
        name: "Étang des Sources",
        commune: "Cénac",
        postalCode: "33360",
        description:
            "L'étang des Sources est un joli coin de nature situé à proximité de Cénac et de Latresne, au bord du ruisseau de la Pimpine. Ce long plan d'eau, entouré de végétation, offre un cadre paisible pour une petite balade au calme. \n\nUn chemin permet de profiter des abords de l'étang, le site est également apprécié des pêcheurs et dispose d'espaces pour pique-niquer. \n\nAttention à la faune présente sur l'étang et aux pêcheurs installés sur les berges. La qualité de l'eau n'est pas garantie.",

        seo: {
            title: "Étang des Sources à Cénac : balade avec son chien | Girond’ogs",
            description:
                "Découvrez l'étang des Sources à Cénac, un coin de nature paisible pour une balade avec votre chien entre eau, végétation et faune locale.",
        },

        location: {
            latitude: 44.785033601612646,
            longitude: -0.48105082785818715,
        },

        images: {
            cover: "/images/places/etang-des-sources-cenac.webp",
            gallery: [
                "/images/places/etang-des-sources-cenac-gallery-01.jpeg",
                "/images/places/etang-des-sources-cenac-gallery-02.jpeg",
                "/images/places/etang-des-sources-cenac-gallery-03.jpg",
                "/images/places/etang-des-sources-cenac-gallery-04.jpeg",
                "/images/places/etang-des-sources-cenac-gallery-05.webp",
                "/images/places/etang-des-sources-cenac-gallery-06.webp",
                "/images/places/etang-des-sources-cenac-gallery-07.webp",
                "/images/places/etang-des-sources-cenac-gallery-08.webp",
                "/images/places/etang-des-sources-cenac-gallery-09.webp",
            ],
        },

        environment: {
            types: ["urban", "forest", "pond", "vineyard"],
            features: {
                shadedAreas: false,
                water: true,
                pineTrees: false,
            },
        },

        accesses: [
            {
                name: "Parking de l'Étang des Sources",
                address: "Allée Bernadotte, 33360 Cénac",
                details: "Parking au départ de l'étang et de la piste cyclable. ⚠️ Hauteur de parking de 2m.",

                parking: {
                    name: "Parking de l'Étang des Sources",
                    status: "designated",
                    address: "Allée Bernadotte, 33360 Cénac",
                    latitude: 44.785837822033834,
                    longitude: -0.4777379388594988,
                    details: "Parking au départ de l'étang et de la piste cyclable. ⚠️ Hauteur de parking de 2m.",
                },
            }
        ],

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

        lastVerifiedAt: "2026-12-11",
    },

    // Parc de l'Ermitage, Lormont
    {
        id: "parc-ermitage-lormont",
        name: "Parc de l'Ermitage",
        commune: "Lormont",
        postalCode: "33310",
        description:
            "Le parc de l’Ermitage est un vaste espace naturel situé sur les coteaux de Lormont, offrant de superbes points de vue sur Bordeaux et la Garonne. \n\nLe parc propose un environnement varié mêlant bois, sentiers, prairies, zones humides et grand lac. Ses chemins permettent de profiter de jolis panoramas tout au long du parcours. \n\nLe relief est assez marqué : certains chemins présentent des montées et des passages en pente.",

        seo: {
            title:
                "Parc de l’Ermitage à Lormont : balade avec son chien | Girond’ogs",
            description:
                "Découvrez le parc de l’Ermitage à Lormont avec votre chien : sentiers boisés, lac, nature et magnifiques points de vue sur Bordeaux et la Garonne.",
        },

        location: {
            latitude: 44.87237674813685,
            longitude: -0.5343616142255307,
        },

        images: {
            cover: "/images/places/parc-ermitage-lormont.jpeg",
            gallery: [
                "/images/places/parc-ermitage-lormont-gallery-01.jpg",
                "/images/places/parc-ermitage-lormont-gallery-02.webp",
                "/images/places/parc-ermitage-lormont-gallery-03.jpeg",
                "/images/places/parc-ermitage-lormont-gallery-04.jpeg",
                "/images/places/parc-ermitage-lormont-gallery-05.jpg",
                "/images/places/parc-ermitage-lormont-gallery-06.png",
                "/images/places/parc-ermitage-lormont-gallery-07.webp",
                "/images/places/parc-ermitage-lormont-gallery-08.webp",
                "/images/places/parc-ermitage-lormont-gallery-09.webp",
                "/images/places/parc-ermitage-lormont-gallery-10.webp",
                "/images/places/parc-ermitage-lormont-gallery-11.webp",
                "/images/places/parc-ermitage-lormont-gallery-12.webp",
                "/images/places/parc-ermitage-lormont-gallery-13.webp",
                "/images/places/parc-ermitage-lormont-gallery-14.webp",
            ],
        },

        environment: {
            types: ["urban", "forest"],
            features: {
                shadedAreas: false,
                water: true,
                pineTrees: false,
            },
        },

        accesses: [
            {
                name: "Entrée Impasse",
                address: "11-1 Impasse de Lescalle, 33310 Lormont",
                details: "Stationnement au début de l'impasse de Lescalle qui rejoint une entrée du parc via un sentier.",

                parking: {
                    name: "Entrée Impasse",
                    status: "not_designated",
                    address: "11-1 Impasse de Lescalle, 33310 Lormont",
                    latitude: 44.872160432175725,
                    longitude: -0.5288653003062141,
                    details: "Stationnement au début de l'impasse de Lescalle qui rejoint une entrée du parc via un sentier.",
                },
            },
            {
                name: "Parking Ferme des Iris",
                address: "7 Rue de la Verdière, 33310 Lormont",
                details: "Parking au niveau de la Ferme des Iris et des installations sportives.",

                parking: {
                    name: "Parking Ferme des Iris",
                    status: "designated",
                    address: "7 Rue de la Verdière, 33310 Lormont",
                    latitude: 44.86850775853604,
                    longitude: -0.5307301274794952,
                    details: "Parking au niveau de la Ferme des Iris et des installations sportives.",
                },
            },
            {
                name: "Entrée Buttinière",
                address: "VF8G+6CQ Lormont",
                details: "Entrée sentier ‘‘Zzz‘‘ qui rejoint le Parc de l'Ermitage.",

                parking: {
                    name: "Entrée Buttinière",
                    status: "not_designated",
                    address: "VF8G+6CQ Lormont",
                    latitude: 44.86559039715879,
                    longitude: -0.5238586277403833,
                    details: "Entrée sentier ‘‘Zzz‘‘ qui rejoint le Parc de l'Ermitage.",
                },
            }
        ],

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

        lastVerifiedAt: "2026-12-11",
    },

    // Lac de Lamothe, Hostens
    {
        id: "lac_hostens",
        name: "Lac de Lamothe",
        commune: "Hostens",
        postalCode: "33125",
        description:
            "Situé à 45 km au sud de Bordeaux, le domaine de loisirs d'Hostens en pleine forêt des Landes girondines, offre un espace naturel de 730 hectares comprenant 5 lacs. \n\n Le site accueille également une base nautique et une plage aménagée pour la baignade. Le domaine est ouvert toute l’année. Entrée et parkings gratuits.",

        seo: {
            title: "Lac de Lamothe à Hostens – Balade au bord du lac avec son chien | Girond’ogs",
            description:
                "Découvrez le lac de Lamothe à Hostens : forêt de pins, chemins naturels et espaces de pique-nique. Chiens acceptés, hors plages.",
        },

        location: {
            latitude: 44.50038477817079,
            longitude: -0.6514259192164994,
        },

        images: {
            cover: "/images/places/lac-hostens.webp",
            gallery: [
                "/images/places/lac-hostens-gallery-01.jpg",
                "/images/places/lac-hostens-gallery-02.jpg",
                "/images/places/lac-hostens-gallery-03.jpg",
                "/images/places/lac-hostens-gallery-04.webp",
                "/images/places/lac-hostens-gallery-05.webp",
                "/images/places/lac-hostens-gallery-06.jpg",
                "/images/places/lac-hostens-gallery-07.jpg",
                "/images/places/lac-hostens-gallery-08.webp",
                "/images/places/lac-hostens-gallery-09.webp",
                "/images/places/lac-hostens-gallery-10.webp",
                "/images/places/lac-hostens-gallery-11.jpg",
                "/images/places/lac-hostens-gallery-12.webp",
                "/images/places/lac-hostens-gallery-13.png",
                "/images/places/lac-hostens-gallery-14.webp",
                "/images/places/lac-hostens-gallery-15.jpeg",
            ],
        },

        environment: {
            types: ["forest", "lake"],
            features: {
                shadedAreas: true,
                water: true,
                pineTrees: true,
            },
        },

        accesses: [
            {
                name: "Parking principal",
                address: "D3, 33125 Hostens",
                details: "Parking aménagé sous les pins, juste à côté de la plage principale.",

                parking: {
                    name: "Parking principal",
                    status: "designated",
                    address: "D3, 33125 Hostens",
                    latitude: 44.4973417328427,
                    longitude: -0.6495581234490589,
                    details: "Parking aménagé sous les pins, juste à côté de la plage principale.",
                },
            },
            {
                name: "Parking Petit Lac de Bernadas",
                address: "D5, 33125 Hostens",
                details: "Parking donnant sur la forêt entre le Petit Lac de Bernadas et au nord du Lac de Lamothe.",

                parking: {
                    name: "Parking Petit Lac de Bernadas",
                    status: "designated",
                    address: "D5, 33125 Hostens",
                    latitude: 44.50403985396448,
                    longitude: -0.6464196479202912,
                    details: "Parking donnant sur la forêt entre le Petit Lac de Bernadas et au nord du Lac de Lamothe.",
                },
            },
            {
                name: "Parking Forêt",
                address: "D651, 33125 Hostens",
                details: "Parking aménagé en pleine forêt de pins. ⚠️ Hauteur de 2m10.",

                parking: {
                    name: "Stationnement forêt",
                    status: "designated",
                    address: "D651, 33125 Hostens",
                    latitude: 44.50077706887983,
                    longitude: -0.6371519005456314,
                    details: "Parking aménagé en pleine forêt de pins. ⚠️ Hauteur de 2m10.",
                },
            }
        ],

        practicalInformation: {
            hasOpeningHours: false,


            regulations: {
                dogsOnLeash: false,
                dogsProhibited: false,
            },


            temporaryConditions: [

                // Événement(s) organisé(s) sur le lieu
                {
                    // Triathlon du 03/10/2027
                    id: "triathlon-2027",
                    type: "event",
                    name: "Triathlon",
                    startDate: "2027-10-03",
                    description: "Événement sportif organisé par SAGC Triathlon sur le site.",
                    source: {
                        name: "Site de la FFTRI",
                        url: "https://fftri.t2area.com/calendrier/gironde-team-challenge.html",
                    },
                },

                // Fermetures exceptionnelles
                {
                    // Fermeture au public pour "réguler la population des sangliers"
                    id: "regulation-sangliers-2026-2027",
                    type: "scheduled-closure",
                    dates: [
                        {
                            date: "2026-12-01",
                            startTime: "08:00",
                            endTime: "16:00",
                        },
                        {
                            date: "2027-01-05",
                            startTime: "08:00",
                            endTime: "16:00",
                        },
                        {
                            date: "2027-02-09",
                            startTime: "08:00",
                            endTime: "16:00",
                        },
                    ],
                    reason: "Fermeture exceptionnelle du domaine départemental d'Hostens et des Lagunes du Gat Mort pour réguler la population des sangliers.",
                    source: {
                        name: "Site du Département de la Gironde",
                        url: "https://gironde.fr/la-transition-ecologique/domaine-nature-et-de-loisirs-dhostens?utm_source=chatgpt.com"
                    },
                },
            ],
        },

        risks: {
            processionaryCaterpillars: false,
            farmAnimals: false,
            cyanobacteria: false,
        },


        sources: [],

        lastVerifiedAt: "2026-12-18",
    },

    // Bois des Sources du Peugue, Pessac
    {
        id: "bois-du-peugue-pessac",
        name: "Bois des Sources du Peugue",
        commune: "Pessac",
        postalCode: "33600",
        description:
            "Le Bois des Sources du Peugue est un vaste espace naturel composé de forêts de pins et de feuillus, et de plusieurs points d'eau. \n\nDe nombreux chemins traversent le bois, notamment une boucle balisée d'environ 3 km. On y trouve également un étang avec une passerelle en bois, des aires de pique-nique et des espaces de jeux.",

        seo: {
            title: "Bois des Sources du Peugue à Pessac – Balade en forêt avec son chien | Girond’ogs",
            description:
                "Découvrez le Bois des Sources du Peugue à Pessac : 113 hectares de forêt, étang, chemins ombragés et espaces naturels.",
        },

        location: {
            latitude: 44.78598899827431,
            longitude: -0.7046934613072072,
        },

        images: {
            cover: "/images/places/bois-du-peugue-pessac.jpeg",
            gallery: [
                "/images/places/bois-du-peugue-pessac-gallery-01.jpeg",
                "/images/places/bois-du-peugue-pessac-gallery-02.jpeg",
                "/images/places/bois-du-peugue-pessac-gallery-03.jpeg",
                "/images/places/bois-du-peugue-pessac-gallery-04.jpeg",
                "/images/places/bois-du-peugue-pessac-gallery-05.jpeg",
                "/images/places/bois-du-peugue-pessac-gallery-06.jpeg",
                "/images/places/bois-du-peugue-pessac-gallery-07.jpeg",
                "/images/places/bois-du-peugue-pessac-gallery-08.jpeg",
                "/images/places/bois-du-peugue-pessac-gallery-09.jpeg",
                "/images/places/bois-du-peugue-pessac-gallery-10.jpg",
            ],
        },

        environment: {
            types: ["forest", "pond"],
            features: {
                shadedAreas: true,
                water: true,
                pineTrees: true,
            },
        },

        accesses: [
            {
                name: "Parking du Bois des Sources du Peugue",
                address: "58 Av. du Port Aérien, 33600 Pessac",
                details: "Petit parking qui peut être plein le week-end.",

                parking: {
                    name: "Parking du Bois des Sources du Peugue",
                    status: "designated",
                    address: "58 Av. du Port Aérien, 33600 Pessac",
                    latitude: 44.78597518217459,
                    longitude: -0.7023358473376569,
                    details: "Petit parking qui peut être plein le week-end.",
                },
            },
            {
                name: "Entrée Bois de la Princesse",
                address: "Av. du Temps Passe, 33600 Pessac",
                details: "Stationnement le long de l'avenue du Temps passé, l'entrée se trouve au niveau de la barrière.",

                parking: {
                    name: "Entrée Bois de la Princesse",
                    status: "not_designated",
                    address: "Av. du Temps Passe, 33600 Pessac",
                    latitude: 44.777878598399596,
                    longitude: -0.7069127999613813,
                    details: "Stationnement le long de l'avenue du Temps passé, l'entrée se trouve au niveau de la barrière.",
                },
            }
        ],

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

        lastVerifiedAt: "2026-12-21",
    },

    // Forêt des Fontanelles, Cestas
    {
        id: "foret-des-fontanelles-cestas",
        name: "Forêt des Fontanelles",
        commune: "Cestas",
        postalCode: "33610",
        description:
            "La Forêt des Fontanelles est un espace boisé situé à Cestas, parcouru de longues lignes droites donnant une bonne visibilité au cœur d'un environnement naturel. \n\n Le secteur est peu fréquenté, et présente une végétation forestière, des sous-bois et des petits cours d'eau en fonction de la saison.",

        seo: {
            title: "Forêt des Fontanelles à Cestas – Balade en forêt avec son chien | Girond’ogs",
            description:
                "Découvrez la forêt des Fontanelles à Cestas : chemins forestiers, sous-bois, petits cours d'eau saisonniers et grands espaces au coeur d'un environnement naturel.",
        },

        location: {
            latitude: 44.750846775055024,
            longitude: -0.7133853772598298,
        },

        images: {
            cover: "/images/places/foret-des-fontanelles-cestas.webp",
            gallery: [
                "/images/places/foret-des-fontanelles-cestas-gallery-01.jpeg",
                "/images/places/foret-des-fontanelles-cestas-gallery-02.jpeg",
                "/images/places/foret-des-fontanelles-cestas-gallery-03.jpeg",
                "/images/places/foret-des-fontanelles-cestas-gallery-04.jpeg",
                "/images/places/foret-des-fontanelles-cestas-gallery-05.jpeg",
                "/images/places/foret-des-fontanelles-cestas-gallery-06.jpeg",
                "/images/places/foret-des-fontanelles-cestas-gallery-07.jpeg",
                "/images/places/foret-des-fontanelles-cestas-gallery-08.jpeg",
                "/images/places/foret-des-fontanelles-cestas-gallery-09.jpeg",
            ],
        },

        environment: {
            types: ["forest"],
            features: {
                shadedAreas: false,
                water: true,
                pineTrees: true,
            },
        },

        accesses: [
            {
                name: "Stationnement Fontanelles",
                address: "Chemin des Fontanelles, 33610 Cestas",
                details: "Le long de la route côté plaine, le long des barrières en bois, à proximité d'un bâtiment abandonné.",

                parking: {
                    name: "Stationnement Fontanelles",
                    status: "not_designated",
                    address: "Chemin des Fontanelles, 33610 Cestas",
                    latitude: 44.754724212321946,
                    longitude: -0.710723833358104,
                    details: "Le long de la route côté plaine, le long des barrières en bois, à proximité d'un bâtiment abandonné.",
                },
            }
        ],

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

        lastVerifiedAt: "2026-12-16",
    },

    // Lac bleu, Léognan
    {
        id: "lac-bleu-leognan",
        name: "Lac bleu",
        commune: "Léognan",
        postalCode: "33850",
        description:
            "Le Parc forestier du Lac Bleu est un espace naturel aménagé autour d'une ancienne gravière reconvertie en plan d'eau. Entouré de bois et de végétation, il dispose de plusieurs sentiers de promenade, de boucles de randonnée et d'espaces de pique-nique sous les arbres. Le site accueille également des pêcheurs. \n\n⚠️ Vigilance cyanobactéries \n\nLe Lac Bleu a déjà connu des épisodes de prolifération de cyanobactéries, notamment en 2019 et 2023. Par précaution, évitez de laisser votre chien boire l'eau du lac ou s'y baigner. Le risque peut être particulièrement important en période chaude.",

        seo: {
            title: "Lac Bleu à Léognan – Parc forestier et balade avec son chien | Girond’ogs",
            description:
                "Découvrez le Lac Bleu de Léognan : un parc forestier avec sentiers de promenade, plan d'eau et espaces ombragés pour profiter de la nature.",
        },

        location: {
            latitude: 44.72401251819086,
            longitude: -0.6242013822130689,
        },

        images: {
            cover: "/images/places/lac-bleu-leognan.webp",
            gallery: [
                "/images/places/lac-bleu-leognan-gallery-01.webp",
                "/images/places/lac-bleu-leognan-gallery-02.jpg",
                "/images/places/lac-bleu-leognan-gallery-03.webp",
                "/images/places/lac-bleu-leognan-gallery-04.webp",
                "/images/places/lac-bleu-leognan-gallery-05.webp",
            ],
        },

        environment: {
            types: ["forest", "lake"],
            features: {
                shadedAreas: true,
                water: true,
                pineTrees: true,
            },
        },

        accesses: [
            {
                name: "Parking du Lac Bleu",
                address: "Chemin des Terres Rousses, 33850 Léognan",
                details: "Parking pricinipal du Lac Bleu donnant directement sur le lac.⚠️ Hauteur de 2m10.",

                parking: {
                    name: "Parking du Lac Bleu",
                    status: "designated",
                    address: "Chemin des Terres Rousses, 33850 Léognan",
                    latitude: 44.724161484839414,
                    longitude: -0.6213030904525024,
                    details: "Parking pricinipal du Lac Bleu donnant directement sur le lac.⚠️ Hauteur de 2m10.",
                },
            },
            {
                name: "Stationnement entre forêt et vignes",
                address: "36-42 Chemin de la Bayche, 33850 Léognan",
                details: "Stationnement au carrefour de sentiers entre forêt et vignes.",

                parking: {
                    name: "Stationnement entre forêt et vignes",
                    status: "not_designated",
                    address: "36-42 Chemin de la Bayche, 33850 Léognan",
                    latitude: 44.72522374159284,
                    longitude: -0.6310280005627554,
                    details: "Stationnement au carrefour de sentiers entre forêt et vignes.",
                },
            },
        ],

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

        lastVerifiedAt: "2026-12-18",
    },

    // Le Bois de Thouars, Talence
    {
        id: "bois-thouars-talence",
        name: "Le Bois de Thouars",
        commune: "Talence",
        postalCode: "33400",
        description:
            "Le Bois de Thouars est un vaste espace naturel de 60 hectares composé de boisements, de prairies et d'une mare centrale. \n\nDominé majoritairement par des chênes, le bois dispose de plusieurs allées forestières. Des espaces de promenade et de pique-nique sont également aménagés à proximité du château de Thouars.",

        seo: {
            title: "Bois de Thouars à Talence – Balade en forêt avec son chien | Girond’ogs",
            description:
                "Découvrez le Bois de Thouars à Talence : 60 hectares de nature, sentiers forestiers, mare et parcours botanique au cœur d'un espace boisé.",
        },

        location: {
            latitude: 44.79075165840147,
            longitude: -0.5944144117971681,
        },

        images: {
            cover: "/images/places/bois-thouars-talence.jpg",
            gallery: [
                "/images/places/bois-thouars-talence-gallery-01.jpg",
                "/images/places/bois-thouars-talence-gallery-02.webp",
                "/images/places/bois-thouars-talence-gallery-03.png",
                "/images/places/bois-thouars-talence-gallery-04.webp",
                "/images/places/bois-thouars-talence-gallery-05.jpeg",
                "/images/places/bois-thouars-talence-gallery-06.jpg",
                "/images/places/bois-thouars-talence-gallery-07.webp",
            ],
        },

        environment: {
            types: ["forest", "pond", "prairie", "urban"],
            features: {
                shadedAreas: true,
                water: true,
                pineTrees: true,
            },
        },

        accesses: [
            {
                name: "Parking ouest",
                address: "Rue Bir Hakeim, 33400 Talence",
                details: "Parking proche d'une résidence. ⚠️ Hauteur de 2m.",

                parking: {
                    name: "Parking ouest",
                    status: "designated",
                    address: "Rue Bir Hakeim, 33400 Talence",
                    latitude: 44.791519861953994,
                    longitude: -0.6015383186741489,
                    details: "Parking proche d'une résidence. ⚠️ Hauteur de 2m.",
                },
            },
            {
                name: "Parking forêt",
                address: "Av. de Thouars, 33400 Talence",
                details: "Parking de ‘‘sable‘‘ proche de la forêt.",

                parking: {
                    name: "Parking forêt",
                    status: "designated",
                    address: "Av. de Thouars, 33400 Talence",
                    latitude: 44.79186509914925,
                    longitude: -0.5929904043567004,
                    details: "Parking de ‘‘sable‘‘ proche de la forêt.",
                },
            },
            {
                name: "Parking Château de Thouars",
                address: "Allée des Petits Rois, 33400 Talence",
                details: "Parking tout en long du Bois de Thouars à proximité du Château de Thouars et d'une aire de jeux.",

                parking: {
                    name: "Parking Château de Thouars",
                    status: "designated",
                    address: "Allée des Petits Rois, 33400 Talence",
                    latitude: 44.78925000118408,
                    longitude: -0.5926844342752876,
                    details: "Parking tout en long du Bois de Thouars à proximité du Château de Thouars et d'une aire de jeux.",
                },
            },
        ],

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

        lastVerifiedAt: "2026-12-18",
    },

    // Le Bois de Cotor, Gradignan
    {
        id: "bois-cotor-gradignan",
        name: "Parc de Cotor-Laburthe",
        commune: "Gradignan",
        postalCode: "33170",
        description:
            "Le Bois de Cotor est un vaste espace naturel de 45 hectares composé de pins maritimes et de chênes. \n\nPlusieurs chemins traversent le bois et permettent de profiter d'un environnement calme et ombragé.",

        seo: {
            title: "Bois de Cotor à Gradignan – Balade en forêt avec son chien | Girond’ogs",
            description:
                "Découvrez le Bois de Cotor à Gradignan : 45 hectares de forêt, chemins ombragés, pins, chênes et mares au cœur d'un espace naturel.",
        },

        location: {
            latitude: 44.78607873887741,
            longitude: -0.6164824346137282,
        },

        images: {
            cover: "/images/places/bois-cotor-gradignan.jpg",
            gallery: [
                "/images/places/bois-cotor-gradignan-gallery-01.webp",
                "/images/places/bois-cotor-gradignan-gallery-02.webp",
                "/images/places/bois-cotor-gradignan-gallery-03.webp",
                "/images/places/bois-cotor-gradignan-gallery-04.jpeg",
                "/images/places/bois-cotor-gradignan-gallery-05.jpeg",
                "/images/places/bois-cotor-gradignan-gallery-06.jpg",
                "/images/places/bois-cotor-gradignan-gallery-07.jpeg",
            ],
        },

        environment: {
            types: ["forest", "prairie"],
            features: {
                shadedAreas: true,
                water: false,
                pineTrees: true,
            },
        },

        accesses: [
            {
                name: "Parking Parc",
                address: "Chemin de la Crabette, 33170 Gradignan",
                details: "Parking principal donnant sur le bois. ⚠️ Hauteur de 1m90.",

                parking: {
                    name: "Parking Parc",
                    status: "designated",
                    address: "Chemin de la Crabette, 33170 Gradignan",
                    latitude: 44.78470056016313,
                    longitude: -0.6248442931558704,
                    details: "Parking principal donnant sur le bois. ⚠️ Hauteur de 1m90.",
                },
            },
        ],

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

        lastVerifiedAt: "2026-12-20",
    },

    // Lac de la Croix d'Hins, Marcheprime
    {
        id: "lac-croix-dhins-marcheprime",
        name: "Lac de Croix d'Hins",
        commune: "Marcheprime",
        postalCode: "33380",
        description:
            "Le Lac de la Croix d'Hins est un petit plan d'eau niché au cœur d'une forêt de pins. \n\nFacilement accessible, il offre un cadre paisible pour profiter de la nature, avec une zone ombragée.",

        seo: {
            title: "Lac de la Croix d'Hins à Marcheprime – Balade nature avec son chien | Girond’ogs",
            description:
                "Découvrez le lac de la Croix d'Hins à Marcheprime : petit lac au cœur des pins, espace ombragé et aire de pique-nique dans un cadre naturel.",
        },

        location: {
            latitude: 44.70667997116521,
            longitude: -0.8179457813987218,
        },

        images: {
            cover: "/images/places/lac-croix-dhins-marcheprime.jpg",
            gallery: [
                "/images/places/lac-croix-dhins-marcheprime-gallery-01.jpg",
                "/images/places/lac-croix-dhins-marcheprime-gallery-02.jpg",
                "/images/places/lac-croix-dhins-marcheprime-gallery-03.webp",
                "/images/places/lac-croix-dhins-marcheprime-gallery-04.webp",
                "/images/places/lac-croix-dhins-marcheprime-gallery-05.webp",
                "/images/places/lac-croix-dhins-marcheprime-gallery-06.webp",
                "/images/places/lac-croix-dhins-marcheprime-gallery-07.webp",
                "/images/places/lac-croix-dhins-marcheprime-gallery-08.webp",
                "/images/places/lac-croix-dhins-marcheprime-gallery-09.webp",
                "/images/places/lac-croix-dhins-marcheprime-gallery-10.webp",
                "/images/places/lac-croix-dhins-marcheprime-gallery-11.webp",
                "/images/places/lac-croix-dhins-marcheprime-gallery-12.webp",
                "/images/places/lac-croix-dhins-marcheprime-gallery-13.webp",
                "/images/places/lac-croix-dhins-marcheprime-gallery-14.webp",

            ],
        },

        environment: {
            types: ["forest", "lake"],
            features: {
                shadedAreas: true,
                water: true,
                pineTrees: true,
            },
        },

        accesses: [
            {
                name: "Stationnement Croix d'Hins",
                address: "Rue de la Station, 33380 Marcheprime",
                details: "Sous les pins au début d'un sentier menant au lac.",

                parking: {
                    name: "Stationnement Croix d'Hins",
                    status: "not_designated",
                    address: "Rue de la Station, 33380 Marcheprime",
                    latitude: 44.707640021565666,
                    longitude: -0.8165618730828209,
                    details: "Sous les pins au début d'un sentier menant au lac.",
                },
            },
        ],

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

        lastVerifiedAt: "2026-12-20",
    },

    // Parc Birabeille, Mios
    {
        id: "parc-birabeille-mios",
        name: "Parc Birabeille",
        commune: "Mios",
        postalCode: "33380",
        description:
            "Le Parc Birabeille est un espace de loisirs et de promenade situé en bordure de la Leyre. Il se compose de prairies arborées et de zones boisées, avec plusieurs espaces aménagés (tables de pique-nique, boulodrome, skatepark, pumptrack et aires de jeux). \n\nUn chemin permet également de profiter des abords de la rivière dans un cadre verdoyant. \n\nCertaines zones sont particulièrement animées en période estivale, notamment autour de la guinguette.",

        seo: {
            title: "Parc Birabeille à Mios – Balade au bord de la Leyre avec son chien | Girond’ogs",
            description:
                "Découvrez le Parc Birabeille à Mios : espaces boisés, prairie, promenade au bord de la Leyre et aire de pique-nique. Chiens autorisés en laisse.",
        },

        location: {
            latitude: 44.60459463072989, 
            longitude: -0.9475744596999678,
        },

        images: {
            cover: "/images/places/parc-birabeille-mios.jpg",
            gallery: [
                "/images/places/parc-birabeille-mios-gallery-01.jpg",
                "/images/places/parc-birabeille-mios-gallery-02.jpg",
                "/images/places/parc-birabeille-mios-gallery-03.webp",
                "/images/places/parc-birabeille-mios-gallery-04.jpg",
                "/images/places/parc-birabeille-mios-gallery-05.webp",
                "/images/places/parc-birabeille-mios-gallery-06.webp",
                "/images/places/parc-birabeille-mios-gallery-07.webp",
                "/images/places/parc-birabeille-mios-gallery-08.webp",
                "/images/places/parc-birabeille-mios-gallery-09.webp",
                "/images/places/parc-birabeille-mios-gallery-10.jpg",
                "/images/places/parc-birabeille-mios-gallery-11.jpeg",
                "/images/places/parc-birabeille-mios-gallery-12.jpeg",
                "/images/places/parc-birabeille-mios-gallery-13.jpeg",
                "/images/places/parc-birabeille-mios-gallery-14.jpeg",
                "/images/places/parc-birabeille-mios-gallery-15.jpeg",
                "/images/places/parc-birabeille-mios-gallery-16.jpeg",
                "/images/places/parc-birabeille-mios-gallery-17.jpeg",
                "/images/places/parc-birabeille-mios-gallery-18.jpeg",
            ],
        },

        environment: {
            types: ["forest", "park", "prairie"],
            features: {
                shadedAreas: true,
                water: true,
                pineTrees: true,
            },
        },

        accesses: [
            {
                name: "Parking Birabeille",
                address: "2 Allée de la Plage, 33380 Mios",
                details: "Parking principal à côté du camping.",

                parking: {
                    name: "Parking Birabeille",
                    status: "designated",
                    address: "2 Allée de la Plage, 33380 Mios",
                    latitude: 44.605143791607546,
                    longitude: -0.9422426387232726,
                    details: "Parking principal à côté du camping.",
                },
            },
        ],

        practicalInformation: {
            hasOpeningHours: false,


            regulations: {
                dogsOnLeash: true,
                dogsProhibited: false,
            },

        },

        risks: {
            processionaryCaterpillars: false,
            farmAnimals: false,
            cyanobacteria: false,
        },


        sources: [],

        lastVerifiedAt: "2026-12-20",
    },

    // Vignes du Château de la Garde, Saint-Médard-d'Eyrans
    {
        id: "vignes-saint-medard-eyrans",
        name: "Vignes du Château de la Garde",
        commune: "Saint-Médard-d'Eyrans",
        postalCode: "33650",
        description:
            "Les environs du Château La Garde offrent un paysage viticole caractéristique du vignoble des Graves et de Pessac-Léognan. Les parcelles de vignes alternent avec des chemins et des petites routes de campagne, au cœur d'un environnement rural ouvert. \n\nLa forêt qui borde les vignes est composée en partie de pins.",

        seo: {
            title: "Vignobles du Château La Garde à Saint-Médard-d'Eyrans avec son chien | Girond’ogs",
            description:
                "Découvrez les paysages viticoles autour du Château La Garde à Saint-Médard-d'Eyrans, au cœur du vignoble de Pessac-Léognan et des Graves.",
        },

        location: {
            latitude: 44.704634572570676,
            longitude:  -0.526899970355243,
        },

        images: {
            cover: "/images/places/vignes-chateau-la-garde-st-medard-eyrans.jpeg",
            gallery: [
                "/images/places/vignes-chateau-la-garde-st-medard-eyrans-gallery-01.jpeg",
                "/images/places/vignes-chateau-la-garde-st-medard-eyrans-gallery-02.jpeg",
                "/images/places/vignes-chateau-la-garde-st-medard-eyrans-gallery-03.jpeg",
            ],
        },

        environment: {
            types: ["vineyard", "prairie"],
            features: {
                shadedAreas: false,
                water: true,
                pineTrees: true,
            },
        },

        accesses: [
            {
                name: "Stationnement vignes",
                address: "8-6 Route de Larchey, 33650 Saint-Médard-d'Eyrans",
                details: "Stationnement en bord de route.",

                parking: {
                    name: "Stationnement vignes",
                    status: "not_designated",
                    address: "8-6 Route de Larchey, 33650 Saint-Médard-d'Eyrans",
                    latitude: 44.705112461435945,
                    longitude: -0.5223222596962865,
                    details: "Stationnement en bord de route.",
                },
            },
            {
                name: "Vignes Château La Garde",
                address: "Chemin la Tour, 33650 Martillac",
                details: "Parking du côté du Château La Garde.",

                parking: {
                    name: "Vignes Château La Garde",
                    status: "not_designated",
                    address: "Chemin la Tour, 33650 Martillac",
                    latitude: 44.7083498801464,
                    longitude: -0.5388548677498523,
                    details: "Parking du côté du Château La Garde.",
                },
            },
        ],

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

        lastVerifiedAt: "2026-12-20",
    },

    // Bois de Guillambeau, Léognan
    {
        id: "bois-guillambeau-leognan",
        name: "Bois de Guillambeau",
        commune: "Léognan",
        postalCode: "33850",
        description:
            "Le Bois de Guillambeau est un espace boisé offrant un environnement naturel. \n\nSes chemins et ses zones végétalisées permettent de découvrir un petit secteur de verdure à proximité du centre de la commune.",

        seo: {
            title: "Bois de Guillambeau à Léognan – Espace naturel à explorer avec son chien | Girond’ogs",
            description:
                "Découvrez le Bois de Guillambeau à Léognan : un petit espace boisé pour profiter d'un environnement naturel et verdoyant en Gironde.",
        },

        location: {
            latitude: 44.75461715777653,
            longitude:  -0.6037912892896438,
        },

        images: {
            cover: "/images/places/bois-guillambeau-leognan.webp",
            gallery: [
                "/images/places/bois-guillambeau-leognan-gallery-01.webp",
                "/images/places/bois-guillambeau-leognan-gallery-02.webp",
                "/images/places/bois-guillambeau-leognan-gallery-03.webp",
            ],
        },

        environment: {
            types: ["forest"],
            features: {
                shadedAreas: false,
                water: false,
                pineTrees: true,
            },
        },

        accesses: [
            {
                name: "Stationnement côté Gradignan",
                address: "6 Chemin de l'Œil de Caillou, 33170 Gradignan",
                details: "Stationnement en bord de route menant à 2 sentiers pour rejoindre le bois.",

                parking: {
                    name: "Stationnement côté Gradignan",
                    status: "not_designated",
                    address: "6 Chemin de l'Œil de Caillou, 33170 Gradignan",
                    latitude: 44.74944697083253,
                    longitude: -0.6157319228914147,
                    details: "Stationnement en bord de route menant à 2 sentiers pour rejoindre le bois.",
                },
            },
            {
                name: "Barrière sud entrée du bois",
                address: "Chemin du Treytin, 33850 Léognan",
                details: "Stationnement donnant sur la piste du bois.",

                parking: {
                    name: "Barrière sud entrée du bois",
                    status: "not_designated",
                    address: "Chemin du Treytin, 33850 Léognan",
                    latitude: 44.74391158952177,
                    longitude: -0.6024201117658087,
                    details: "Stationnement donnant sur la piste du bois.",
                },
            },
            {
                name: "Sentier Chemin des Bois",
                address: "Chemin des Bois, 33850 Léognan",
                details: "À l'intersection des sentiers du bois de Guillambeau.",

                parking: {
                    name: "Sentier Chemin des Bois",
                    status: "not_designated",
                    address: "Chemin des Bois, 33850 Léognan",
                    latitude: 44.7537259026728,
                    longitude: -0.6040304560020073,
                    details: "À l'intersection des sentiers du bois de Guillambeau.",
                },
            },
        ],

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

        lastVerifiedAt: "2026-12-20",
    },

    // Château La Louvière, Léognan
    {
        id: "la-louviere-leognan",
        name: "Château La Louvière",
        commune: "Léognan",
        postalCode: "33850",
        description:
            "Les vignes du Château La Louvière se trouvent au cœur de l'appellation Pessac-Léognan, dans un paysage viticole composé de grandes parcelles de vignes et de chemins de campagne.\n\nUn itinéraire pédestre au départ de Léognan permet de traverser certaines parcelles et de longer le domaine viticole. L'Eau Blanche se trouve sur certaines parties du domaine.",

        seo: {
            title: "Vignes du Château La Louvière à Léognan – Pessac-Léognan et découverte avec son chien | Girond’ogs",
            description:
                "Découvrez les vignes du Château La Louvière à Léognan : paysages viticoles, chemins de campagne et patrimoine au cœur du vignoble de Pessac-Léognan.",
        },

        location: {
            latitude: 44.73763424997918,
            longitude: -0.5800929764376604,
        },

        images: {
            cover: "/images/places/la-louviere-leognan.webp",
            gallery: [
                "/images/places/la-louviere-leognan-gallery-01.jpeg",
                "/images/places/la-louviere-leognan-gallery-02.jpeg",
                "/images/places/la-louviere-leognan-gallery-03.jpeg",
                "/images/places/la-louviere-leognan-gallery-04.webp",
                "/images/places/la-louviere-leognan-gallery-05.jpeg",
                "/images/places/la-louviere-leognan-gallery-06.jpeg",
                "/images/places/la-louviere-leognan-gallery-07.jpeg",
                "/images/places/la-louviere-leognan-gallery-08.webp",
            ],
        },

        environment: {
            types: ["vineyard"],
            features: {
                shadedAreas: false,
                water: true,
                pineTrees: false,
            },
        },

        accesses: [
            {
                name: "Vignes proche de l'Eau Blanche",
                address: "Chemin de Jacquin, 33850 Léognan",
                details: "Stationnement en bord de route, permettant d'accéder par un petit passage aux parcelles de vignes le long de l'Eau Blanche.",

                parking: {
                    name: "Vignes proche de l'Eau Blanche",
                    status: "not_designated",
                    address: "Chemin de Jacquin, 33850 Léognan",
                    latitude: 44.724161484839414,
                    longitude: -0.6213030904525024,
                    details: "Stationnement en bord de route, permettant d'accéder par un petit passage aux parcelles de vignes le long de l'Eau Blanche.",
                },
            },
            {
                name: "Sud de La Louvière",
                address: "Rue de la Liberté, 33850 Léognan",
                details: "Stationnement dans le virage à proximité du stade de rugby de Léognan donnant sur les parcelles des Châteaux Larrivet Haut-Brion et Haut-Bailly.",

                parking: {
                    name: "Sud de La Louvière",
                    status: "not_designated",
                    address: "Rue de la Liberté, 33850 Léognan",
                    latitude: 44.73368484867986,
                    longitude: -0.5883001696049233,
                    details: "Stationnement dans le virage à proximité du stade de rugby de Léognan donnant sur les parcelles des Châteaux Larrivet Haut-Brion et Haut-Bailly.",
                },
            },
            {
                name: "Château de La Louvière",
                address: "Avenue de Cadaujac, 33850 Léognan",
                details: "Stationnement du Château de La Louvière.",

                parking: {
                    name: "Château de La Louvière",
                    status: "designated",
                    address: "Avenue de Cadaujac, 33850 Léognan",
                    latitude: 44.73807492850539,
                    longitude: -0.5774002960112558,
                    details: "Stationnement du Château de La Louvière.",
                },
            },
        ],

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

        lastVerifiedAt: "2026-12-20",
    },

];