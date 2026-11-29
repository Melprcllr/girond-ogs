
import type {
    OpeningHoursSchedule,
    OpeningHoursPeriod,
    WeekDay,
} from "../../types/Place";

export type OpeningStatusType =
    | "open"
    | "closing-soon"
    | "closed"
    | "opening-soon";

export interface OpeningStatus {
    status: OpeningStatusType;
    message: string;
}

const WEEK_DAYS: WeekDay[] = [
    "sunday",
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
];

const formatTime = (date: Date): string =>
    `${date.getHours()}h${String(date.getMinutes()).padStart(2, "0")}`;

const getDateKey = (date: Date): string =>
    `${String(date.getMonth() + 1).padStart(2, "0")}-${String(
        date.getDate()
    ).padStart(2, "0")}`;

const isDateInPeriod = (
    date: Date,
    period: OpeningHoursPeriod
): boolean => {
    const current = getDateKey(date);
    const { startDate, endDate } = period;

    // Période classique : mars à septembre, par exemple.
    if (startDate <= endDate) {
        return current >= startDate && current <= endDate;
    }

    // Période qui traverse le changement d'année.
    return current >= startDate || current <= endDate;
};

const getOpeningRanges = (
    date: Date,
    schedule: OpeningHoursSchedule
) => {
    const period = schedule.periods.find((item) =>
        isDateInPeriod(date, item)
    );

    if (!period) return [];

    const day = WEEK_DAYS[date.getDay()];

    return period.days[day] ?? [];
};

export const getOpeningStatus = (
    schedule: OpeningHoursSchedule | undefined,
    now: Date = new Date()
): OpeningStatus | null => {
    if (!schedule || schedule.periods.length === 0) {
        return null;
    }

    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    const todayRanges = getOpeningRanges(now, schedule);

    for (const range of todayRanges) {
        const [openHour, openMinute] = range.open.split(":").map(Number);
        const [closeHour, closeMinute] = range.close.split(":").map(Number);

        const openMinutes = openHour * 60 + openMinute;
        const closeMinutes = closeHour * 60 + closeMinute;

        if (
            currentMinutes >= openMinutes &&
            currentMinutes < closeMinutes
        ) {
            const remainingMinutes = closeMinutes - currentMinutes;

            if (remainingMinutes <= 60) {
                return {
                    status: "closing-soon",
                    message: `Ferme dans ${remainingMinutes} min`,
                };
            }

            return {
                status: "open",
                message: `Ouvert · Ferme à ${range.close.replace(":", "h")}`,
            };
        }
    }

    // Recherche de la prochaine ouverture dans les 7 jours.
    for (let offset = 0; offset < 7; offset++) {
        const date = new Date(now);
        date.setDate(now.getDate() + offset);

        const ranges = getOpeningRanges(date, schedule);

        for (const range of ranges) {
            const [hour, minute] = range.open.split(":").map(Number);
            const openingDate = new Date(date);
            openingDate.setHours(hour, minute, 0, 0);

            if (openingDate > now) {
                const dayLabel =
                    offset === 0
                        ? "aujourd'hui"
                        : offset === 1
                            ? "demain"
                            : `le ${openingDate.toLocaleDateString("fr-FR", {
                                weekday: "long",
                            })}`;

                return {
                    status: "opening-soon",
                    message: `Ouvre ${dayLabel} à ${formatTime(openingDate)}`,
                };
            }
        }
    }

    return {
        status: "closed",
        message: "Fermé",
    };
};
