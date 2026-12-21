
import { useMemo, useState } from "react";
import type { KeyboardEvent } from "react";

import type { Town } from "../../../data/towns";

import Input from "../../atoms/Input/Input";
import Button from "../../atoms/Button/Button";
import Badge from "../../atoms/Badge/Badge";

import "./SearchBar.scss";

interface SearchBarProps {
    towns: Town[];
    selectedTown: Town | null;
    onSelect: (town: Town) => void;
    onClear: () => void;
    disabled?: boolean;
    placeholder?: string;
    className?: string;
}

function normalizeText(value: string): string {
    return value
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "");
}

function SearchBar({
    towns,
    selectedTown,
    onSelect,
    onClear,
    disabled = false,
    placeholder = "Rechercher une commune ou un code postal...",
    className = "",
}: SearchBarProps) {
    const [query, setQuery] = useState("");
    const [activeSuggestionIndex, setActiveSuggestionIndex] = useState(-1);

    const suggestions = useMemo(() => {
        const normalizedQuery = normalizeText(query);

        if (!normalizedQuery) {
            return [];
        }

        return towns.filter((town) => {
            const matchesName = normalizeText(town.name)
                .includes(normalizedQuery);

            const matchesPostalCode = town.postalCodes.some((code) =>
                code.includes(normalizedQuery)
            );

            return matchesName || matchesPostalCode;
        });
    }, [towns, query]);

    const handleQueryChange = (value: string) => {
        setQuery(value);
        setActiveSuggestionIndex(-1);
    };

    const handleSelect = (town: Town) => {
        onSelect(town);
        setQuery("");
        setActiveSuggestionIndex(-1);
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "Escape") {
            event.preventDefault();
            setQuery("");
            setActiveSuggestionIndex(-1);
            return;
        }

        if (suggestions.length === 0) {
            return;
        }

        if (event.key === "ArrowDown") {
            event.preventDefault();

            setActiveSuggestionIndex((currentIndex) =>
                currentIndex >= suggestions.length - 1
                    ? 0
                    : currentIndex + 1
            );

            return;
        }

        if (event.key === "ArrowUp") {
            event.preventDefault();

            setActiveSuggestionIndex((currentIndex) =>
                currentIndex <= 0
                    ? suggestions.length - 1
                    : currentIndex - 1
            );

            return;
        }

        if (event.key === "Enter") {
            event.preventDefault();

            const selectedIndex =
                activeSuggestionIndex >= 0
                    ? activeSuggestionIndex
                    : 0;

            handleSelect(suggestions[selectedIndex]);
        }
    };

    const classes = ["search-bar", className]
        .filter(Boolean)
        .join(" ");

    return (
        <div className={classes}>
            <div className="search-bar__input-wrapper">
                <Input
                    label="Commune ou code postal"
                    placeholder={placeholder}
                    value={query}
                    onChange={(event) => handleQueryChange(event.target.value)}
                    onKeyDown={handleKeyDown}
                    disabled={disabled}
                    autoComplete="off"
                    aria-autocomplete="list"
                    aria-expanded={query.trim().length > 0}
                    aria-controls="town-suggestions"
                    aria-activedescendant={
                        activeSuggestionIndex >= 0
                            ? `town-suggestion-${suggestions[activeSuggestionIndex]?.id}`
                            : undefined
                    }
                />

                {query && (
                    <Button
                        variant="tertiary"
                        size="small"
                        onClick={() => handleQueryChange("")}
                        disabled={disabled}
                        aria-label="Effacer la recherche"
                    >
                        Effacer
                    </Button>
                )}
            </div>

            {query.trim() && (
                <ul
                    id="town-suggestions"
                    className="search-bar__suggestions"
                    role="listbox"
                    aria-label="Communes proposées"
                >
                    {suggestions.length > 0 ? (
                        suggestions.map((town, index) => (
                            <li key={town.id} role="none">
                                <Button
                                    variant="tertiary"
                                    fullWidth
                                    id={`town-suggestion-${town.id}`}
                                    role="option"
                                    aria-selected={activeSuggestionIndex === index}
                                    onClick={() => handleSelect(town)}
                                    disabled={disabled}
                                >
                                    <span
                                        className={`search-bar__suggestion ${
                                            activeSuggestionIndex === index
                                                ? "search-bar__suggestion--active"
                                                : ""
                                        }`}
                                    >
                                        <span>{town.name}</span>
                                        <span className="search-bar__postal-code">
                                            {town.postalCodes.join(", ")}
                                        </span>
                                    </span>
                                </Button>
                            </li>
                        ))
                    ) : (
                        <li className="search-bar__empty" role="status">
                            Aucune commune trouvée en Gironde.
                        </li>
                    )}
                </ul>
            )}

            {selectedTown && (
                <div className="search-bar__selection">
                    <Badge variant="success" size="medium">
                        {selectedTown.name} ({selectedTown.postalCodes.join(", ")})
                    </Badge>

                    <Button
                        variant="tertiary"
                        size="small"
                        onClick={onClear}
                        disabled={disabled}
                        aria-label={`Supprimer la commune ${selectedTown.name}`}
                    >
                        ×
                    </Button>
                </div>
            )}
        </div>
    );
}

export default SearchBar;
