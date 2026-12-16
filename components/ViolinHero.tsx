"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import styles from "./ViolinHero.module.css";

type V3 = THREE.Vector3;

export default function ViolinHero() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        container.appendChild(renderer.domElement);

        const violin = new THREE.Group();
        violin.rotation.z = -0.12;
        violin.rotation.y = 0.18;
        scene.add(violin);

        /* ------------------------------------------------------------------
         * Punkt-Sammler: alles landet in EINEM Points-Objekt, rein weiss.
         * Einheiten: 1 = 10 cm. Koerperlaenge 35,5 cm -> y von -1.78 bis 1.78
         * z zeigt zum Betrachter (Decke), -z ist der Boden.
         * ---------------------------------------------------------------- */
        const SPACING = 0.055;
        const pts: number[] = [];
        const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

        // Verteilt Punkte gleichmaessig (Bogenlaenge) entlang eines Polygonzugs
        const addPath = (points: V3[], closed = false) => {
            const path = closed ? [...points, points[0]] : points;
            const cum = [0];
            for (let i = 0; i < path.length - 1; i++) {
                cum.push(cum[i] + path[i].distanceTo(path[i + 1]));
            }
            const total = cum[cum.length - 1];
            if (total === 0) return;
            const n = Math.max(1, Math.round(total / SPACING));
            const count = closed ? n : n + 1;
            let seg = 0;
            for (let k = 0; k < count; k++) {
                const d = (k * total) / n;
                while (seg < path.length - 2 && cum[seg + 1] < d) seg++;
                const len = cum[seg + 1] - cum[seg];
                const t = len > 0 ? THREE.MathUtils.clamp((d - cum[seg]) / len, 0, 1) : 0;
                const p = path[seg].clone().lerp(path[seg + 1], t);
                pts.push(p.x, p.y, p.z);
            }
        };

        const addSpline = (points: V3[], closed = false, samples = 120) => {
            const curve = new THREE.CatmullRomCurve3(points, closed, "centripetal");
            addPath(curve.getSpacedPoints(samples), closed);
        };

        const circle = (fn: (a: number) => V3, n = 24) =>
            Array.from({ length: n }, (_, i) => fn((i / n) * Math.PI * 2));

        /* ------------------------------------------------------------------
         * Korpus-Umriss (rechte Haelfte, von oben nach unten)
         * Oberbug, C-Bouts (Taille), Unterbug.
         * ---------------------------------------------------------------- */
        const R: [number, number][] = [
            [0.0, 1.78],
            [0.38, 1.75],
            [0.68, 1.6],
            [0.83, 1.34],
            [0.84, 1.05],
            [0.73, 0.72],
            [0.58, 0.42],
            [0.53, 0.2],
            [0.6, -0.02],
            [0.8, -0.3],
            [0.98, -0.7],
            [1.04, -1.1],
            [0.95, -1.48],
            [0.68, -1.72],
            [0.36, -1.77],
            [0.0, -1.78],
        ];

        const halfWidth = (y: number) => {
            if (y >= R[0][1] || y <= R[R.length - 1][1]) return 0;
            for (let i = 0; i < R.length - 1; i++) {
                const [x1, y1] = R[i];
                const [x2, y2] = R[i + 1];
                if (y <= y1 && y >= y2) {
                    return x1 + (x2 - x1) * ((y1 - y) / (y1 - y2));
                }
            }
            return 0;
        };

        // Wölbung der Decke/Boden: 0.2 am Rand, bis 0.38 in der Mitte
        const archZ = (x: number, y: number) => {
            const w = halfWidth(y);
            if (w < 0.05) return 0.2;
            const f = Math.max(0, 1 - (x / w) ** 2);
            const l = Math.sqrt(Math.max(0, 1 - (y / 1.78) ** 2));
            return 0.2 + 0.18 * f * l;
        };

        const outlinePts = [
            ...R.map(([x, y]) => v(x, y, 0)),
            ...R.slice(1, -1)
                .reverse()
                .map(([x, y]) => v(-x, y, 0)),
        ];
        const outline = new THREE.CatmullRomCurve3(outlinePts, true, "centripetal")
            .getSpacedPoints(420)
            .slice(0, -1);

        // Decke (+z) und Boden (-z): Randlinie, Einlage (Purfling) + Höhenlinien der Wölbung
        for (const side of [1, -1]) {
            const scales = side === 1 ? [1, 0.93, 0.72, 0.48, 0.24] : [1, 0.93, 0.66, 0.33];
            for (const s of scales) {
                addPath(
                    outline.map((p) => {
                        const x = p.x * s;
                        const y = p.y * s;
                        return v(x, y, side * archZ(x, y));
                    }),
                    true,
                );
            }
        }

        // Zargen
        for (let i = 0; i < outline.length; i += 18) {
            const p = outline[i];
            addPath([v(p.x, p.y, -0.2), v(p.x, p.y, 0.2)]);
        }

        /* ------------------------------------------------------------------
         * F-Löcher (")(" um den Steg)
         * ---------------------------------------------------------------- */
        for (const s of [1, -1]) {
            const center: [number, number][] = [
                [0.41, 0.1],
                [0.33, -0.04],
                [0.27, -0.2],
                [0.25, -0.3],
                [0.28, -0.42],
                [0.35, -0.54],
                [0.43, -0.65],
            ];
            const curve = new THREE.CatmullRomCurve3(
                center.map(([x, y]) => v(x * s, y, 0)),
                false,
                "centripetal",
            );
            const N = 60;
            const left: V3[] = [];
            const right: V3[] = [];
            for (let i = 0; i <= N; i++) {
                const t = i / N;
                const p = curve.getPointAt(t);
                const tan = curve.getTangentAt(t);
                const nx = -tan.y;
                const ny = tan.x;
                const h = 0.014;
                left.push(v(p.x + nx * h, p.y + ny * h, archZ(p.x + nx * h, p.y + ny * h) + 0.004));
                right.push(v(p.x - nx * h, p.y - ny * h, archZ(p.x - nx * h, p.y - ny * h) + 0.004));
            }
            addPath([...left, ...right.reverse()], true);

            for (const [cx, cy] of [
                [0.41 * s, 0.12],
                [0.44 * s, -0.67],
            ]) {
                addPath(
                    circle((a) => {
                        const x = cx + Math.cos(a) * 0.04;
                        const y = cy + Math.sin(a) * 0.04;
                        return v(x, y, archZ(x, y) + 0.004);
                    }, 14),
                    true,
                );
            }
        }

        /* ------------------------------------------------------------------
         * Steg
         * ---------------------------------------------------------------- */
        const BRIDGE_Y = -0.28;
        const bridgeBaseZ = archZ(0, BRIDGE_Y);
        const bridge = (x: number, dz: number) => v(x, BRIDGE_Y, bridgeBaseZ + dz);
        addPath(
            [
                bridge(-0.205, 0),
                bridge(0.205, 0),
                bridge(0.18, 0.1),
                bridge(0.165, 0.2),
                bridge(0.13, 0.28),
                bridge(0.06, 0.325),
                bridge(0, 0.33),
                bridge(-0.06, 0.325),
                bridge(-0.13, 0.28),
                bridge(-0.165, 0.2),
                bridge(-0.18, 0.1),
            ],
            true,
        );
        addPath([
            bridge(-0.14, 0),
            bridge(-0.12, 0.05),
            bridge(-0.05, 0.09),
            bridge(0, 0.1),
            bridge(0.05, 0.09),
            bridge(0.12, 0.05),
            bridge(0.14, 0),
        ]);
        addPath(circle((a) => bridge(Math.cos(a) * 0.035, 0.17 + Math.sin(a) * 0.035), 14), true);

        /* ------------------------------------------------------------------
         * Saitenhalter + Kinnhalter
         * ---------------------------------------------------------------- */
        addSpline(
            [
                [-0.17, -0.62],
                [0.17, -0.62],
                [0.14, -0.95],
                [0.09, -1.35],
                [0.06, -1.56],
                [0, -1.62],
                [-0.06, -1.56],
                [-0.09, -1.35],
                [-0.14, -0.95],
            ].map(([x, y]) => v(x, y, archZ(x, y) + 0.045)),
            true,
            140,
        );

        for (const s of [1, 0.6]) {
            addPath(
                circle((a) => {
                    const x = -0.62 + Math.cos(a) * 0.4 * s;
                    const y = -1.2 + Math.sin(a) * 0.38 * s;
                    return v(x, y, archZ(x, y) + 0.1);
                }, 48),
                true,
            );
        }

        /* ------------------------------------------------------------------
         * Hals, Griffbrett, Wirbelkasten
         * ---------------------------------------------------------------- */
        type Section = { y: number; hw: number; zt: number; zb: number };
        const rect = (s: Section) => [
            v(-s.hw, s.y, s.zt),
            v(s.hw, s.y, s.zt),
            v(s.hw, s.y, s.zb),
            v(-s.hw, s.y, s.zb),
        ];
        const addFrustum = (a: Section, b: Section) => {
            const ra = rect(a);
            const rb = rect(b);
            addPath(ra, true);
            addPath(rb, true);
            for (let i = 0; i < 4; i++) addPath([ra[i], rb[i]]);
        };

        const NUT_Y = 2.97;
        const PEGBOX_TOP = 3.4;

        // Griffbrett
        addFrustum(
            { y: NUT_Y, hw: 0.12, zt: 0.27, zb: 0.22 },
            { y: 0.55, hw: 0.21, zt: 0.52, zb: 0.46 },
        );
        // Hals
        addFrustum(
            { y: NUT_Y, hw: 0.11, zt: 0.22, zb: 0.02 },
            { y: 1.78, hw: 0.12, zt: 0.338, zb: 0.14 },
        );
        // Wirbelkasten
        addFrustum(
            { y: NUT_Y, hw: 0.14, zt: 0.2, zb: -0.16 },
            { y: PEGBOX_TOP, hw: 0.13, zt: 0.2, zb: -0.16 },
        );

        // Wirbel (abwechselnd links/rechts)
        [3.06, 3.16, 3.26, 3.36].forEach((y, i) => {
            const s = i % 2 === 0 ? 1 : -1;
            addPath([v(s * 0.14, y, 0.02), v(s * 0.28, y, 0.02)]);
            addPath(
                circle((a) => v(s * 0.3, y + Math.cos(a) * 0.065, 0.02 + Math.sin(a) * 0.065), 16),
                true,
            );
            addPath(
                circle((a) => v(s * 0.33, y + Math.cos(a) * 0.045, 0.02 + Math.sin(a) * 0.045), 12),
                true,
            );
        });

        // Schnecke: Spirale liegt in der Y-Z-Ebene (Seitenansicht!)
        const SCROLL_C = { y: PEGBOX_TOP, z: 0.02 };
        const THETA = Math.PI * 2.6;
        const spiral = (x: number, th: number) => {
            const r = 0.03 + 0.15 * (1 - th / THETA);
            return v(x, SCROLL_C.y + Math.sin(th) * r, SCROLL_C.z - Math.cos(th) * r);
        };
        for (const x of [-0.12, 0.12]) {
            addSpline(
                Array.from({ length: 80 }, (_, i) => spiral(x, (i / 79) * THETA)),
                false,
                200,
            );
        }
        for (let th = 0; th < THETA; th += Math.PI / 3) {
            addPath([spiral(-0.12, th), spiral(0.12, th)]);
        }

        /* ------------------------------------------------------------------
         * Saiten (G, D, A, E): Saitenhalter -> Steg -> Sattel
         * ---------------------------------------------------------------- */
        const stringsBridgeX = [-0.12, -0.04, 0.04, 0.12];
        const stringsNutX = [-0.075, -0.025, 0.025, 0.075];
        stringsBridgeX.forEach((x, i) => {
            addPath([
                v(x * 0.55, -1.52, archZ(0, -1.52) + 0.06),
                v(x, BRIDGE_Y, bridgeBaseZ + 0.33 - 3.4 * x * x),
                v(stringsNutX[i], NUT_Y, 0.29),
            ]);
        });

        /* ------------------------------------------------------------------
         * Alles in eine Geometrie, runde weisse Punkte
         * ---------------------------------------------------------------- */
        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
        geometry.translate(0, -0.9, 0); // Geige um ihren Mittelpunkt drehen

        const dotCanvas = document.createElement("canvas");
        dotCanvas.width = dotCanvas.height = 64;
        const ctx = dotCanvas.getContext("2d");
        if (ctx) {
            ctx.beginPath();
            ctx.arc(32, 32, 30, 0, Math.PI * 2);
            ctx.fillStyle = "#ffffff";
            ctx.fill();
        }
        const dotTexture = new THREE.CanvasTexture(dotCanvas);
        dotTexture.colorSpace = THREE.SRGBColorSpace;

        const material = new THREE.PointsMaterial({
            color: 0xffffff,
            size: 0.12, // Punktgröße: kleiner = feiner
            sizeAttenuation: true,
            map: dotTexture,
            alphaTest: 0.5,
            transparent: true,
            depthWrite: false,
        });
        violin.add(new THREE.Points(geometry, material));

        /* ------------------------------------------------------------------
         * Interaktion / Animation (wie vorher)
         * ---------------------------------------------------------------- */
        let frame = 0;
        let previous = performance.now();
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let isDragging = false;
        let userHasInteracted = false;
        let lastPointerX = 0;
        let lastPointerY = 0;

        const onPointerDown = (event: PointerEvent) => {
            if (event.pointerType !== "mouse" || event.button !== 0) return;
            isDragging = true;
            userHasInteracted = true;
            lastPointerX = event.clientX;
            lastPointerY = event.clientY;
            renderer.domElement.style.cursor = "grabbing";
            renderer.domElement.setPointerCapture(event.pointerId);
        };

        const onPointerMove = (event: PointerEvent) => {
            if (!isDragging) return;
            violin.rotation.y += (event.clientX - lastPointerX) * 0.008;
            violin.rotation.x = THREE.MathUtils.clamp(
                violin.rotation.x + (event.clientY - lastPointerY) * 0.008,
                -Math.PI * 0.45,
                Math.PI * 0.45,
            );
            lastPointerX = event.clientX;
            lastPointerY = event.clientY;
        };

        const onPointerUp = (event: PointerEvent) => {
            if (!isDragging) return;
            isDragging = false;
            renderer.domElement.style.cursor = "grab";
            if (renderer.domElement.hasPointerCapture(event.pointerId)) {
                renderer.domElement.releasePointerCapture(event.pointerId);
            }
        };

        renderer.domElement.style.cursor = "grab";
        renderer.domElement.addEventListener("pointerdown", onPointerDown);
        renderer.domElement.addEventListener("pointermove", onPointerMove);
        renderer.domElement.addEventListener("pointerup", onPointerUp);
        renderer.domElement.addEventListener("pointercancel", onPointerUp);
        renderer.domElement.addEventListener("lostpointercapture", onPointerUp);

        const resize = () => {
            const width = container.clientWidth;
            const height = container.clientHeight;
            if (!width || !height) return;
            renderer.setSize(width, height, false);
            camera.aspect = width / height;
            camera.updateProjectionMatrix();
            violin.position.x = width < 700 ? 3 : 2.6;
            camera.position.set(0, 0, width < 700 ? 16.5 : 13.5);
            camera.lookAt(0, 0, 0);
        };
        resize();

        const observer = new ResizeObserver(resize);
        observer.observe(container);

        const animate = (now: number) => {
            const delta = Math.min(now - previous, 32);
            previous = now;
            if (!reduceMotion && !userHasInteracted) {
                violin.rotation.y += delta * 0.00009;
                violin.position.y = Math.sin(now * 0.0007) * 0.06;
            }
            renderer.render(scene, camera);
            frame = requestAnimationFrame(animate);
        };
        frame = requestAnimationFrame(animate);

        return () => {
            cancelAnimationFrame(frame);
            observer.disconnect();
            renderer.domElement.removeEventListener("pointerdown", onPointerDown);
            renderer.domElement.removeEventListener("pointermove", onPointerMove);
            renderer.domElement.removeEventListener("pointerup", onPointerUp);
            renderer.domElement.removeEventListener("pointercancel", onPointerUp);
            renderer.domElement.removeEventListener("lostpointercapture", onPointerUp);
            geometry.dispose();
            material.dispose();
            dotTexture.dispose();
            renderer.dispose();
            renderer.domElement.remove();
        };
    }, []);

    return (
        <div
            ref={containerRef}
            className={styles.canvas}
            role="img"
            aria-label="Dreidimensionale punktierte Geige. Mit der Maus ziehen, um sie zu drehen."
        />
    );
}