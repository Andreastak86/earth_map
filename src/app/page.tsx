import Link from "next/link";
import Globe from "@/components/Globe";
import Starfield from "@/components/Starfield";

const features = [
    {
        icon: "🛰️",
        title: "Orbital scan",
        text: "Placeholder: Dra i kloden, hold over et land og se koordinatene i sanntid.",
        glow: "from-sky-500 to-cyan-300",
    },
    {
        icon: "✈️",
        title: "Flyruter",
        text: "Placeholder: Animerte ruter mellom byer – kan kobles til ekte flydata.",
        glow: "from-amber-500 to-yellow-300",
    },
    {
        icon: "🌋",
        title: "Live-hendelser",
        text: "Placeholder: Jordskjelv, vulkaner og stormer rett fra åpne API-er.",
        glow: "from-pink-500 to-fuchsia-400",
    },
];

const ticker = [
    "OSLO 3°C ☁",
    "TOKYO 12°C ☀",
    "NEW YORK 7°C 🌧",
    "SYDNEY 26°C ☀",
    "CAPE TOWN 22°C 🌬",
    "REYKJAVIK −2°C ❄",
    "RIO 31°C ⛈",
    "MUMBAI 29°C 🌫",
];

const stats = [
    { value: "195", label: "Land" },
    { value: "7", label: "Kontinenter" },
    { value: "510 M km²", label: "Overflate" },
    { value: "1 670 km/t", label: "Rotasjon ved ekvator" },
];

export default function Page() {
    return (
        <div className='relative'>
            <Starfield />

            {/* Hero */}
            <section className='relative mx-auto grid min-h-[calc(100vh-65px)] max-w-7xl items-center gap-8 px-6 py-12 lg:grid-cols-[1fr_1.2fr]'>
                <div className='relative z-10'>
                    <p className='mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.25em] text-emerald-300'>
                        <span className='h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400' />
                        Signal mottatt
                    </p>
                    <h1
                        data-text='EARTH MAP'
                        className='glitch text-6xl font-black tracking-tighter text-white sm:text-8xl'
                    >
                        EARTH MAP
                    </h1>
                    <p className='mt-6 max-w-md text-lg leading-8 text-slate-300'>
                        Placeholder: En reise rundt kloden – rett i nettleseren.
                        Ta tak i jorda og{" "}
                        <span className='neon-text text-pink-300'>snurr den</span>
                        .
                    </p>
                    <div className='mt-10 flex flex-wrap gap-4'>
                        <a
                            href='#utforsk'
                            className='group relative overflow-hidden rounded-full bg-linear-to-r from-sky-500 via-fuchsia-500 to-amber-400 px-7 py-3 text-sm font-bold uppercase tracking-wider text-white shadow-[0_0_40px_rgba(217,70,239,0.45)] transition-transform hover:scale-105'
                        >
                            <span className='relative z-10'>Start oppdraget</span>
                            <span className='absolute inset-0 -translate-x-full bg-white/30 transition-transform duration-500 group-hover:translate-x-full' />
                        </a>
                        <Link
                            href='/about'
                            className='rounded-full border border-white/20 px-7 py-3 text-sm font-bold uppercase tracking-wider text-slate-200 backdrop-blur transition-colors hover:border-pink-400 hover:text-pink-200'
                        >
                            Kontakt basen
                        </Link>
                    </div>
                </div>

                <div className='relative mx-auto w-full max-w-[680px]'>
                    <Globe />
                </div>
            </section>

            {/* Ticker */}
            <div className='relative overflow-hidden border-y border-white/10 bg-slate-950/70 py-3 backdrop-blur'>
                <div className='marquee flex w-max gap-12 whitespace-nowrap font-mono text-sm tracking-widest text-sky-300'>
                    {[...ticker, ...ticker].map((item, i) => (
                        <span key={i} className='flex items-center gap-12'>
                            {item}
                            <span className='text-pink-400'>✦</span>
                        </span>
                    ))}
                </div>
            </div>

            {/* Funksjoner */}
            <section id='utforsk' className='mx-auto max-w-7xl px-6 py-24'>
                <h2 className='text-center font-mono text-sm uppercase tracking-[0.4em] text-sky-400'>
                    Systemer
                </h2>
                <p className='mt-3 text-center text-4xl font-bold text-white'>
                    Hva kan du gjøre?
                </p>
                <div className='mt-14 grid gap-6 md:grid-cols-3'>
                    {features.map((f) => (
                        <div
                            key={f.title}
                            className='group relative rounded-3xl p-px transition-transform duration-300 hover:-translate-y-2 hover:rotate-1'
                        >
                            <div
                                className={`absolute inset-0 rounded-3xl bg-linear-to-br ${f.glow} opacity-30 blur-xl transition-opacity group-hover:opacity-80`}
                            />
                            <div
                                className={`absolute inset-0 rounded-3xl bg-linear-to-br ${f.glow} opacity-40 group-hover:opacity-100`}
                            />
                            <div className='relative h-full rounded-3xl bg-slate-950/95 p-8'>
                                <div className='text-5xl transition-transform duration-500 group-hover:scale-125 group-hover:-rotate-12'>
                                    {f.icon}
                                </div>
                                <h3 className='mt-6 text-xl font-bold text-white'>
                                    {f.title}
                                </h3>
                                <p className='mt-3 text-sm leading-6 text-slate-400'>
                                    {f.text}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Tall */}
            <section className='mx-auto max-w-7xl px-6 pb-24'>
                <div className='grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4'>
                    {stats.map((s) => (
                        <div
                            key={s.label}
                            className='bg-slate-950/90 p-8 text-center backdrop-blur'
                        >
                            <div className='bg-linear-to-r from-sky-300 via-fuchsia-300 to-amber-200 bg-clip-text text-4xl font-black text-transparent'>
                                {s.value}
                            </div>
                            <div className='mt-2 font-mono text-xs uppercase tracking-widest text-slate-500'>
                                {s.label}
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
