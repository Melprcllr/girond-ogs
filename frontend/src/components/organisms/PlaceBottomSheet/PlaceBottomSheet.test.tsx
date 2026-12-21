
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router-dom";

import PlaceBottomSheet from "./PlaceBottomSheet";
import type { Place } from "../../../types/Place";

const mockPlace: Place = {
    id: "lac-lacanau",
    name: "Lac de Lacanau",
    commune: "Lacanau",
    postalCode: "33680",
    description: "Un joli lac entouré de nature.",

    seo: {
        title: "Lieu de démonstration | Girond’ogs",
        description: "Informations sur ce lieu de démonstration pour les promenades avec son chien.",
    },

    location: {
        latitude: 44.988,
        longitude: -1.085,
    },

    images: {
        cover: "/images/demoPlaces/lac-lacanau.jpg",
        gallery: [
            "/images/demoPlaces/lac-lacanau-2.jpg",
        ],
    },

    environment: {
        types: ["lake", "forest"],
        features: {
            shadedAreas: true,
            water: true,
            pineTrees: true,
        },
    },

    accesses: [
        {
            name: "Accès principal",
            address: "Avenue de la Plage, 33680 Lacanau",
            details: "Accès depuis la route principale.",
            latitude: 44.988,
            longitude: -1.085,
            parking: {
                name: "Parking de la plage",
                status: "designated",
                address: "Avenue de la Plage, 33680 Lacanau",
                details: "Environ 10 places disponibles.",
                latitude: 44.989,
                longitude: -1.086,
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
    lastVerifiedAt: null,
};

const placeWithGallery: Place = {
    ...mockPlace,
    images: {
        ...mockPlace.images,
        gallery: [
            ...(mockPlace.images?.gallery ?? []),
            "/images/demoPlaces/lac-lacanau-3.jpg",
        ],
    },
};

const placeWithCaterpillarsRisk: Place = {
    ...mockPlace,
    risks: {
        ...mockPlace.risks,
        processionaryCaterpillars: true,
    },
};

function renderPlaceBottomSheet(
    place = mockPlace,
    onClose = vi.fn()
) {
    return render(
        <MemoryRouter>
            <PlaceBottomSheet
                place={place}
                onClose={onClose}
            />
        </MemoryRouter>
    );
}

function LocationDisplay() {
    const location = useLocation();

    return (
        <pre data-testid="navigation-state">
            {JSON.stringify(location.state)}
        </pre>
    );
}

describe("PlaceBottomSheet", () => {
    it("affiche les informations principales du lieu à l'ouverture", () => {
        renderPlaceBottomSheet();

        expect(screen.getByText("Lac de Lacanau")).toBeInTheDocument();
        expect(screen.getByText("Lacanau · 33680")).toBeInTheDocument();

        expect(
            screen.getByRole("img", {
                name: "Vue du lieu Lac de Lacanau",
            })
        ).toBeInTheDocument();

        expect(
            screen.queryByText("Un joli lac entouré de nature.")
        ).not.toBeInTheDocument();
    });

    it("passe de l'état réduit à l'état intermédiaire", () => {
        renderPlaceBottomSheet();

        fireEvent.click(
            screen.getByRole("button", { name: "Agrandir la fiche" })
        );

        expect(
            screen.getByText("Un joli lac entouré de nature.")
        ).toBeInTheDocument();

        expect(screen.getByText("Forêt")).toBeInTheDocument();
        expect(screen.getByText("Lac")).toBeInTheDocument();
        expect(screen.getByText("Ombragé")).toBeInTheDocument();
        expect(screen.getByText("Point d'eau")).toBeInTheDocument();
        expect(screen.getByText("Pins")).toBeInTheDocument();
    });

    it("passe de l'état intermédiaire à l'état déployé", () => {
        const { container } = renderPlaceBottomSheet();

        fireEvent.click(
            screen.getByRole("button", { name: "Agrandir la fiche" })
        );

        fireEvent.click(
            screen.getByRole("button", { name: "Agrandir la fiche" })
        );

        expect(
            container.querySelector(".place-bottom-sheet--expanded")
        ).toBeInTheDocument();

        expect(
            screen.getByRole("button", { name: "Réduire la fiche" })
        ).toBeInTheDocument();
    });

    it("revient à l'état réduit après un troisième clic", () => {
        const { container } = renderPlaceBottomSheet();

        fireEvent.click(
            screen.getByRole("button", { name: "Agrandir la fiche" })
        );

        fireEvent.click(
            screen.getByRole("button", { name: "Agrandir la fiche" })
        );

        fireEvent.click(
            screen.getByRole("button", { name: "Réduire la fiche" })
        );

        expect(
            container.querySelector(".place-bottom-sheet--collapsed")
        ).toBeInTheDocument();
    });

    it("affiche les réglementations et les risques identifiés", () => {
        renderPlaceBottomSheet(placeWithCaterpillarsRisk);

        fireEvent.click(
            screen.getByRole("button", { name: "Agrandir la fiche" })
        );

        expect(screen.getByText("Chiens attachés")).toBeInTheDocument();

        expect(
            screen.getByText("Risque de chenilles processionnaires")
        ).toBeInTheDocument();
    });

    it("appelle onClose lorsque l'utilisateur ferme la fiche", () => {
        const onClose = vi.fn();

        renderPlaceBottomSheet(placeWithCaterpillarsRisk, onClose);

        fireEvent.click(
            screen.getByRole("button", { name: "Fermer la fiche" })
        );

        expect(onClose).toHaveBeenCalledTimes(1);
    });

    it("affiche les informations de l'accès et du parking", () => {
        renderPlaceBottomSheet();

        fireEvent.click(
            screen.getByRole("button", { name: "Agrandir la fiche" })
        );

        expect(
            screen.getByRole("heading", {
                name: "Accès et stationnements",
            })
        ).toBeInTheDocument();

        expect(
            screen.queryByText("Accès principal")
        ).not.toBeInTheDocument();

        expect(
            screen.getByText("Avenue de la Plage, 33680 Lacanau")
        ).toBeInTheDocument();

        expect(
            screen.getByText("Parking aménagé")
        ).toBeInTheDocument();

        expect(
            screen.getByText("Parking de la plage")
        ).toBeInTheDocument();

        expect(
            screen.getByText("Environ 10 places disponibles.")
        ).toBeInTheDocument();
    });

    it("passe à la photo suivante lors d'un swipe vers la gauche", () => {
        renderPlaceBottomSheet(placeWithGallery);

        fireEvent.click(
            screen.getByRole("button", { name: "Agrandir la fiche" })
        );

        fireEvent.click(
            screen.getByRole("button", {
                name: /Voir toutes les photos/,
            })
        );

        const image = screen.getByRole("img", {
            name: "Lac de Lacanau - photo 1",
        });

        fireEvent.touchStart(image, {
            touches: [{ clientX: 250, clientY: 150 }],
        });

        fireEvent.touchEnd(image, {
            changedTouches: [{ clientX: 100, clientY: 150 }],
        });

        expect(
            screen.getByRole("img", {
                name: "Lac de Lacanau - photo 2",
            })
        ).toBeInTheDocument();

        expect(screen.getByText("2 / 3")).toBeInTheDocument();
    });

    it("revient à la photo précédente lors d'un swipe vers la droite", () => {
        renderPlaceBottomSheet(placeWithGallery);

        fireEvent.click(
            screen.getByRole("button", { name: "Agrandir la fiche" })
        );

        fireEvent.click(
            screen.getByRole("button", {
                name: /Voir toutes les photos/,
            })
        );

        const image = screen.getByRole("img", {
            name: "Lac de Lacanau - photo 1",
        });

        fireEvent.touchStart(image, {
            touches: [{ clientX: 100, clientY: 150 }],
        });

        fireEvent.touchEnd(image, {
            changedTouches: [{ clientX: 250, clientY: 150 }],
        });

        expect(
            screen.getByRole("img", {
                name: "Lac de Lacanau - photo 3",
            })
        ).toBeInTheDocument();

        expect(screen.getByText("3 / 3")).toBeInTheDocument();
    });

    it("ne change pas de photo lors d'un déplacement vertical", () => {
        renderPlaceBottomSheet(placeWithGallery);

        fireEvent.click(
            screen.getByRole("button", { name: "Agrandir la fiche" })
        );

        fireEvent.click(
            screen.getByRole("button", {
                name: /Voir toutes les photos/,
            })
        );

        const image = screen.getByRole("img", {
            name: "Lac de Lacanau - photo 1",
        });

        fireEvent.touchStart(image, {
            touches: [{ clientX: 150, clientY: 100 }],
        });

        fireEvent.touchEnd(image, {
            changedTouches: [{ clientX: 160, clientY: 250 }],
        });

        expect(
            screen.getByRole("img", {
                name: "Lac de Lacanau - photo 1",
            })
        ).toBeInTheDocument();

        expect(screen.getByText("1 / 3")).toBeInTheDocument();
    });

    it("indique lorsqu'aucun parking aménagé n'est disponible", () => {
        const placeWithoutDesignatedParking: Place = {
            ...mockPlace,
            accesses: [
                {
                    name: "Accès secondaire",
                    address: "Rue Dilly Prolongée, 33130 Bègles",
                    parking: {
                        status: "not_designated",
                        details: "Stationnement possible le long de la route.",
                    },
                },
            ],
        };

        renderPlaceBottomSheet(placeWithoutDesignatedParking);

        fireEvent.click(
            screen.getByRole("button", { name: "Agrandir la fiche" })
        );

        expect(
            screen.getByText("Pas de parking aménagé")
        ).toBeInTheDocument();

        expect(
            screen.getByText("Stationnement possible le long de la route.")
        ).toBeInTheDocument();

        expect(
            screen.getByText("Rue Dilly Prolongée, 33130 Bègles")
        ).toBeInTheDocument();
    });

    it("indique lorsque le statut du parking est inconnu", () => {
        const placeWithUnknownParking: Place = {
            ...mockPlace,
            accesses: [
                {
                    parking: {
                        status: "unknown",
                    },
                },
            ],
        };

        renderPlaceBottomSheet(placeWithUnknownParking);

        fireEvent.click(
            screen.getByRole("button", { name: "Agrandir la fiche" })
        );

        expect(
            screen.getByText("Statut du parking inconnu")
        ).toBeInTheDocument();
    });

    it("n'affiche pas la section accès et stationnement sans accès renseigné", () => {
        const placeWithoutAccesses: Place = {
            ...mockPlace,
            accesses: [],
        };

        renderPlaceBottomSheet(placeWithoutAccesses);

        fireEvent.click(
            screen.getByRole("button", { name: "Agrandir la fiche" })
        );

        expect(
            screen.queryByRole("heading", {
                name: "Accès et stationnements",
            })
        ).not.toBeInTheDocument();
    });

    it("affiche le bouton de signalement lorsque la fiche est agrandie", () => {
        renderPlaceBottomSheet();

        expect(
            screen.queryByRole("button", {
                name: /Signaler une information sur ce lieu/,
            })
        ).not.toBeInTheDocument();

        fireEvent.click(
            screen.getByRole("button", { name: "Agrandir la fiche" })
        );

        expect(
            screen.getByRole("button", {
                name: /Signaler une information sur ce lieu/,
            })
        ).toBeInTheDocument();
    });

    it("transmet le lieu à signaler lors du clic sur le bouton", () => {
        render(
            <MemoryRouter>
                <PlaceBottomSheet
                    place={mockPlace}
                    onClose={vi.fn()}
                />
                <LocationDisplay />
            </MemoryRouter>
        );

        fireEvent.click(
            screen.getByRole("button", { name: "Agrandir la fiche" })
        );

        fireEvent.click(
            screen.getByRole("button", {
                name: /Signaler une information sur ce lieu/,
            })
        );

        expect(
            screen.getByTestId("navigation-state")
        ).toHaveTextContent(
            JSON.stringify({
                reason: "report",
                commune: "Lacanau",
                placeId: "lac-lacanau",
            })
        );
    });

    it("affiche la galerie lorsque plusieurs photos sont disponibles", () => {
        renderPlaceBottomSheet(placeWithGallery);

        fireEvent.click(
            screen.getByRole("button", { name: "Agrandir la fiche" })
        );

        fireEvent.click(
            screen.getByRole("button", {
                name: /Voir toutes les photos/,
            })
        );

        expect(
            screen.getByRole("dialog", {
                name: "Galerie photos de Lac de Lacanau",
            })
        ).toBeInTheDocument();

        expect(
            screen.getByRole("img", {
                name: "Lac de Lacanau - photo 1",
            })
        ).toHaveAttribute(
            "src",
            "/images/demoPlaces/lac-lacanau.jpg"
        );
    });


it("agrandit la fiche lors d'un glissement vers le haut", () => {
    const { container } = renderPlaceBottomSheet();

    const handleArea = container.querySelector(
        ".place-bottom-sheet__handle-area"
    )!;

    fireEvent.touchStart(handleArea, {
        touches: [{ clientY: 200 }],
    });

    fireEvent.touchEnd(handleArea, {
        changedTouches: [{ clientY: 100 }],
    });

    expect(
        container.querySelector(".place-bottom-sheet--intermediate")
    ).toBeInTheDocument();

    fireEvent.touchStart(handleArea, {
        touches: [{ clientY: 200 }],
    });

    fireEvent.touchEnd(handleArea, {
        changedTouches: [{ clientY: 100 }],
    });

    expect(
        container.querySelector(".place-bottom-sheet--expanded")
    ).toBeInTheDocument();
});

it("réduit la fiche lors d'un glissement vers le bas", () => {
    const { container } = renderPlaceBottomSheet();

    const handleArea = container.querySelector(
        ".place-bottom-sheet__handle-area"
    )!;

    // On passe d'abord à l'état déployé.
    fireEvent.click(
        screen.getByRole("button", { name: "Agrandir la fiche" })
    );

    fireEvent.click(
        screen.getByRole("button", { name: "Agrandir la fiche" })
    );

    fireEvent.touchStart(handleArea, {
        touches: [{ clientY: 100 }],
    });

    fireEvent.touchEnd(handleArea, {
        changedTouches: [{ clientY: 200 }],
    });

    expect(
        container.querySelector(".place-bottom-sheet--intermediate")
    ).toBeInTheDocument();

    fireEvent.touchStart(handleArea, {
        touches: [{ clientY: 100 }],
    });

    fireEvent.touchEnd(handleArea, {
        changedTouches: [{ clientY: 200 }],
    });

    expect(
        container.querySelector(".place-bottom-sheet--collapsed")
    ).toBeInTheDocument();
});

it("ignore les petits mouvements sur la poignée", () => {
    const { container } = renderPlaceBottomSheet();

    const handleArea = container.querySelector(
        ".place-bottom-sheet__handle-area"
    )!;

    fireEvent.touchStart(handleArea, {
        touches: [{ clientY: 150 }],
    });

    fireEvent.touchEnd(handleArea, {
        changedTouches: [{ clientY: 130 }],
    });

    expect(
        container.querySelector(".place-bottom-sheet--collapsed")
    ).toBeInTheDocument();
});

it("remet le défilement en haut lorsque le lieu change", () => {
    const { container, rerender } = render(
        <MemoryRouter>
            <PlaceBottomSheet
                place={mockPlace}
                onClose={vi.fn()}
            />
        </MemoryRouter>
    );

    const sheet = container.querySelector(
        ".place-bottom-sheet"
    ) as HTMLElement;

    sheet.scrollTop = 300;

    const anotherPlace: Place = {
        ...mockPlace,
        id: "autre-lieu",
        name: "Autre lieu",
    };

    rerender(
        <MemoryRouter>
            <PlaceBottomSheet
                place={anotherPlace}
                onClose={vi.fn()}
            />
        </MemoryRouter>
    );

    expect(sheet.scrollTop).toBe(0);
});

});
