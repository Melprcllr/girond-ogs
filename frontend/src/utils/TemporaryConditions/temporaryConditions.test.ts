
import { describe, expect, it } from "vitest";

import {
    isAccessBanActive,
    isEventActive,
    isScheduledClosureActive,
    isTemporaryConditionActive,
    isPlaceUnavailable,
} from "./temporaryConditions";

import type {
    PlaceAccessBan,
    PlaceEvent,
    PlaceScheduledClosure,
} from "../../types/Place";

describe("Temporary conditions", () => {
    describe("isAccessBanActive", () => {
        const condition: PlaceAccessBan = {
            id: "ban-1",
            type: "access-ban",
            startDate: "2026-09-30",
            endDate: "2027-02-28",
        };

        it("returns true during the access ban", () => {
            expect(
                isAccessBanActive(condition, new Date(2026, 11, 17))
            ).toBe(true);
        });

        it("includes the first day", () => {
            expect(
                isAccessBanActive(condition, new Date(2026, 8, 30))
            ).toBe(true);
        });

        it("includes the last day", () => {
            expect(
                isAccessBanActive(condition, new Date(2027, 1, 28))
            ).toBe(true);
        });

        it("returns false before the ban", () => {
            expect(
                isAccessBanActive(condition, new Date(2026, 8, 29))
            ).toBe(false);
        });

        it("returns false after the ban", () => {
            expect(
                isAccessBanActive(condition, new Date(2027, 2, 1))
            ).toBe(false);
        });
    });

    describe("isEventActive", () => {
        const event: PlaceEvent = {
            id: "event-1",
            type: "event",
            name: "Triathlon",
            startDate: "2026-12-19",
            endDate: "2026-12-20",
        };

        it("returns true during a multi-day event", () => {
            expect(
                isEventActive(event, new Date(2026, 11, 19))
            ).toBe(true);

            expect(
                isEventActive(event, new Date(2026, 11, 20))
            ).toBe(true);
        });

        it("returns false before the event", () => {
            expect(
                isEventActive(event, new Date(2026, 11, 18))
            ).toBe(false);
        });

        it("returns false after the event", () => {
            expect(
                isEventActive(event, new Date(2026, 11, 21))
            ).toBe(false);
        });

        it("handles an event without an end date", () => {
            const singleDayEvent: PlaceEvent = {
                id: "event-2",
                type: "event",
                name: "Course nature",
                startDate: "2026-12-19",
            };

            expect(
                isEventActive(singleDayEvent, new Date(2026, 11, 19))
            ).toBe(true);

            expect(
                isEventActive(singleDayEvent, new Date(2026, 11, 20))
            ).toBe(false);
        });
    });

    describe("isScheduledClosureActive", () => {
        const closure: PlaceScheduledClosure = {
            id: "closure-1",
            type: "scheduled-closure",
            reason: "Régulation des sangliers",
            dates: [
                {
                    date: "2026-12-17",
                    startTime: "08:00",
                    endTime: "16:00",
                },
            ],
        };

        it("returns true during the closure", () => {
            expect(
                isScheduledClosureActive(
                    closure,
                    new Date(2026, 11, 17, 10, 0)
                )
            ).toBe(true);
        });

        it("returns true at the start time", () => {
            expect(
                isScheduledClosureActive(
                    closure,
                    new Date(2026, 11, 17, 8, 0)
                )
            ).toBe(true);
        });

        it("returns false at the end time", () => {
            expect(
                isScheduledClosureActive(
                    closure,
                    new Date(2026, 11, 17, 16, 0)
                )
            ).toBe(false);
        });

        it("returns false before the start time", () => {
            expect(
                isScheduledClosureActive(
                    closure,
                    new Date(2026, 11, 17, 7, 59)
                )
            ).toBe(false);
        });

        it("returns false on another date", () => {
            expect(
                isScheduledClosureActive(
                    closure,
                    new Date(2026, 11, 18, 10, 0)
                )
            ).toBe(false);
        });

        it("handles a full-day closure without hours", () => {
            const fullDayClosure: PlaceScheduledClosure = {
                id: "closure-2",
                type: "scheduled-closure",
                dates: [{ date: "2026-12-17" }],
            };

            expect(
                isScheduledClosureActive(
                    fullDayClosure,
                    new Date(2026, 11, 17, 23, 30)
                )
            ).toBe(true);
        });

        it("handles multiple closure dates", () => {
            const multipleClosures: PlaceScheduledClosure = {
                id: "closure-3",
                type: "scheduled-closure",
                dates: [
                    { date: "2026-12-01" },
                    { date: "2027-01-05" },
                    { date: "2027-02-09" },
                ],
            };

            expect(
                isScheduledClosureActive(
                    multipleClosures,
                    new Date(2027, 0, 5, 10, 0)
                )
            ).toBe(true);
        });
    });

    describe("isTemporaryConditionActive", () => {
        it("detects an active event", () => {
            const event: PlaceEvent = {
                id: "event-3",
                type: "event",
                name: "Triathlon",
                startDate: "2026-12-17",
            };

            expect(
                isTemporaryConditionActive(
                    event,
                    new Date(2026, 11, 17, 10, 0)
                )
            ).toBe(true);
        });
    });

    describe("isPlaceUnavailable", () => {
        it("returns true when dogs are prohibited", () => {
            expect(
                isPlaceUnavailable([], true, new Date(2026, 11, 17))
            ).toBe(true);
        });

        it("returns true during an access ban", () => {
            const conditions: PlaceAccessBan[] = [
                {
                    id: "ban-2",
                    type: "access-ban",
                    startDate: "2026-12-01",
                    endDate: "2026-12-31",
                },
            ];

            expect(
                isPlaceUnavailable(
                    conditions,
                    false,
                    new Date(2026, 11, 17)
                )
            ).toBe(true);
        });

        it("returns true during a scheduled closure", () => {
            const conditions: PlaceScheduledClosure[] = [
                {
                    id: "closure-4",
                    type: "scheduled-closure",
                    dates: [{ date: "2026-12-17" }],
                },
            ];

            expect(
                isPlaceUnavailable(
                    conditions,
                    false,
                    new Date(2026, 11, 17, 10, 0)
                )
            ).toBe(true);
        });

        it("returns false when only an event is active", () => {
            const conditions: PlaceEvent[] = [
                {
                    id: "event-4",
                    type: "event",
                    name: "Triathlon",
                    startDate: "2026-12-17",
                },
            ];

            expect(
                isPlaceUnavailable(
                    conditions,
                    false,
                    new Date(2026, 11, 17)
                )
            ).toBe(false);
        });

        it("returns false when no condition prevents access", () => {
            expect(
                isPlaceUnavailable([], false, new Date(2026, 11, 17))
            ).toBe(false);
        });
    });
});
