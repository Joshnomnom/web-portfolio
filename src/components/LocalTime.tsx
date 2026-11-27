'use client';

import { useEffect, useState } from 'react';

/** Live clock for a given time zone. Renders a placeholder until mounted so server and client HTML match. */
export default function LocalTime({ timeZone }: { timeZone: string }) {
    const [time, setTime] = useState<string | null>(null);

    useEffect(() => {
        const format = new Intl.DateTimeFormat('en-GB', {
            timeZone,
            hour: '2-digit',
            minute: '2-digit',
        });
        const tick = () => setTime(format.format(new Date()));
        tick();
        const id = window.setInterval(tick, 15_000);
        return () => window.clearInterval(id);
    }, [timeZone]);

    return (
        <time className="tabular-nums" suppressHydrationWarning>
            {time ?? '--:--'}
        </time>
    );
}
