"use client";

import { useEffect, useRef } from "react";

type Star = { x: number; y: number; z: number; pz: number; tw: number };

const STAR_COUNT = 700;

function resetStar(s: Star, far = true) {
    s.x = Math.random() * 2 - 1;
    s.y = Math.random() * 2 - 1;
    s.z = far ? 1 : Math.random() * 0.9 + 0.1;
    s.pz = s.z;
    s.tw = Math.random() * Math.PI * 2;
}

/**
 * Fullskjerms stjernehimmel med parallakse på musa.
 * Når `warp` er true akselererer stjernene til hyperspace.
 */
export default function Starfield({ warp = false }: { warp?: boolean }) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const warpRef = useRef(warp);

    useEffect(() => {
        warpRef.current = warp;
    }, [warp]);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");
        if (!canvas || !ctx) return;

        let w = 0;
        let h = 0;
        let raf = 0;
        let speed = 0.0006;
        const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
        const stars: Star[] = Array.from({ length: STAR_COUNT }, () => {
            const s = {} as Star;
            resetStar(s, false);
            return s;
        });

        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            w = window.innerWidth;
            h = window.innerHeight;
            canvas.width = w * dpr;
            canvas.height = h * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };

        const onMove = (e: PointerEvent) => {
            mouse.tx = e.clientX / w - 0.5;
            mouse.ty = e.clientY / h - 0.5;
        };

        const frame = (t: number) => {
            const target = warpRef.current ? 0.035 : 0.0006;
            speed += (target - speed) * 0.04;
            mouse.x += (mouse.tx - mouse.x) * 0.05;
            mouse.y += (mouse.ty - mouse.y) * 0.05;

            ctx.clearRect(0, 0, w, h);
            const f = Math.max(w, h) * 0.5;
            const cx = w / 2;
            const cy = h / 2;
            ctx.lineCap = "round";

            for (const s of stars) {
                s.pz = s.z;
                s.z -= speed;
                if (s.z <= 0.02) {
                    resetStar(s);
                    continue;
                }
                const depth = 1 - s.z;
                const ox = -mouse.x * 60 * depth;
                const oy = -mouse.y * 60 * depth;
                const sx = cx + (s.x * f) / s.z + ox;
                const sy = cy + (s.y * f) / s.z + oy;
                const px = cx + (s.x * f) / s.pz + ox;
                const py = cy + (s.y * f) / s.pz + oy;

                if (sx < -50 || sx > w + 50 || sy < -50 || sy > h + 50) {
                    resetStar(s);
                    continue;
                }

                const twinkle = 0.7 + 0.3 * Math.sin(t * 0.003 + s.tw);
                const alpha = Math.min(1, depth * 1.2 + 0.15) * twinkle;
                const hue = 200 + (s.tw / (Math.PI * 2)) * 80;
                ctx.strokeStyle = `hsla(${hue}, 90%, 85%, ${alpha})`;
                ctx.lineWidth = depth * 2.2 + 0.3;
                ctx.beginPath();
                ctx.moveTo(px, py);
                ctx.lineTo(sx, sy);
                ctx.stroke();
            }
            raf = requestAnimationFrame(frame);
        };

        resize();
        window.addEventListener("resize", resize);
        window.addEventListener("pointermove", onMove);
        raf = requestAnimationFrame(frame);

        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener("resize", resize);
            window.removeEventListener("pointermove", onMove);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden
            className='pointer-events-none fixed inset-0 -z-10 h-full w-full'
        />
    );
}
