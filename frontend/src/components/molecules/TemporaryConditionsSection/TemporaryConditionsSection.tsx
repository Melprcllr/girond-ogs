
import { useState } from "react";
import { X, CalendarDays, ExternalLink, ChevronRight } from "lucide-react";

import type {
    PlaceTemporaryCondition,
    PlaceAccessBan,
    PlaceEvent,
    PlaceScheduledClosure,
} from "../../../types/Place";

import "./TemporaryConditionsSection.scss";

interface Props {
    conditions?: PlaceTemporaryCondition[];
}

interface DisplayCondition {
    id: string;
    type: "access-ban" | "event" | "scheduled-closure";
    title: string;
    date: string;
    endDate?: string;
    time?: string;
    description?: string;
    source?: {
        name: string;
        url?: string;
    };
}

function parseDate(value: string): Date {
    const [year, month, day] = value.split("-").map(Number);
    return new Date(year, month - 1, day);
}

function getDateString(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function getStartOfWeek(date: Date): Date {
    const result = new Date(date);
    result.setHours(0, 0, 0, 0);

    const day = result.getDay();
    result.setDate(result.getDate() - (day === 0 ? 6 : day - 1));

    return result;
}

function getEndOfWeek(date: Date): Date {
    const result = getStartOfWeek(date);
    result.setDate(result.getDate() + 6);
    result.setHours(23, 59, 59, 999);

    return result;
}

function formatDate(value: string): string {
    return parseDate(value).toLocaleDateString("fr-FR", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });
}

function formatDateRange(start: string, end?: string): string {
    if (!end || start === end) {
        return formatDate(start);
    }

    return `Du ${formatDate(start)} au ${formatDate(end)}`;
}

function getConditionItems(
    conditions: PlaceTemporaryCondition[]
): DisplayCondition[] {
    const items: DisplayCondition[] = [];

    conditions.forEach((condition) => {
        if (condition.type === "access-ban") {
            const ban = condition as PlaceAccessBan;

            items.push({
                id: ban.id,
                type: "access-ban",
                title: "Interdiction d'accès au public",
                date: ban.startDate,
                endDate: ban.endDate,
                description: ban.description,
                source: ban.source,
            });
        }

        if (condition.type === "event") {
            const event = condition as PlaceEvent;

            items.push({
                id: event.id,
                type: "event",
                title: event.name,
                date: event.startDate,
                endDate: event.endDate,
                description: event.description,
                source: event.source,
            });
        }

        if (condition.type === "scheduled-closure") {
            const closure = condition as PlaceScheduledClosure;

            closure.dates.forEach((closureDate, index) => {
                items.push({
                    id: `${closure.id}-${index}`,
                    type: "scheduled-closure",
                    title: "Fermeture exceptionnelle",
                    date: closureDate.date,
                    time:
                        closureDate.startTime && closureDate.endTime
                            ? `${closureDate.startTime} – ${closureDate.endTime}`
                            : undefined,
                    description: closure.reason,
                    source: closure.source,
                });
            });
        }
    });

    return items.sort((a, b) => {
        const dateComparison = a.date.localeCompare(b.date);

        if (dateComparison !== 0) {
            return dateComparison;
        }

        return (a.time ?? "").localeCompare(b.time ?? "");
    });
}

function isItemActive(item: DisplayCondition, now: Date): boolean {
    const currentDate = getDateString(now);

    if (item.type === "access-ban" || item.type === "event") {
        return (
            currentDate >= item.date &&
            currentDate <= (item.endDate ?? item.date)
        );
    }

    if (item.date !== currentDate) {
        return false;
    }

    if (!item.time) {
        return true;
    }

    const [start, end] = item.time.split(" – ");
    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    const [startHour, startMinute] = start.split(":").map(Number);
    const [endHour, endMinute] = end.split(":").map(Number);

    return (
        currentMinutes >= startHour * 60 + startMinute &&
        currentMinutes < endHour * 60 + endMinute
    );
}

function isItemUpcoming(item: DisplayCondition, now: Date): boolean {
    const currentDate = getDateString(now);

    if (item.type === "access-ban" || item.type === "event") {
        return (item.endDate ?? item.date) >= currentDate;
    }

    if (item.date > currentDate) {
        return true;
    }

    if (item.date < currentDate || !item.time) {
        return false;
    }

    const end = item.time.split(" – ")[1];
    const [hour, minute] = end.split(":").map(Number);

    return now.getHours() * 60 + now.getMinutes() < hour * 60 + minute;
}

