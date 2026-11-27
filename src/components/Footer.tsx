import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { profile } from '@/data/site';
import CopyEmail from '@/components/CopyEmail';
import LocalTime from '@/components/LocalTime';
import Magnetic from '@/components/Magnetic';
import Wordmark from '@/components/Wordmark';
import Reveal from '@/components/Reveal';

export default function Footer() {
    return (
        <footer id="contact" data-theme="dark" className="relative overflow-hidden mt-auto rounded-t-[2rem] bg-ink text-cream md:rounded-t-[3rem]">
            <div className="shell pb-10 pt-20 md:pt-32">
                <Reveal>
                    <p className="eyebrow mb-8 text-cream/50">Contact</p>
                    <h2 className="display max-w-4xl text-[clamp(2.5rem,7vw,6rem)] font-medium leading-[0.98]">
                        Let&rsquo;s build the next big <em className="text-rose">thing</em> together.
                    </h2>

                    <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-5 md:mt-16">
                        <a href={`mailto:${profile.email}`} data-cursor="Email" className="group inline-flex max-w-full items-center gap-4">
                            <span className="relative break-all text-xl md:text-3xl">
                                {profile.email}
                                <span className="absolute inset-x-0 -bottom-1.5 h-px bg-cream/25" />
                                <span className="absolute inset-x-0 -bottom-1.5 h-px origin-left scale-x-0 bg-rose transition-transform duration-700 ease-out-expo group-hover:scale-x-100" />
                            </span>
                            <Magnetic strength={0.5}>
                                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-rose text-ink transition-transform duration-500 ease-out-expo group-hover:rotate-45 md:size-14">
                                    <ArrowUpRight className="size-5 md:size-6" />
                                </span>
                            </Magnetic>
                        </a>
                        <CopyEmail email={profile.email} />
                    </div>
                </Reveal>

                <dl className="mt-20 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-cream/10 pt-10 md:mt-28 md:grid-cols-4">
                    <div>
                        <dt className="eyebrow mb-3 text-cream/45">Social</dt>
                        <dd>
                            <a
                                href={profile.github.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-lg text-cream/80 transition-colors hover:text-rose"
                            >
                                GitHub <ArrowUpRight className="size-4" />
                            </a>
                        </dd>
                    </div>
                    <div>
                        <dt className="eyebrow mb-3 text-cream/45">Phone</dt>
                        <dd>
                            <a href={profile.phone.href} className="text-lg text-cream/80 transition-colors hover:text-rose">
                                {profile.phone.display}
                            </a>
                        </dd>
                    </div>
                    <div>
                        <dt className="eyebrow mb-3 text-cream/45">Location</dt>
                        <dd className="text-lg text-cream/80">{profile.location}</dd>
                    </div>
                    <div>
                        <dt className="eyebrow mb-3 text-cream/45">Local time</dt>
                        <dd className="text-lg text-cream/80">
                            <LocalTime timeZone={profile.timeZone} /> <span className="text-cream/45">ICT</span>
                        </dd>
                    </div>
                </dl>

                <div className="mt-16">
                    <Wordmark text={profile.name} />
                </div>

                <div className="mt-8 flex items-center justify-between gap-6">
                    <p className="eyebrow text-[10px] text-cream/45">
                        &copy; {new Date().getFullYear()} {profile.name}
                    </p>
                    <a
                        href="#top"
                        className="eyebrow group inline-flex items-center gap-2 text-[10px] text-cream/60 transition-colors hover:text-rose"
                    >
                        Back to top
                        <ArrowUp className="size-3.5 transition-transform duration-300 group-hover:-translate-y-1" />
                    </a>
                </div>
            </div>
        </footer>
    );
}
