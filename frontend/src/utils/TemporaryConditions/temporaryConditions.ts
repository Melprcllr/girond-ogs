
import type {
    PlaceAccessBan,
    PlaceEvent,
    PlaceScheduledClosure,
    PlaceTemporaryCondition,
} from "../../types/Place";

/**
 * Retourne la date locale au format YYYY-MM-DD.
 * Évite les décalages de date liés à l'interprétation UTC
 * de new Date("YYYY-MM-DD").
 */
function getLocalDateString(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

/**
 * Vérifie si une interdiction d'accès est active.
 * Les dates de début et de fin sont incluses.
 */
export function isAccessBanActive(
    condition: PlaceAccessBan,
    now: Date = new Date()
): boolean {
    const currentDate = getLocalDateString(now);

    return (
        currentDate >= condition.startDate &&
        currentDate <= condition.endDate
    );
}

/**
 * Vérifie si un événement est en cours.
 * Si aucune date de fin n'est renseignée,
 * l'événement dure une seule journée.
 */
export function isEventActive(
    condition: PlaceEvent,
    now: Date = new Date()
): boolean {
    const currentDate = getLocalDateString(now);
    const endDate = condition.endDate ?? condition.startDate;

    return (
        currentDate >= condition.startDate &&
        currentDate <= endDate
    );
}

/**
 * Vérifie si une fermeture exceptionnelle est active.
 *
 * Sans horaires complets, la fermeture concerne toute la journée.
 * Avec une heure de début et une heure de fin,
 * la fermeture est active sur l'intervalle [début, fin[.
 */
export function isScheduledClosureActive(
    condition: PlaceScheduledClosure,
    now: Date = new Date()
): boolean {
    const currentDate = getLocalDateString(now);

    return condition.dates.some((closureDate) => {
        if (closureDate.date !== currentDate) {
            return false;
        }

        const { startTime, endTime } = closureDate;

        // Sans les deux horaires, fermeture sur toute la journée.
        if (!startTime || !endTime) {
            return true;
        }

        const currentTime =
            now.getHours() * 60 + now.getMinutes();

        const [startHour, startMinute] = startTime
            .split(":")
            .map(Number);

        const [endHour, endMinute] = endTime
            .split(":")
            .map(Number);

        const start = startHour * 60 + startMinute;
        const end = endHour * 60 + endMinute;

        return currentTime >= start && currentTime < end;
    });
}

/**
 * Vérifie si une condition temporaire est actuellement active.
 *
 * Cette fonction concerne l'affichage des conditions :
 * un événement actif n'implique pas une interdiction d'accès.
 */
export function isTemporaryConditionActive(
    condition: PlaceTemporaryCondition,
    now: Date = new Date()
): boolean {
    switch (condition.type) {
        case "access-ban":
            return isAccessBanActive(condition, now);

        case "event":
            return isEventActive(condition, now);

        case "scheduled-closure":
            return isScheduledClosureActive(condition, now);

        default:
            return false;
    }
}

/**
 * Vérifie si un lieu est actuellement inaccessible
 * pour une balade avec un chien.
 *
 * Un événement seul ne rend jamais le lieu inaccessible.
 */
export function isPlaceUnavailable(
    conditions: PlaceTemporaryCondition[] = [],
    dogsProhibited = false,
    now: Date = new Date()
): boolean {
    if (dogsProhibited) {
        return true;
    }

    return conditions.some((condition) => {
        if (condition.type === "event") {
            return false;
        }

        return isTemporaryConditionActive(condition, now);
    });
}
