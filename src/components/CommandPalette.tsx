'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { CornerDownLeft, Search } from 'lucide-react';
import { profile, projects } from '@/data/site';
import { cn } from '@/utils/cn';

type Command = { id: string; group: string; label: string; hint?: string; run: () => void };

/** Quick search: Ctrl/⌘ + K (or the header button) to jump anywhere on the site. */
export default function CommandPalette() {
    const router = useRouter();
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState('');
    const [active, setActive] = useState(0);
    const inputRef = useRef<HTMLInputElement>(null);
    const lastFocus = useRef<HTMLElement | null>(null);

    const commands = useMemo<Command[]>(() => {
        const go = (href: string) => () => router.push(href);
        const external = (href: string) => () => window.open(href, '_blank', 'noopener,noreferrer');
        return [
            { id: 'home', group: 'Pages', label: 'Home', run: go('/') },
            { id: 'work', group: 'Pages', label: 'Work', run: go('/#work') },
            { id: 'services', group: 'Pages', label: 'What I do', run: go('/#services') },
            { id: 'about', group: 'Pages', label: 'About', run: go('/#about') },
            { id: 'profile', group: 'Pages', label: 'Profile & skills', run: go('/profile') },
            ...projects.map((p) => ({
                id: p.slug,
                group: 'Projects',
                label: p.name,
                hint: p.kind,
                run: go(`/projects/${p.slug}`),
            })),
            ...projects
                .filter((p) => p.demo)
                .map((p) => ({
                    id: `${p.slug}-demo`,
                    group: 'Live demos',
                    label: `Open ${p.name}`,
                    hint: 'New tab',
                    run: external(p.demo as string),
                })),
            {
                id: 'email',
                group: 'Contact',
                label: 'Send an email',
                hint: profile.email,
                run: () => {
                    window.location.href = `mailto:${profile.email}`;
                },
            },
            {
                id: 'copy',
                group: 'Contact',
                label: 'Copy email address',
                run: () => void navigator.clipboard?.writeText(profile.email),
            },
            { id: 'github', group: 'Contact', label: 'Open GitHub', hint: 'New tab', run: external(profile.github.href) },
        ];
    }, [router]);

    const results = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) return commands;
        return commands.filter((c) => `${c.label} ${c.group} ${c.hint ?? ''}`.toLowerCase().includes(q));
    }, [commands, query]);

    const show = () => {
        lastFocus.current = document.activeElement as HTMLElement | null;
        setQuery('');
        setActive(0);
        setOpen(true);
    };
    const close = () => {
        setOpen(false);
        lastFocus.current?.focus?.();
    };

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                setOpen((isOpen) => {
                    if (!isOpen) {
                        lastFocus.current = document.activeElement as HTMLElement | null;
                        setQuery('');
                        setActive(0);
                    }
                    return !isOpen;
                });
            }
        };
        window.addEventListener('keydown', onKey);
        window.addEventListener('palette:open', show);
        return () => {
            window.removeEventListener('keydown', onKey);
            window.removeEventListener('palette:open', show);
        };
    }, []);

    useEffect(() => {
        if (open) inputRef.current?.focus();
    }, [open]);

    const choose = (command: Command | undefined) => {
        if (!command) return;
        close();
        command.run();
    };

    let lastGroup = '';

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    className="fixed inset-0 z-[130] flex items-start justify-center bg-ink/55 p-4 pt-[14vh] backdrop-blur-sm"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    onPointerDown={(e) => {
                        if (e.target === e.currentTarget) close();
                    }}
                >
                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-label="Quick search"
                        className="w-full max-w-xl overflow-hidden rounded-3xl bg-cream text-ink shadow-[0_40px_100px_-20px_rgba(21,21,21,0.7)] ring-1 ring-ink/10"
                        initial={{ opacity: 0, y: -24, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -16, scale: 0.97 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        onKeyDown={(e) => {
                            if (e.key === 'Escape') close();
                            else if (e.key === 'ArrowDown') {
                                e.preventDefault();
                                setActive((i) => (i + 1) % Math.max(results.length, 1));
                            } else if (e.key === 'ArrowUp') {
                                e.preventDefault();
                                setActive((i) => (i - 1 + results.length) % Math.max(results.length, 1));
                            } else if (e.key === 'Enter') {
                                e.preventDefault();
                                choose(results[active]);
                            } else if (e.key === 'Tab') {
                                // Keep focus inside the dialog.
                                e.preventDefault();
                            }
                        }}
                    >
                        <div className="flex items-center gap-3 border-b border-ink/10 px-5">
                            <Search className="size-5 shrink-0 text-wine" />
                            <input
                                ref={inputRef}
                                value={query}
                                onChange={(e) => {
                                    setQuery(e.target.value);
                                    setActive(0);
                                }}
                                placeholder="Jump to a page, project or action…"
                                role="combobox"
                                aria-expanded="true"
                                aria-controls="palette-list"
                                aria-activedescendant={results[active] ? `palette-${results[active].id}` : undefined}
                                className="h-16 w-full bg-transparent text-lg outline-none placeholder:text-ink/40"
                            />
                            <kbd className="eyebrow rounded-md border border-ink/15 px-2 py-1 text-[10px] text-ink/50">Esc</kbd>
                        </div>

                        <ul id="palette-list" role="listbox" data-lenis-prevent className="max-h-[50vh] overflow-y-auto p-2">
                            {results.length === 0 && <li className="px-4 py-8 text-center text-ink/60">Nothing matches &ldquo;{query}&rdquo;.</li>}
                            {results.map((command, i) => {
                                const heading = command.group !== lastGroup ? command.group : null;
                                lastGroup = command.group;
                                return (
                                    <li key={command.id} role="presentation">
                                        {heading && <p className="eyebrow px-4 pb-2 pt-4 text-[10px] text-ink/50">{heading}</p>}
                                        <button
                                            type="button"
                                            id={`palette-${command.id}`}
                                            role="option"
                                            aria-selected={i === active}
                                            tabIndex={-1}
                                            onPointerMove={() => setActive(i)}
                                            onClick={() => choose(command)}
                                            className={cn(
                                                'flex w-full items-center justify-between gap-4 rounded-2xl px-4 py-3 text-left transition-colors',
                                                i === active ? 'bg-wine text-cream' : 'text-ink',
                                            )}
                                        >
                                            <span className="font-medium">{command.label}</span>
                                            <span className="flex items-center gap-3 text-sm opacity-70">
                                                {command.hint}
                                                {i === active && <CornerDownLeft className="size-4" />}
                                            </span>
                                        </button>
                                    </li>
                                );
                            })}
                        </ul>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
