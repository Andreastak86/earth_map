"use client";

import { useEffect, useRef, useState } from "react";
import {
    geoContains,
    geoDistance,
    geoGraticule10,
    geoInterpolate,
    geoOrthographic,
    geoPath,
} from "d3-geo";
import { feature } from "topojson-client";
import type { Feature, FeatureCollection, Geometry } from "geojson";
import type { GeometryCollection, Topology } from "topojson-specification";
import world from "world-atlas/countries-110m.json";

type Country = Feature<Geometry, { name: string }>;

const topo = world as unknown as Topology<{
    countries: GeometryCollection<{ name: string }>;
}>;
const countries = (
    feature(topo, topo.objects.countries) as FeatureCollection<
        Geometry,
        { name: string }
    >
).features as Country[];

const cities: Record<string, [number, number]> = {
    Oslo: [10.75, 59.91],
    "New York": [-74.0, 40.7],
    Tokyo: [139.7, 35.7],
    Sydney: [151.2, -33.9],
    "Cape Town": [18.4, -33.9],
    Rio: [-43.2, -22.9],
    Mumbai: [72.9, 19.1],
    Reykjavik: [-21.9, 64.1],
    "Los Angeles": [-118.2, 34.0],
    Cairo: [31.2, 30.0],
    Singapore: [103.8, 1.35],
};

const routes: [string, string][] = [
    ["Oslo", "New York"],
    ["Oslo", "Tokyo"],
    ["Oslo", "Cape Town"],
    ["Oslo", "Reykjavik"],
    ["New York", "Rio"],
    ["New York", "Los Angeles"],
    ["Tokyo", "Sydney"],
    ["Mumbai", "Cairo"],
    ["Cairo", "Oslo"],
    ["Singapore", "Sydney"],
    ["Los Angeles", "Tokyo"],
    ["Singapore", "Mumbai"],
];

const arcs = routes.map(([a, b], i) => {
    const from = cities[a];
    const to = cities[b];
    return {
        interp: geoInterpolate(from, to),
        dist: geoDistance(from, to),
        offset: i * 0.37,
    };
});