function getMonthLabel(date: string): string {
    return parseDate(date).toLocaleDateString("fr-FR", {
        month: "long",
        year: "numeric",
    });
}

function TemporaryConditionItem({
    item,
    active = false,
}: {
    item: DisplayCondition;
    active?: boolean;
}) {
    return (
        <article
            className={`temporary-conditions__item temporary-conditions__item--${item.type}`}
        >
            <div className="temporary-conditions__item-heading">
                <strong>{item.title}</strong>

                {active && (
                    <span className="temporary-conditions__active">
                        En cours
                    </span>
                )}
            </div>

            <p className="temporary-conditions__date">
                <CalendarDays size={15} aria-hidden="true" />
                <span>
                    {formatDateRange(item.date, item.endDate)}
                    {item.time && ` · ${item.time}`}
                </span>
            </p>

            {item.description && (
                <p className="temporary-conditions__description">
                    {item.description}
                </p>
            )}

            {item.source?.url && (
                <a
                    className="temporary-conditions__source"
                    href={item.source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    {item.source.name}
                    <ExternalLink size={13} aria-hidden="true" />
                </a>
            )}
        </article>
    );
}

export default function TemporaryConditionsSection({
    conditions = [],
}: Props) {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const now = new Date();
    const weekStart = getStartOfWeek(now);
    const weekEnd = getEndOfWeek(now);

    const items = getConditionItems(conditions);

    const activeItems = items.filter((item) =>
        isItemActive(item, now)
    );

    const weekItems = items.filter((item) => {
        const date = parseDate(item.date);

        return (
            date >= weekStart &&
            date <= weekEnd &&
            !isItemActive(item, now) &&
            isItemUpcoming(item, now)
        );
    });

    const visibleItems = [...activeItems, ...weekItems];

    const futureItems = items.filter((item) =>
        isItemUpcoming(item, now)
    );

    const groupedItems = futureItems.reduce<
        Record<string, DisplayCondition[]>
    >((groups, item) => {
        const month = getMonthLabel(item.date);

        if (!groups[month]) {
            groups[month] = [];
        }

        groups[month].push(item);
        return groups;
    }, {});

    if (visibleItems.length === 0 && futureItems.length === 0) {
        return null;
    }

    return (
        <>
            <section
                className="temporary-conditions"
                aria-label="Conditions temporaires"
            >
                <h3 className="temporary-conditions__title">
                    <CalendarDays size={19} aria-hidden="true" />
                    À savoir avant votre balade
                </h3>

                {visibleItems.length > 0 && (
                    <div className="temporary-conditions__list">
                        {visibleItems.map((item) => (
                            <TemporaryConditionItem
                                key={`${item.id}-${item.date}`}
                                item={item}
                                active={isItemActive(item, now)}
                            />
                        ))}
                    </div>
                )}

                {futureItems.length > 0 && (
                    <button
                        type="button"
                        className="temporary-conditions__more"
                        onClick={() => setIsModalOpen(true)}
                    >
                        <span>
                            Voir les événements et fermetures à venir
                        </span>
                        <ChevronRight size={18} aria-hidden="true" />
                    </button>
                )}
            </section>

            {isModalOpen && (
                <div
                    className="temporary-conditions-modal"
                    role="presentation"
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) {
                            setIsModalOpen(false);
                        }
                    }}
                >
                    <section
                        className="temporary-conditions-modal__content"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="temporary-conditions-modal-title"
                    >
                        <header className="temporary-conditions-modal__header">
                            <div>
                                <h2 id="temporary-conditions-modal-title">
                                    Événements et fermetures à venir
                                </h2>
                                <p>
                                    {futureItems.length} information(s) à venir
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => setIsModalOpen(false)}
                                aria-label="Fermer"
                            >
                                <X size={22} />
                            </button>
                        </header>

                        <div className="temporary-conditions-modal__body">
                            {Object.entries(groupedItems).map(
                                ([month, monthItems]) => (
                                    <section
                                        className="temporary-conditions-modal__month"
                                        key={month}
                                    >
                                        <h3>{month}</h3>

                                        <div className="temporary-conditions-modal__items">
                                            {monthItems.map((item) => (
                                                <TemporaryConditionItem
                                                    key={`${item.id}-${item.date}`}
                                                    item={item}
                                                    active={isItemActive(item, now)}
                                                />
                                            ))}
                                        </div>
                                    </section>
                                )
                            )}

                            {futureItems.length === 0 && (
                                <p>Aucune condition à venir.</p>
                            )}
                        </div>
                    </section>
                </div>
            )}
        </>
    );
}
