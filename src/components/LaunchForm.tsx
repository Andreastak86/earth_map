"use client";

import { useState } from "react";
import Starfield from "./Starfield";

type Phase = "idle" | "launching" | "done";

const inputClass =
    "w-full rounded-xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white placeholder:text-slate-600 outline-none transition-all focus:border-pink-400 focus:shadow-[0_0_20px_rgba(244,114,182,0.35)]";

/** Kontaktskjema som "skytes ut i verdensrommet" (placeholder – sender ingenting). */
export default function LaunchForm() {
    const [phase, setPhase] = useState<Phase>("idle");

    const launch = () => {
        setPhase("launching");
        setTimeout(() => setPhase("done"), 2600);
    };

    return (
        <>
            <Starfield warp={phase === "launching"} />

            {phase === "done" ? (
                <div className='flex min-h-[420px] flex-col items-center justify-center rounded-3xl border border-emerald-400/30 bg-slate-950/70 p-8 text-center backdrop-blur'>
                    <div className='text-6xl'>🛸</div>
                    <h2 className='mt-6 text-2xl font-bold text-white'>
                        Meldingen er i bane!
                    </h2>
                    <p className='mt-2 max-w-sm text-slate-400'>
                        Placeholder: Ingenting ble faktisk sendt – skjemaet er
                        ikke koblet til noe ennå.
                    </p>
                    <button
                        type='button'
                        onClick={() => setPhase("idle")}
                        className='mt-8 rounded-full border border-white/20 px-6 py-2.5 text-sm font-bold uppercase tracking-wider text-slate-200 transition-colors hover:border-emerald-400 hover:text-emerald-200'
                    >
                        Send en til
                    </button>
                </div>
            ) : (
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        launch();
                    }}
                    className={`space-y-5 rounded-3xl border border-white/10 bg-slate-950/70 p-8 backdrop-blur transition-all duration-[2000ms] ease-in ${
                        phase === "launching"
                            ? "pointer-events-none -translate-y-[120vh] scale-50 rotate-12 opacity-0"
                            : ""
                    }`}
                >
                    <div className='grid gap-5 sm:grid-cols-2'>
                        <label className='block'>
                            <span className='mb-1.5 block font-mono text-xs uppercase tracking-widest text-slate-400'>
                                Kallesignal
                            </span>
                            <input
                                type='text'
                                placeholder='Ola Nordmann'
                                className={inputClass}
                            />
                        </label>
                        <label className='block'>
                            <span className='mb-1.5 block font-mono text-xs uppercase tracking-widest text-slate-400'>
                                Frekvens (e-post)
                            </span>
                            <input
                                type='email'
                                placeholder='ola@eksempel.no'
                                className={inputClass}
                            />
                        </label>
                    </div>
                    <label className='block'>
                        <span className='mb-1.5 block font-mono text-xs uppercase tracking-widest text-slate-400'>
                            Transmisjon
                        </span>
                        <textarea
                            rows={5}
                            placeholder='Skriv meldingen din her...'
                            className={inputClass}
                        />
                    </label>
                    <button
                        type='submit'
                        className='group flex items-center gap-3 rounded-full bg-linear-to-r from-pink-500 via-fuchsia-500 to-sky-500 px-7 py-3 text-sm font-bold uppercase tracking-wider text-white shadow-[0_0_40px_rgba(217,70,239,0.45)] transition-transform hover:scale-105'
                    >
                        Launch
                        <span className='inline-block transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1'>
                            🚀
                        </span>
                    </button>
                </form>
            )}
        </>
    );
}
