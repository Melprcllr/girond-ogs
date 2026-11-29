
import { describe, it, expect } from "vitest";
import { getOpeningStatus } from "./getOpeningStatus";
import type {
    OpeningHoursSchedule,
    OpeningTimeRange,
    WeekDay,
} from "../../types/Place";

const weekDays: WeekDay[] = [
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
    "sunday",
];

const dailyHours: OpeningTimeRange[] = [
    {
        open: "08:30",
        close: "18:30",
    },
];

const createSchedule = (
    hours: Record<WeekDay, OpeningTimeRange[]> = {
        monday: dailyHours,
        tuesday: dailyHours,
        wednesday: dailyHours,
        thursday: dailyHours,
        friday: dailyHours,
        saturday: dailyHours,
        sunday: dailyHours,
    },
    startDate = "01-01",
    endDate = "12-31"
): OpeningHoursSchedule => ({
    periods: [
        {
            name: "Horaires habituels",
            startDate,
            endDate,
            days: hours,
        },
    ],
});

describe("getOpeningStatus", () => {
    it("retourne null lorsqu'aucun horaire n'est renseigné", () => {
        expect(getOpeningStatus(undefined)).toBeNull();
    });

    it("retourne null lorsque le calendrier ne contient aucune période", () => {
        const schedule: OpeningHoursSchedule = {
            periods: [],
        };

        expect(getOpeningStatus(schedule)).toBeNull();
    });

    it("indique que le lieu est ouvert", () => {
        const schedule = createSchedule();

        const result = getOpeningStatus(
            schedule,
            new Date(2026, 5, 15, 10, 0)
        );

        expect(result).toEqual({
            status: "open",
            message: "Ouvert · Ferme à 18h30",
        });
    });

    it("indique que le lieu ferme bientôt", () => {
        const schedule = createSchedule();

        const result = getOpeningStatus(
            schedule,
            new Date(2026, 5, 15, 18, 0)
        );

        expect(result).toEqual({
            status: "closing-soon",
            message: "Ferme dans 30 min",
        });
    });

    it("indique la prochaine ouverture lorsqu'il est encore trop tôt", () => {
        const schedule = createSchedule();

        const result = getOpeningStatus(
            schedule,
            new Date(2026, 5, 15, 7, 0)
        );

        expect(result).toEqual({
            status: "opening-soon",
            message: "Ouvre aujourd'hui à 8h30",
        });
    });

    it("indique la prochaine ouverture lorsqu'il est fermé pour la journée", () => {
        const schedule = createSchedule();

        const result = getOpeningStatus(
            schedule,
            new Date(2026, 5, 15, 20, 0)
        );

        expect(result).toEqual({
            status: "opening-soon",
            message: "Ouvre demain à 8h30",
        });
    });

    it("ne considère pas le lieu comme ouvert à l'heure exacte de fermeture", () => {
        const schedule = createSchedule();

        const result = getOpeningStatus(
            schedule,
            new Date(2026, 5, 15, 18, 30)
        );

        expect(result?.status).toBe("opening-soon");
        expect(result?.message).toBe("Ouvre demain à 8h30");
    });

    it("prend en compte les jours sans horaires d'ouverture", () => {
        const hours = Object.fromEntries(
            weekDays.map((day) => [
                day,
                day === "tuesday" ? dailyHours : [],
            ])
        ) as Record<WeekDay, OpeningTimeRange[]>;

        const schedule = createSchedule(hours);

        // Lundi 15 juin 2026 à 10h.
        const result = getOpeningStatus(
            schedule,
            new Date(2026, 5, 15, 10, 0)
        );

        expect(result).toEqual({
            status: "opening-soon",
            message: "Ouvre demain à 8h30",
        });
    });

    it("gère une période saisonnière qui traverse le changement d'année", () => {
        const schedule = createSchedule(
            {
                monday: dailyHours,
                tuesday: dailyHours,
                wednesday: dailyHours,
                thursday: dailyHours,
                friday: dailyHours,
                saturday: dailyHours,
                sunday: dailyHours,
            },
            "11-01",
            "02-14"
        );

        // Mardi 15 décembre 2026 à 10h.
        const result = getOpeningStatus(
            schedule,
            new Date(2026, 11, 15, 10, 0)
        );

        expect(result).toEqual({
            status: "open",
            message: "Ouvert · Ferme à 18h30",
        });
    });

    it("retourne fermé lorsqu'aucune ouverture n'est prévue dans les 7 jours", () => {
        const emptyHours: Record<WeekDay, OpeningTimeRange[]> = {
            monday: [],
            tuesday: [],
            wednesday: [],
            thursday: [],
            friday: [],
            saturday: [],
            sunday: [],
        };

        const schedule = createSchedule(emptyHours);

        const result = getOpeningStatus(
            schedule,
            new Date(2026, 5, 15, 10, 0)
        );

        expect(result).toEqual({
            status: "closed",
            message: "Fermé",
        });
    });
});
