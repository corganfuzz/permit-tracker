import { useState, useRef, useEffect } from "react";
import { SearchBox, Spinner } from "@fluentui/react-components";
import { DismissRegular } from "@fluentui/react-icons";
import type { Facility } from "../../../types/permit";
import { MOCK_FACILITIES } from "../../../mockData";
import { useStyles } from "./FacilitySearch.styles";
import { type FacilitySearchProps } from "./FacilitySearch.types";

export function FacilitySearch({ selected, onChange }: FacilitySearchProps) {
    const classes = useStyles();
    const [query, setQuery] = useState("");
    const [open, setOpen] = useState(false);
    const [searching, setSearching] = useState(false);
    const wrapRef = useRef<HTMLDivElement>(null);

    const filtered = MOCK_FACILITIES.filter(f =>
        !selected.find(s => s.id === f.id) &&
        (f.name.toLowerCase().includes(query.toLowerCase()) ||
            f.city.toLowerCase().includes(query.toLowerCase()) ||
            f.businessUnit.toLowerCase().includes(query.toLowerCase()))
    );

    useEffect(() => {
        if (query.length > 0) {
            setSearching(true);
            const timer = setTimeout(() => {
                setSearching(false);
                setOpen(true);
            }, 600);
            return () => clearTimeout(timer);
        } else {
            setSearching(false);
            setOpen(false);
        }
    }, [query]);

    useEffect(() => {
        function onClickOut(e: MouseEvent) {
            if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
                setOpen(false);
            }
        }
        document.addEventListener("mousedown", onClickOut);
        return () => document.removeEventListener("mousedown", onClickOut);
    }, []);

    function select(f: Facility) {
        onChange([...selected, f]);
        setQuery(""); setOpen(false);
    }

    function remove(id: string) {
        onChange(selected.filter(f => f.id !== id));
    }

    return (
        <div ref={wrapRef} className={classes.wrapper}>
            <SearchBox
                className={classes.searchBox}
                placeholder="Search by name, city, or business unit…"
                value={query}
                onChange={(_, d) => setQuery(d.value)}
                contentAfter={searching ? <Spinner size="tiny" /> : undefined}
                size="large"
                onKeyDown={(e) => {
                    if (e.key === "Enter" && filtered.length > 0) {
                        select(filtered[0]);
                    }
                }}
            />

            {/* Dropdown */}
            {open && filtered.length > 0 && (
                <div className={classes.dropdown}>
                    {filtered.map(f => (
                        <div
                            key={f.id}
                            onClick={() => select(f)}
                            className={classes.resultItem}
                        >
                            <span className={classes.resultName}>{f.name}</span>
                            <span className={classes.resultMeta}>
                                {f.city}, {f.state} · {f.businessUnit} · {f.country}
                            </span>
                        </div>
                    ))}
                    {!searching && query.length > 0 && filtered.length === 0 && (
                        <div className={classes.emptyResult}>
                            <span className={`${classes.resultMeta} ${classes.emptyResultText}`}>No results found</span>
                        </div>
                    )}
                </div>
            )}

            {/* Chips */}
            {selected.length > 0 && (
                <div className={classes.chipsContainer}>
                    {selected.map(f => (
                        <div
                            key={f.id}
                            className={classes.chip}
                        >
                            <span className={classes.chipName}>{f.name}</span>
                            <span className={classes.chipMeta}>· {f.city}, {f.state} · {f.businessUnit}</span>
                            <button
                                onClick={() => remove(f.id)}
                                className={classes.chipRemoveBtn}
                            >
                                <DismissRegular fontSize={12} />
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
