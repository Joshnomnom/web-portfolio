'use client';

export default function Footer() {
    return (
        <footer className="bg-[#151515] py-24 px-12 md:px-24">
            <div className="max-w-5xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-start gap-16 md:gap-32 pb-24 border-b border-white/5">
                    <div className="md:w-1/2">
                        <h2 className="text-4xl md:text-6xl text-white font-medium leading-none tracking-tighter mb-8">
                            Let's build the <br />
                            next big <span className="text-[#ea638c] italic">thing</span> together.
                        </h2>
                        <a href="mailto:jakkapat.kai@gmail.com" className="group text-xl md:text-2xl text-white/60 hover:text-white transition-colors duration-300 font-serif">
                            jakkapat.kai@gmail.com
                            <div className="h-[1px] w-0 group-hover:w-full bg-[#ea638c] transition-all duration-500 mt-1" />
                        </a>
                    </div>

                    <div className="md:w-1/2 flex flex-col md:items-end space-y-8">
                        <div className="text-right">
                            <span className="text-[10px] uppercase tracking-[0.3em] text-white/30 block mb-3 font-bold">Social</span>
                            <a href="https://github.com/Joshnomnom" target="_blank" rel="noopener noreferrer" className="text-xl md:text-2xl text-white/60 hover:text-white transition-colors duration-300 font-serif block">
                                GitHub
                            </a>
                        </div>
                        <div className="text-right">
                            <span className="text-[10px] uppercase tracking-[0.3em] text-white/30 block mb-3 font-bold">Location</span>
                            <span className="text-xl md:text-2xl text-white/60 font-serif block">
                                Bangkok, Thailand
                            </span>
                        </div>
                    </div>
                </div>

                <div className="pt-12 flex flex-col md:flex-row justify-between items-center gap-6">
                    <span className="text-[10px] uppercase tracking-[0.4em] text-white/20 font-bold">
                        &copy; 2026 Jakkapat Kaiya — Purely Handcrafted
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.4em] text-white/20 font-bold">
                        Mobile Developer Portfolio
                    </span>
                </div>
            </div>
        </footer>
    );
}
