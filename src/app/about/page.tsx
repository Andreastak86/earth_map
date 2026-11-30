import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Kontakt meg | Earth Map",
};

const contactInfo = [
    { icon: "✉️", label: "E-post", value: "din@epost.no" },
    { icon: "💼", label: "LinkedIn", value: "linkedin.com/in/ditt-navn" },
    { icon: "🐙", label: "GitHub", value: "github.com/ditt-brukernavn" },
];

const inputClass =
    "w-full rounded-lg border border-white/10 bg-slate-950 px-4 py-2.5 text-white placeholder:text-slate-600 outline-none transition-colors focus:border-sky-500";

export default function Page() {
    return (
        <div className='mx-auto max-w-6xl px-6 py-20'>
            <div className='max-w-2xl'>
                <p className='mb-4 text-sm font-medium uppercase tracking-widest text-sky-400'>
                    Kontakt
                </p>
                <h1 className='text-4xl font-bold tracking-tight text-white'>
                    Ta kontakt med meg
                </h1>
                <p className='mt-4 text-lg leading-8 text-slate-400'>
                    Placeholder: Litt om meg og hvorfor jeg lager Earth Map. Har
                    du spørsmål eller ideer? Send meg en melding!
                </p>
            </div>

            <div className='mt-12 grid gap-8 md:grid-cols-5'>
                {/* Skjema (placeholder – sender ingenting ennå) */}
                <form className='space-y-5 rounded-2xl border border-white/10 bg-slate-900/60 p-8 md:col-span-3'>
                    <div className='grid gap-5 sm:grid-cols-2'>
                        <label className='block'>
                            <span className='mb-1.5 block text-sm text-slate-300'>
                                Navn
                            </span>
                            <input
                                type='text'
                                placeholder='Ola Nordmann'
                                className={inputClass}
                            />
                        </label>
                        <label className='block'>
                            <span className='mb-1.5 block text-sm text-slate-300'>
                                E-post
                            </span>
                            <input
                                type='email'
                                placeholder='ola@eksempel.no'
                                className={inputClass}
                            />
                        </label>
                    </div>
                    <label className='block'>
                        <span className='mb-1.5 block text-sm text-slate-300'>
                            Melding
                        </span>
                        <textarea
                            rows={5}
                            placeholder='Skriv meldingen din her...'
                            className={inputClass}
                        />
                    </label>
                    <button
                        type='button'
                        className='rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-sky-400'
                    >
                        Send melding
                    </button>
                    <p className='text-xs text-slate-500'>
                        Skjemaet er en placeholder og sender ingenting ennå.
                    </p>
                </form>

                {/* Kontaktinfo */}
                <div className='space-y-4 md:col-span-2'>
                    {contactInfo.map((c) => (
                        <div
                            key={c.label}
                            className='flex items-center gap-4 rounded-2xl border border-white/10 bg-slate-900/60 p-5'
                        >
                            <div className='flex h-11 w-11 items-center justify-center rounded-full bg-sky-500/10 text-xl'>
                                {c.icon}
                            </div>
                            <div>
                                <div className='text-sm text-slate-400'>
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
