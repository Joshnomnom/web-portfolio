import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
    return (
        <section className="shell grid min-h-[80dvh] place-items-center pb-24 pt-40 text-center">
            <div>
                <p className="eyebrow mb-6 text-wine">Error 404</p>
                <h1 className="display text-[clamp(4rem,16vw,12rem)] font-medium leading-[0.9]">
                    Lost <em className="text-wine">page</em>
                </h1>
                <p className="mx-auto mt-8 max-w-md text-lg text-ink/75">
                    This page doesn&rsquo;t exist, or it moved somewhere else.
                </p>
                <Link
                    href="/"
                    className="group mt-10 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-4 font-semibold text-blush transition-colors duration-300 hover:bg-wine hover:text-cream"
                >
                    <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-1" />
                    Back to portfolio
                </Link>
            </div>
        </section>
    );
}
