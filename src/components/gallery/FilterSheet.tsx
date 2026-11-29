'use client';

import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';

export interface SheetFilters {
    category: string;
    institutionId: string;
    teamId: string;
}

interface Option {
    id: string;
    label: string;
}

/**
 * The gallery's institution, team and category filters as a bottom sheet, for phones and tablets.
 *
 * Built on a native modal <dialog> (the same base as the photograph viewer), so the browser traps
 * focus, closes it on Escape and returns focus to the Filters button. Choices are a draft until
 * “Show …” applies them; Close, Escape or a tap outside the sheet discard them. Reset clears the
 * three filters but never the search text.
 */
export default function FilterSheet({
    current,
    categories,
    institutions,
    teams,
    eventGroup,
    countFor,
    onApply,
    onClose,
}: {
    current: SheetFilters;
    categories: Option[];
    institutions: Option[];
    teams: (Option & { institutionId: string | null })[];
    eventGroup: Option;
    countFor: (filters: SheetFilters) => string;
    onApply: (filters: SheetFilters) => void;
    onClose: () => void;
}) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const [draft, setDraft] = useState<SheetFilters>(current);
    const onCloseRef = useRef(onClose);
    useEffect(() => {
        onCloseRef.current = onClose;
    }, [onClose]);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (!dialog.open) dialog.showModal();
        const root = document.documentElement;
        const previous = root.style.overflow;
        root.style.overflow = 'hidden';
        const handleClose = () => onCloseRef.current();
        dialog.addEventListener('close', handleClose);
        // As in the viewer: never close the dialog in a cleanup (React re-runs effects in development)
        return () => {
            dialog.removeEventListener('close', handleClose);
            root.style.overflow = previous;
        };
    }, []);

    const close = () => dialogRef.current?.close();
    const visibleTeams = teams.filter((t) => !draft.institutionId || t.institutionId === draft.institutionId);
    const active = (draft.category !== 'all' ? 1 : 0) + (draft.institutionId ? 1 : 0) + (draft.teamId ? 1 : 0);

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby="filter-sheet-title"
            // A tap on the dimmed backdrop lands on the <dialog> element itself
            onClick={(e) => {
                if (e.target === e.currentTarget) close();
            }}
            className="fixed inset-x-0 bottom-0 top-auto m-0 flex max-h-[min(85dvh,44rem)] w-full max-w-none flex-col overflow-hidden rounded-t-3xl bg-white p-0 text-gray-900 shadow-2xl animate-sheet-up backdrop:bg-black/45 motion-reduce:animate-none sm:inset-x-auto sm:left-1/2 sm:max-w-xl sm:-translate-x-1/2"
        >
            <div className="flex shrink-0 justify-center pt-2.5" aria-hidden="true">
                <span className="h-1 w-10 rounded-full bg-gray-300" />
            </div>
            <div className="flex shrink-0 items-center justify-between gap-3 px-5 pb-2 pt-1">
                <h2 id="filter-sheet-title" className="text-lg font-bold">Filters</h2>
                <button type="button" onClick={close} className="-mr-2 grid h-11 w-11 place-items-center rounded-full text-gray-600 hover:bg-gray-100 hover:text-gray-900">
                    <X className="h-5 w-5" aria-hidden="true" />
                    <span className="sr-only">Close filters</span>
                </button>
            </div>

            <div className="min-h-0 flex-1 space-y-6 overflow-y-auto overscroll-contain px-5 pb-6 pt-1">
                <fieldset>
                    <legend className="text-sm font-semibold text-gray-900">Category</legend>
                    <div className="mt-3 flex flex-wrap gap-2">
                        {[{ id: 'all', label: 'All' }, ...categories].map((c) => (
                            <label key={c.id} className="relative">
                                <input
                                    type="radio"
                                    name="gallery-sheet-category"
                                    value={c.id}
                                    checked={draft.category === c.id}
                                    onChange={() => setDraft((d) => ({ ...d, category: c.id }))}
                                    className="peer sr-only"
                                />
                                <span className="inline-flex min-h-10 cursor-pointer items-center rounded-full px-4 text-sm font-medium text-gray-700 ring-1 ring-gray-300 transition-colors peer-checked:bg-primary peer-checked:text-white peer-checked:ring-primary peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary motion-reduce:transition-none">
                                    {c.label}
                                </span>
                            </label>
                        ))}
                    </div>
                </fieldset>

                <label className="block">
                    <span className="text-sm font-semibold text-gray-900">Institution</span>
                    <select
                        value={draft.institutionId}
                        onChange={(e) => setDraft((d) => ({ ...d, institutionId: e.target.value, teamId: '' }))}
                        className="mt-2 h-12 w-full rounded-xl border border-gray-300 bg-white px-3.5 text-base text-gray-900"
                    >
                        <option value="">All institutions</option>
                        {institutions.map((i) => (
                            <option key={i.id} value={i.id}>
                                {i.label}
                            </option>
                        ))}
                    </select>
                </label>

                <label className="block">
                    <span className="text-sm font-semibold text-gray-900">Team</span>
                    <select
                        value={draft.teamId}
                        onChange={(e) => setDraft((d) => ({ ...d, teamId: e.target.value }))}
                        className="mt-2 h-12 w-full rounded-xl border border-gray-300 bg-white px-3.5 text-base text-gray-900"
                    >
                        <option value="">All teams</option>
                        {visibleTeams.map((t) => (
                            <option key={t.id} value={t.id}>
                                {t.label}
                            </option>
                        ))}
                        {!draft.institutionId && <option value={eventGroup.id}>{eventGroup.label}</option>}
                    </select>
                </label>
            </div>

            <div className="flex shrink-0 items-center gap-3 border-t border-gray-200 bg-white px-5 pb-[max(0.875rem,env(safe-area-inset-bottom))] pt-3.5">
                <button
                    type="button"
                    onClick={() => setDraft({ category: 'all', institutionId: '', teamId: '' })}
                    disabled={active === 0}
                    className="min-h-12 rounded-full px-4 text-sm font-semibold text-gray-900 underline-offset-2 hover:underline disabled:text-gray-400 disabled:no-underline"
                >
                    Reset
                </button>
                <button
                    type="button"
                    onClick={() => {
                        onApply(draft);
                        close();
                    }}
                    className="btn-primary min-h-12 flex-1 text-[15px]"
                >
                    Show {countFor(draft)}
                </button>
            </div>
        </dialog>
    );
}
