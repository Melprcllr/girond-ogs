
import type { Place } from "../types/Place";

/*
TEMPLATE TO COPY WHEN ADDING A NEW LOCATION:

{
    id: "identifiant-du-lieu",
    name: "Nom du lieu",
    commune: "Commune",
    postalCode: "Code postal",

    // Description of the location
    description: "Description du lieu.",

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
            "\nPetit parc arboré et paisible, composé de plusieurs chemins de promenade et de zones ombragées.\n\n",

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
            cyanobacteria: null,
        },

        sources: [
            {
                name: "Page google",
                url: "https://www.google.com/search?sca_esv=a114e211dd5cf2fa&sxsrf=AKL5yDg9mq33yS1Lag5XYVVMJauVWzD8vA:1795779681698&q=Parc+du+Vigean&si=AE1YtOpq69kQPYJq7TIn_jext5SiMwQcb6Hqfr7QepP6tJJpj-UOgSkFfFoj0G5FfdredOZ1p8uLjMoc8rbIcaY4qzbSvVeLwprZjn6U6oJQgx_dzNvLA4aR9fJv5YG048uJ9M-ty5uI&sa=X&ved=2ahUKEwj30JbQiKiYAxX6QVcBHbGPKiUQ_coHegQIGxAB&biw=1470&bih=716&dpr=2",
            },
        ],

        lastVerifiedAt: "2026-11-27",
    },

    // Domaine du Pinsan, Eysines
    {
        id: "domaine-du-pinsan",
        name: "Domaine du Pinsan",
        commune: "Eysines",
        postalCode: "33320",
        description:
            "50 hectares d'espace naturel en plein cœur d'Eysines, dont 22 hectares de boisements. Le domaine offre de nombreux sentiers pédestres traversant les espaces boisés, des pelouses, des aires de pique-nique et des espaces de loisirs.\n\nEntre promenade à l'ombre des arbres et activités sportives, c'est un lieu agréable pour profiter d'un grand espace de verdure en ville. \n\n⚠️ Depuis le 22 janvier 2026, un arrêté municipal de la Ville d’Eysines impose de tenir les chiens en laisse sur l'ensemble du Domaine du Pinsan.\n\n",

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
            types: ["forest", "lake", "beach"],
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
                    longitude:  -0.6697204713886953,
                    details: "Stationnement côté forêt.",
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

    // La forêt de Migelane, Martillac
    {
        id: "foret-de-migelane",
        name: "Foret Départementale de Migelane",
        commune: "Martillac",
        postalCode: "33650",
        description:
            "La forêt de Migelane est un vaste espace naturel de 268 hectares entre chemins forestiers et clairières, ses différents sentiers traversent des paysages variés. Avec quatre boucles de 1,4km à 6,5km, elle offre plusieurs possibilités de promenades, pour une sortie tranquille ou une balade plus longue avec son chien. Ce cadre naturel permet de profiter d'une balade au calme, entre sous-bois espaces plus ouverts, un des itinéraires mène aussi à une petite gravière.",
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
                    longitude:  -0.578339857692486,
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
                    longitude:  -0.5548240831131267,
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
        location: {
            latitude: 44.758847463566106,
            longitude: -0.7071085653010255,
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
                    longitude:  -0.710742701918193,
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
                address: "Chemin du Pradigna, 33320 Le Taillan-Médoc",
                details: "Petit parking donnant sur la forêt.",

                parking: {
                    status: "designated",
                    address: "Chemin du Pradigna, 33320 Le Taillan-Médoc",
                    longitude: 44.90766300848534,
                    latitude: -0.6979392826435662,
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
                    latitude: -0.7697264187755074,
                    longitude: -0.7479763424762422,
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
        location: {
            latitude: 44.76728433547764,
            longitude:  -0.6072656126680935,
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
        location: {
            latitude: 44.750837581233185,
            longitude:  -0.5222963817090506,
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
        location: {
            latitude: 44.752953849201724,
            longitude:  -0.5289978466184041,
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

    // Bois du Peuge, Pessac

    // Forêt de Montalivet
    {
        id: "foret-communale-vendays-montalivet",
        name: "Forêt communale",
        commune: "Vendays-Montalivet",
        postalCode: "33930",
        description:
            "La forêt de Robin est un espace boisé, dans un environnement typique du Médoc, avec une végétation principalement composée de pins. C‘est un cadre naturel pour profiter d'une balade à l'ombre des arbres. Une voie verte reliant Vendays-Montalivet à Montalivet-les-Bains traverse notamment le secteur forestier et permet de profiter des environs à pied ou à vélo. \n\n🐕 Pour votre chien : pensez à prévoir de l'eau, notamment en période chaude, et restez attentifs aux cyclistes à proximité de la piste.",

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
];