/** Interaktiv 3D-globus tegnet på canvas med d3-geo. */
export default function Globe() {
    const wrapRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const coordRef = useRef<HTMLSpanElement>(null);
    const [hovered, setHovered] = useState<string | null>(null);

    useEffect(() => {
        const wrap = wrapRef.current;
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");
        if (!wrap || !canvas || !ctx) return;

        const projection = geoOrthographic().clipAngle(90).precision(0.5);
        const path = geoPath(projection, ctx);
        const graticule = geoGraticule10();

        let size = 0;
        let raf = 0;
        let hoverIdx = -1;
        const rot: [number, number] = [-10, -25];
        const vel = { x: 0.12, y: 0 };
        let drag: { x: number; y: number; r0: number; r1: number } | null =
            null;
        let lastMove = { x: 0, y: 0, t: 0 };

        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            size = wrap.clientWidth;
            canvas.width = size * dpr;
            canvas.height = size * dpr;
            canvas.style.width = `${size}px`;
            canvas.style.height = `${size}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            projection.scale(size * 0.4).translate([size / 2, size / 2]);
        };

        const localPoint = (e: PointerEvent): [number, number] => {
            const r = canvas.getBoundingClientRect();
            return [e.clientX - r.left, e.clientY - r.top];
        };

        const onDown = (e: PointerEvent) => {
            canvas.setPointerCapture(e.pointerId);
            drag = { x: e.clientX, y: e.clientY, r0: rot[0], r1: rot[1] };
            lastMove = { x: e.clientX, y: e.clientY, t: performance.now() };
            vel.x = 0;
            vel.y = 0;
        };

        const onMove = (e: PointerEvent) => {
            const sens = 75 / projection.scale();
            if (drag) {
                rot[0] = drag.r0 + (e.clientX - drag.x) * sens;
                rot[1] = Math.max(
                    -70,
                    Math.min(70, drag.r1 - (e.clientY - drag.y) * sens),
                );
                const now = performance.now();
                const dt = Math.max(1, now - lastMove.t);
                vel.x = (((e.clientX - lastMove.x) * sens) / dt) * 16;
                vel.y = (((lastMove.y - e.clientY) * sens) / dt) * 16;
                lastMove = { x: e.clientX, y: e.clientY, t: now };
            }

            const p = localPoint(e);
            const [cx, cy] = projection.translate();
            const inside =
                Math.hypot(p[0] - cx, p[1] - cy) < projection.scale();
            const ll = inside ? projection.invert?.(p) : null;
            if (coordRef.current) {
                coordRef.current.textContent = ll
                    ? `${ll[1].toFixed(2)}° ${ll[1] >= 0 ? "N" : "S"}  ${Math.abs(ll[0]).toFixed(2)}° ${ll[0] >= 0 ? "Ø" : "V"}`
                    : "— utenfor kloden —";
            }
            const idx = ll ? countries.findIndex((c) => geoContains(c, ll)) : -1;
            if (idx !== hoverIdx) {
                hoverIdx = idx;
                setHovered(idx >= 0 ? countries[idx].properties.name : null);
            }
        };

        const onUp = () => {
            drag = null;
        };

        const onLeave = () => {
            if (hoverIdx !== -1) {
                hoverIdx = -1;
                setHovered(null);
            }
        };

        const frame = (t: number) => {
            if (!drag) {
                rot[0] += vel.x;
                rot[1] = Math.max(-70, Math.min(70, rot[1] + vel.y));
                // Slipp inertien sakte tilbake mot rolig autorotasjon
                vel.x += (0.12 - vel.x) * 0.02;
                vel.y *= 0.95;
            }
            projection.rotate([rot[0], rot[1]]);
            const center: [number, number] = [-rot[0], -rot[1]];
            const [cx, cy] = projection.translate();
            const r = projection.scale();

            ctx.clearRect(0, 0, size, size);

            // Atmosfære
            const atmo = ctx.createRadialGradient(cx, cy, r * 0.9, cx, cy, r * 1.3);
            atmo.addColorStop(0, "rgba(56,189,248,0.45)");
            atmo.addColorStop(0.4, "rgba(168,85,247,0.15)");
            atmo.addColorStop(1, "rgba(56,189,248,0)");
            ctx.fillStyle = atmo;
            ctx.beginPath();
            ctx.arc(cx, cy, r * 1.3, 0, Math.PI * 2);
            ctx.fill();

            // Hav
            const ocean = ctx.createRadialGradient(
                cx - r * 0.35,
                cy - r * 0.35,
                r * 0.1,
                cx,
                cy,
                r,
            );
            ocean.addColorStop(0, "#0e7490");
            ocean.addColorStop(0.6, "#082f49");
            ocean.addColorStop(1, "#020617");
            ctx.fillStyle = ocean;
            ctx.beginPath();
            path({ type: "Sphere" });
            ctx.fill();

            // Rutenett
            ctx.strokeStyle = "rgba(56,189,248,0.12)";
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            path(graticule);
            ctx.stroke();

            // Land
            ctx.fillStyle = "rgba(52,211,153,0.28)";
            ctx.strokeStyle = "rgba(110,231,183,0.75)";
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            for (const c of countries) path(c);
            ctx.fill();
            ctx.stroke();

            // Valgt land
            if (hoverIdx >= 0) {
                ctx.save();
                ctx.shadowColor = "#f472b6";
                ctx.shadowBlur = 20;
                ctx.fillStyle = "rgba(244,114,182,0.75)";
                ctx.strokeStyle = "#fdf2f8";
                ctx.lineWidth = 1.2;
                ctx.beginPath();
                path(countries[hoverIdx]);
                ctx.fill();
                ctx.stroke();
                ctx.restore();
            }

            // Flyruter med høyde
            ctx.save();
            ctx.lineCap = "round";
            ctx.shadowColor = "#fbbf24";
            ctx.shadowBlur = 12;
            for (const a of arcs) {
                const p = ((t / 2600 + a.offset) % 1.8) / 1.2;
                const head = Math.min(1, p);
                const tail = Math.max(0, p - 0.45);
                if (tail >= head) continue;
                const steps = 40;
                let drawing = false;
                ctx.beginPath();
                for (let i = 0; i <= steps; i++) {
                    const u = tail + ((head - tail) * i) / steps;
                    const ll = a.interp(u);
                    if (geoDistance(ll, center) > Math.PI / 2 - 0.05) {
                        drawing = false;
                        continue;
                    }
                    const xy = projection(ll);
                    if (!xy) continue;
                    const lift = 1 + a.dist * 0.18 * Math.sin(Math.PI * u);
                    const x = cx + (xy[0] - cx) * lift;
                    const y = cy + (xy[1] - cy) * lift;
                    if (drawing) ctx.lineTo(x, y);
                    else ctx.moveTo(x, y);
                    drawing = true;
                }
                const fade = p > 1 ? Math.max(0, 1 - (p - 1) / 0.45) : 1;
                ctx.strokeStyle = `rgba(251,191,36,${0.9 * fade})`;
                ctx.lineWidth = 1.8;
                ctx.stroke();
            }
            ctx.restore();

            // Byer
            for (const [name, ll] of Object.entries(cities)) {
                if (geoDistance(ll, center) > Math.PI / 2) continue;
                const xy = projection(ll);
                if (!xy) continue;
                const pulse = (t / 1500 + name.length * 0.13) % 1;
                ctx.strokeStyle = `rgba(253,224,71,${1 - pulse})`;
                ctx.lineWidth = 1.2;
                ctx.beginPath();
                ctx.arc(xy[0], xy[1], 2 + pulse * 12, 0, Math.PI * 2);
                ctx.stroke();
                ctx.fillStyle = "#fef08a";
                ctx.beginPath();
                ctx.arc(xy[0], xy[1], 2.2, 0, Math.PI * 2);
                ctx.fill();
                ctx.font = "10px var(--font-geist-mono), monospace";
                ctx.fillStyle = "rgba(254,240,138,0.85)";
                ctx.fillText(name.toUpperCase(), xy[0] + 6, xy[1] - 6);
            }

            // Skygge for 3D-følelse
            const shade = ctx.createRadialGradient(
                cx - r * 0.4,
                cy - r * 0.4,
                r * 0.2,
                cx,
                cy,
                r * 1.05,
            );
            shade.addColorStop(0, "rgba(255,255,255,0.08)");
            shade.addColorStop(0.7, "rgba(2,6,23,0)");
            shade.addColorStop(1, "rgba(2,6,23,0.65)");
            ctx.fillStyle = shade;
            ctx.beginPath();
            path({ type: "Sphere" });
            ctx.fill();

            // Kant
            ctx.strokeStyle = "rgba(125,211,252,0.6)";
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            path({ type: "Sphere" });
            ctx.stroke();

            raf = requestAnimationFrame(frame);
        };

        resize();
        const ro = new ResizeObserver(resize);
        ro.observe(wrap);
        canvas.addEventListener("pointerdown", onDown);
        canvas.addEventListener("pointermove", onMove);
        canvas.addEventListener("pointerup", onUp);
        canvas.addEventListener("pointercancel", onUp);
        canvas.addEventListener("pointerleave", onLeave);
        raf = requestAnimationFrame(frame);

        return () => {
            cancelAnimationFrame(raf);
            ro.disconnect();
            canvas.removeEventListener("pointerdown", onDown);
            canvas.removeEventListener("pointermove", onMove);
            canvas.removeEventListener("pointerup", onUp);
            canvas.removeEventListener("pointercancel", onUp);
            canvas.removeEventListener("pointerleave", onLeave);
        };
    }, []);

    return (
        <div ref={wrapRef} className='relative aspect-square w-full'>
            <canvas
                ref={canvasRef}
                className='absolute inset-0 cursor-grab touch-none active:cursor-grabbing'
            />

            {/* HUD */}
            <div className='pointer-events-none absolute left-0 top-0 rounded-lg border border-sky-400/30 bg-slate-950/60 px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-sky-300 backdrop-blur'>
                <div className='flex items-center gap-2'>
                    <span className='h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400' />
                    Orbital scan aktiv
                </div>
                <div className='mt-1 text-slate-400'>
                    <span ref={coordRef}>— hold over kloden —</span>
                </div>
            </div>

            <div
                className={`pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full border border-pink-400/50 bg-pink-500/10 px-5 py-2 font-mono text-sm uppercase tracking-[0.3em] text-pink-200 shadow-[0_0_30px_rgba(244,114,182,0.4)] backdrop-blur transition-all duration-300 ${
                    hovered ? "opacity-100" : "translate-y-2 opacity-0"
                }`}
            >
                ◎ {hovered ?? "…"}
            </div>
        </div>
    );
}
