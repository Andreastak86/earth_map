import type { Metadata } from "next";
import LaunchForm from "@/components/LaunchForm";

export const metadata: Metadata = {
    title: "Kontakt meg | Earth Map",
};

const contactInfo = [
    { icon: "✉️", label: "E-post", value: "din@epost.no" },
    { icon: "💼", label: "LinkedIn", value: "linkedin.com/in/ditt-navn" },
    { icon: "🐙", label: "GitHub", value: "github.com/ditt-brukernavn" },
];

export default function Page() {
    return (
        <div className='mx-auto max-w-6xl px-6 py-20'>
            <div className='max-w-2xl'>
                <p className='mb-4 font-mono text-sm uppercase tracking-[0.4em] text-pink-400'>
                    {"// Kontakt basen"}
                </p>
                <h1
                    data-text='TA KONTAKT'
                    className='glitch text-5xl font-black tracking-tighter text-white sm:text-7xl'
                >
                    TA KONTAKT
                </h1>
                <p className='mt-6 text-lg leading-8 text-slate-300'>
                    Placeholder: Litt om meg og hvorfor jeg lager Earth Map. Har
                    du spørsmål eller ideer? Fyr av en melding – trykk{" "}
                    <span className='neon-text text-pink-300'>Launch</span> og
                    se hva som skjer.
                </p>
            </div>

            <div className='mt-14 grid gap-8 md:grid-cols-5'>
                <div className='md:col-span-3'>
                    <LaunchForm />
                </div>

                <div className='space-y-4 md:col-span-2'>
                    {contactInfo.map((c, i) => (
                        <div
                            key={c.label}
                            style={{ animationDelay: `${i * 0.4}s` }}
                            className='float flex items-center gap-4 rounded-2xl border border-white/10 bg-slate-950/70 p-5 backdrop-blur transition-colors hover:border-sky-400/50'
                        >
                            <div className='flex h-12 w-12 items-center justify-center rounded-full bg-linear-to-br from-sky-500/30 to-fuchsia-500/30 text-xl'>
                                {c.icon}
                            </div>
                            <div>
                                <div className='font-mono text-xs uppercase tracking-widest text-slate-500'>
                                    {c.label}
                                </div>
                                <div className='font-medium text-white'>
                                    {c.value}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
