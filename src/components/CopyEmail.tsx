'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy } from 'lucide-react';

/** Copies the address to the clipboard and confirms with a quick swap. */
export default function CopyEmail({ email }: { email: string }) {
    const [copied, setCopied] = useState(false);

    return (
        <button
            type="button"
            onClick={async () => {
                try {
                    await navigator.clipboard.writeText(email);
                    setCopied(true);
                    window.setTimeout(() => setCopied(false), 1800);
                } catch {
                    window.location.href = `mailto:${email}`;
                }
            }}
            className="eyebrow inline-flex h-11 items-center gap-2 overflow-hidden rounded-full border border-cream/25 px-5 text-[10px] text-cream/80 transition-colors hover:border-rose hover:text-rose"
        >
            <AnimatePresence mode="wait" initial={false}>
                <motion.span
                    key={copied ? 'done' : 'idle'}
                    className="inline-flex items-center gap-2"
                    initial={{ y: 16, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -16, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                >
                    {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
                    <span aria-live="polite">{copied ? 'Copied' : 'Copy email'}</span>
                </motion.span>
            </AnimatePresence>
        </button>
    );
}
