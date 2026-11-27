'use client';

import { createContext, useContext, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import CommandPalette from '@/components/CommandPalette';
import Cursor from '@/components/Cursor';
import EasterEgg from '@/components/EasterEgg';
import Preloader from '@/components/Preloader';

const IntroContext = createContext(true);

/** True once the opening curtain has finished, so entrance animations can start on cue. */
export const useIntroReady = () => useContext(IntroContext);

export default function Providers({ children }: { children: React.ReactNode }) {
    const [ready, setReady] = useState(false);

    return (
        // reducedMotion="user" honors the visitor's "reduce motion" setting everywhere.
        <MotionConfig reducedMotion="user">
            <IntroContext.Provider value={ready}>
                <Preloader onDone={setReady} />
                {children}
                <Cursor />
                <CommandPalette />
                <EasterEgg />
            </IntroContext.Provider>
        </MotionConfig>
    );
}
