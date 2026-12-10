
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import PlacesMap from "./PlacesMap";
import type { Place } from "../../../types/Place";

const mockSetView = vi.fn();
const mockClosePopup = vi.fn();
const mockStop = vi.fn();
const mockFitBounds = vi.fn();

vi.mock("react-leaflet", () => ({
    MapContainer: ({
        children,
        scrollWheelZoom,
    }: {
        children: React.ReactNode;
        scrollWheelZoom?: boolean;
    }) => (
        <div
            data-testid="map-container"
            data-scroll-wheel-zoom={String(scrollWheelZoom)}
        >
            {children}
        </div>
    ),

    TileLayer: () => <div data-testid="tile-layer" />,

    Marker: ({
        children,
        eventHandlers,
        icon,
    }: {
        children: React.ReactNode;
        eventHandlers?: { click?: () => void };
        icon?: {
            options: {
                html?: string;
            };
        };
    }) => {
        const iconHtml =
            typeof icon?.options.html === "string"
                ? icon.options.html
                : "";

        const markerColor = iconHtml.match(/fill="([^"]+)"/)?.[1];

        return (
            <div
                data-testid="map-marker"
                data-color={markerColor}
                data-icon-html={iconHtml}
                onClick={eventHandlers?.click}
            >
                {children}
            </div>
        );
    },

    Popup: ({ children }: { children: React.ReactNode }) => (
        <div>{children}</div>
    ),

    useMap: () => ({
        setView: mockSetView,
        closePopup: mockClosePopup,
        stop: mockStop,
        fitBounds: mockFitBounds,
    }),
}));

const mockPlaces: Place[] = [
    {
        id: "lac-lacanau",
        name: "Lac de Lacanau",
        commune: "Lacanau",
        postalCode: "33680",
        description: "Un espace naturel autour du lac.",

        seo: {
            title: "Lieu de démonstration | Girond’ogs",
            description: "Informations sur ce lieu de démonstration pour les promenades avec son chien.",
        },

        location: {
            latitude: 44.988,
            longitude: -1.085,
        },

        images: {
            cover: "/images/places/lac-lacanau.jpg",
            gallery: [],
        },

        environment: {
            types: ["lake", "forest"],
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
            cyanobacteria: false,
        },

        sources: [],
        lastVerifiedAt: null,
    },
];

describe("PlacesMap", () => {
    beforeEach(() => {
        mockSetView.mockClear();
        mockClosePopup.mockClear();
        mockStop.mockClear();
        mockFitBounds.mockClear();
    });

    it("should display the map", () => {
        render(
            <PlacesMap
                places={mockPlaces}
                onPlaceClick={vi.fn()}
                distance={5}
            />
        );

        expect(screen.getByTestId("map-container")).toBeInTheDocument();
        expect(screen.getByTestId("tile-layer")).toBeInTheDocument();
    });

    it("should display a marker for each place", () => {
        render(
            <PlacesMap
                places={mockPlaces}
                onPlaceClick={vi.fn()}
                distance={5}
            />
        );

        expect(screen.getAllByTestId("map-marker")).toHaveLength(1);
    });

    it("should display the place name and commune in the popup", () => {
        render(
            <PlacesMap
                places={mockPlaces}
                onPlaceClick={vi.fn()}
                distance={5}
            />
        );

        expect(screen.getByText("Lac de Lacanau")).toBeInTheDocument();
        expect(screen.getByText("Lacanau")).toBeInTheDocument();
    });

    it("should call onPlaceClick when a marker is clicked", () => {
        const onPlaceClick = vi.fn();

        render(
            <PlacesMap
                places={mockPlaces}
                onPlaceClick={onPlaceClick}
                distance={5}
            />
        );

        fireEvent.click(screen.getByTestId("map-marker"));

        expect(onPlaceClick).toHaveBeenCalledWith("lac-lacanau");
    });

    it("should display no markers when there are no places", () => {
        render(
            <PlacesMap
                places={[]}
                onPlaceClick={vi.fn()}
                distance={5}
            />
        );

        expect(screen.queryByTestId("map-marker")).not.toBeInTheDocument();
    });

    it("should center the map on the selected place", () => {
        render(
            <PlacesMap
                places={mockPlaces}
                onPlaceClick={vi.fn()}
                selectedPlaceId="lac-lacanau"
                distance={5}
            />
        );

        expect(mockSetView).toHaveBeenCalledWith(
            [44.988, -1.085],
            12,
            { animate: true },
        );
    });

    it("should highlight the selected marker", () => {
        render(
            <PlacesMap
                places={mockPlaces}
                onPlaceClick={vi.fn()}
                selectedPlaceId="lac-lacanau"
                distance={5}
            />
        );

        const marker = screen.getByTestId("map-marker");

        expect(marker).toHaveAttribute("data-color", "#D98758");
        expect(marker.getAttribute("data-icon-html")).toContain(
            'fill="#D98758"',
        );
    });

    it("should display a green marker when the place is not selected", () => {
        render(
            <PlacesMap
                places={mockPlaces}
                onPlaceClick={vi.fn()}
                distance={5}
            />
        );

        const marker = screen.getByTestId("map-marker");

        expect(marker).toHaveAttribute("data-color", "#315C49");
    });

    it("should display a red marker when the place has a processionary caterpillars risk", () => {
    const placesWithRisk = [
        {
            ...mockPlaces[0],
            risks: {
                ...mockPlaces[0].risks,
                processionaryCaterpillars: true,
            },
        },
    ];

    render(
        <PlacesMap
            places={placesWithRisk}
            onPlaceClick={vi.fn()}
            distance={5}
        />
    );

    const marker = screen.getByTestId("map-marker");

    expect(marker).toHaveAttribute("data-color", "#DC2626");
});

    it("should enable scroll wheel zoom on the map", () => {
        render(
            <PlacesMap
                places={mockPlaces}
                onPlaceClick={vi.fn()}
                distance={5}
            />
        );

        expect(screen.getByTestId("map-container")).toHaveAttribute(
            "data-scroll-wheel-zoom",
            "true",
        );
    });
});
