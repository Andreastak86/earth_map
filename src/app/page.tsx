import Link from "next/link";

const features = [
    {
        icon: "🌍",
        title: "Interaktivt kart",
        text: "Placeholder: Zoom og panorer over hele jordkloden. Her kommer selve kartet.",
    },
    {
        icon: "📍",
        title: "Steder og markører",
        text: "Placeholder: Marker favorittsteder, reiser eller interessante punkter.",
    },
    {
        icon: "🌦️",
        title: "Live-data",
        text: "Placeholder: Vær, jordskjelv eller satellittbilder i sanntid.",
    },
];

const stats = [
    { value: "195", label: "Land" },
    { value: "7", label: "Kontinenter" },
    { value: "510 M km²", label: "Overflate" },
];

export default function Page() {
    return (
        <div>
            {/* Hero */}
            <section className='relative overflow-hidden'>
                <div className='pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(56,189,248,0.15),transparent_60%)]' />
                <div className='relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 md:grid-cols-2'>
                    <div>
                        <p className='mb-4 text-sm font-medium uppercase tracking-widest text-sky-400'>
                            Hobbyprosjekt
                        </p>
                        <h1 className='text-4xl font-bold tracking-tight text-white sm:text-5xl'>
                            Dette er starten på min nye side om{" "}
                            <span className='bg-linear-to-r from-sky-400 to-emerald-400 bg-clip-text text-transparent'>
                                Earth Map
                            </span>
                        </h1>
                        <p className='mt-6 max-w-lg text-lg leading-8 text-slate-400'>
                            Placeholder: Her kommer en kort beskrivelse av hva
                            siden handler om og hvilke muligheter som finnes.
                        </p>
                        <div className='mt-8 flex flex-wrap gap-4'>
                            <a
                                href='#utforsk'
                                className='rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-sky-400'
                            >
                                Utforsk kartet
                            </a>
                            <Link
                                href='/about'
                                className='rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-slate-200 transition-colors hover:bg-white/5'
                            >
                                Kontakt meg
                            </Link>
                        </div>
                    </div>

                    {/* Globus-placeholder */}
                    <div className='flex justify-center'>
                        <div className='relative aspect-square w-72 sm:w-96'>
                            <div className='absolute inset-0 rounded-full bg-sky-500/20 blur-3xl' />
                            <div className='animate-spin-slow relative h-full w-full rounded-full bg-[radial-gradient(circle_at_30%_30%,#38bdf8,#0369a1_45%,#082f49_75%)] shadow-[inset_-30px_-30px_60px_rgba(0,0,0,0.6)]'>
                                <div className='absolute left-[20%] top-[25%] h-16 w-24 rounded-[40%] bg-emerald-500/70' />
                                <div className='absolute left-[55%] top-[45%] h-24 w-16 rounded-[45%] bg-emerald-600/70' />
                                <div className='absolute left-[30%] top-[65%] h-10 w-14 rounded-[50%] bg-emerald-400/60' />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Kart-placeholder */}
            <section id='utforsk' className='mx-auto max-w-6xl px-6 py-16'>
                <h2 className='text-2xl font-semibold text-white'>Kartet</h2>
                <p className='mt-2 text-slate-400'>
                    Her må jeg huske å legge til selve kartet.
                </p>
                <div className='mt-8 flex aspect-video items-center justify-center rounded-2xl border border-dashed border-white/15 bg-slate-900/50'>
                    <span className='text-slate-500'>🗺️ Kart kommer her</span>
                </div>
            </section>

            {/* Funksjoner */}
            <section className='mx-auto max-w-6xl px-6 py-16'>
                <h2 className='text-2xl font-semibold text-white'>
                    Hva kan du gjøre?
                </h2>
                <div className='mt-8 grid gap-6 md:grid-cols-3'>
                    {features.map((f) => (
                        <div
                            key={f.title}
                            className='rounded-2xl border border-white/10 bg-slate-900/60 p-6 transition-colors hover:border-sky-500/40'
                        >
                            <div className='text-3xl'>{f.icon}</div>
                            <h3 className='mt-4 font-semibold text-white'>
                                {f.title}
                            </h3>
                            <p className='mt-2 text-sm leading-6 text-slate-400'>
                                {f.text}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Tall */}
            <section className='mx-auto max-w-6xl px-6 py-16'>
                <div className='grid gap-6 rounded-2xl border border-white/10 bg-linear-to-br from-slate-900 to-slate-950 p-8 sm:grid-cols-3'>
                    {stats.map((s) => (
                        <div key={s.label} className='text-center'>
                            <div className='text-3xl font-bold text-sky-400'>
                                {s.value}
                            </div>
                            <div className='mt-1 text-sm text-slate-400'>
                                {s.label}
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
