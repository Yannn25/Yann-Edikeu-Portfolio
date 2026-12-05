"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, Search } from "lucide-react";

type TechnologySelectProps = {
  value: string;
  options: string[];
  allLabel: string;
  searchLabel: string;
  emptyLabel: string;
  labelledBy: string;
  onChange: (value: string) => void;
};

export function TechnologySelect({
  value,
  options,
  allLabel,
  searchLabel,
  emptyLabel,
  labelledBy,
  onChange,
}: TechnologySelectProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const listboxId = useId();
  const selectedLabel = value === "all" ? allLabel : value;

  const visibleOptions = useMemo(() => {
    const allOptions = [
      { value: "all", label: allLabel },
      ...options.map((option) => ({ value: option, label: option })),
    ];
    const normalizedQuery = query.trim().toLocaleLowerCase();
    return normalizedQuery
      ? allOptions.filter((option) =>
          option.label.toLocaleLowerCase().includes(normalizedQuery),
        )
      : allOptions;
  }, [allLabel, options, query]);

  useEffect(() => {
    if (!open) return;
    searchRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !rootRef.current?.contains(event.target)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, [open]);

  const selectOption = (selectedValue: string) => {
    onChange(selectedValue);
    setQuery("");
    setOpen(false);
    triggerRef.current?.focus();
  };

  const handleSearchKeyDown = (
    event: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) =>
        visibleOptions.length ? (index + 1) % visibleOptions.length : 0,
      );
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) =>
        visibleOptions.length
          ? (index - 1 + visibleOptions.length) % visibleOptions.length
          : 0,
      );
    } else if (event.key === "Enter" && visibleOptions[activeIndex]) {
      event.preventDefault();
      selectOption(visibleOptions[activeIndex].value);
    } else if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      triggerRef.current?.focus();
    }
  };

  return (
    <div ref={rootRef} className="relative w-full sm:w-64">
      <button
        ref={triggerRef}
        type="button"
        aria-labelledby={labelledBy}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => {
          setQuery("");
          setOpen((isOpen) => !isOpen);
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" && !open) {
            event.preventDefault();
            setQuery("");
            setOpen(true);
          }
        }}
        className="flex w-full items-center justify-between gap-3 rounded-lg border border-line bg-surface px-4 py-2 text-left text-sm text-ink transition-colors hover:border-accent focus-visible:border-accent"
      >
        <span className="truncate">{selectedLabel}</span>
        <ChevronDown
          aria-hidden="true"
          className={`h-4 w-4 shrink-0 text-ink-muted transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open ? (
        <div className="absolute left-0 top-full z-30 mt-2 w-full overflow-hidden rounded-lg border border-line bg-surface shadow-xl">
          <div className="flex items-center gap-2 border-b border-line px-3">
            <Search aria-hidden="true" className="h-4 w-4 shrink-0 text-ink-muted" />
            <input
              ref={searchRef}
              type="text"
              role="combobox"
              aria-label={searchLabel}
              aria-autocomplete="list"
              aria-expanded="true"
              aria-controls={listboxId}
              aria-activedescendant={
                visibleOptions[activeIndex]
                  ? `${listboxId}-option-${activeIndex}`
                  : undefined
              }
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setActiveIndex(0);
              }}
              onKeyDown={handleSearchKeyDown}
              placeholder={searchLabel}
              className="h-11 min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-ink-muted"
            />
          </div>
          <ul
            id={listboxId}
            role="listbox"
            aria-labelledby={labelledBy}
            className="max-h-60 overflow-y-auto p-1"
          >
            {visibleOptions.length ? (
              visibleOptions.map((option, index) => {
                const selected = option.value === value;
                const active = index === activeIndex;
                return (
                  <li
                    key={option.value}
                    id={`${listboxId}-option-${index}`}
                    role="option"
                    aria-selected={selected}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => selectOption(option.value)}
                    className={`flex cursor-pointer items-center justify-between rounded-md px-3 py-2 text-sm ${
                      active
                        ? "bg-accent-soft text-accent"
                        : "text-ink hover:bg-accent-soft hover:text-accent"
                    }`}
                  >
                    <span>{option.label}</span>
                    {selected ? (
                      <Check aria-hidden="true" className="h-4 w-4" />
                    ) : null}
                  </li>
                );
              })
            ) : (
              <li className="px-3 py-3 text-sm text-ink-muted">{emptyLabel}</li>
            )}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
