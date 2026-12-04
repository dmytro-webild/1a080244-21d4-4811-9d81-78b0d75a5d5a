import { useEffect, useRef } from "react";
import * as THREE from "three";
import { ArrowUpRight } from "lucide-react";
import { FilmWaves, waveGlsl } from "@/components/kit/filmWaves";
import { BEAD_FRAGMENT, BEAD_VERTEX, BeadCloud, StirField } from "@/components/kit/beadCloud";
import MarkerText from "@/components/kit/MarkerText";
import { cueMarkers } from "@/components/kit/cueMarkers";
import { frameBudget } from "@/components/kit/frameBudget";

type Chapter = {
  index: string;
  title: string;
  description?: string;
  from: number;
  to: number;
  align: "left" | "right" | "center";
  cta?: { text: string; href: string };
};

type HeroScreenWellProps = {
  brand: string;
  screens: string[];
  intro: { title: string; description: string; cta?: { text: string; href: string } };
  chapters: Chapter[];
  length?: number;
  scrollHint?: string;
  interactionHint?: string;
};

const RADIUS = 5;
const FILL = 0.78;
const RING_GAP = 0.42;
const LOAD_CAP = 2200;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const range = (v: number, a: number, b: number) => clamp01((v - a) / (b - a));
const smooth01 = (t: number) => t * t * (3 - 2 * t);
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const hash = (n: number) => {
  const s = Math.sin(n * 127.1) * 43758.5453;
  return s - Math.floor(s);
};

function makeFloorTexture() {
  const size = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const c = size / 2;

  const base = ctx.createRadialGradient(c, c, 0, c, c, c);
  base.addColorStop(0, "#121212");
  base.addColorStop(1, "#050505");
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);

  const pool = ctx.createRadialGradient(c, c, 0, c, c, c * 0.72);
  pool.addColorStop(0, "rgba(236,234,228,0.2)");
  pool.addColorStop(0.55, "rgba(200,200,198,0.07)");
  pool.addColorStop(1, "rgba(200,200,198,0)");
  ctx.fillStyle = pool;
  ctx.fillRect(0, 0, size, size);

  [0.22, 0.34, 0.5, 0.68, 0.86].forEach((r, i) => {
    const lead = i === 2;
    const ring = ctx.createLinearGradient(c - c * r, c - c * r, c + c * r, c + c * r);
    ring.addColorStop(0, lead ? "rgba(255,255,255,0.85)" : "rgba(220,220,218,0.16)");
    ring.addColorStop(0.45, lead ? "rgba(150,150,152,0.6)" : "rgba(160,160,160,0.08)");
    ring.addColorStop(0.7, lead ? "rgba(246,240,228,0.9)" : "rgba(220,220,218,0.16)");
    ring.addColorStop(1, lead ? "rgba(130,130,132,0.55)" : "rgba(150,150,150,0.08)");
    ctx.beginPath();
    ctx.arc(c, c, c * r, 0, Math.PI * 2);
    ctx.strokeStyle = ring;
    ctx.lineWidth = lead ? 4 : 1.5;
    ctx.shadowColor = "rgba(245,240,230,0.55)";
    ctx.shadowBlur = lead ? 22 : 0;
    ctx.stroke();
  });

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function makeLogoGeometry(count: number, width: number) {
  const size = 1024;
  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, size, size);

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    // Clean, high-clarity bold 3D particle wordmark for evlo
    ctx.font = "900 280px system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', sans-serif";
    if ("letterSpacing" in ctx) {
      (ctx as unknown as { letterSpacing: string }).letterSpacing = "18px";
    }

    ctx.fillStyle = "#fff";
    ctx.fillText("evlo", size / 2, size / 2);
  };

  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
  draw(ctx);
  const mask = ctx.getImageData(0, 0, size, size).data;
  ctx.filter = "blur(20px)";
  draw(ctx);
  ctx.filter = "none";
  const height = ctx.getImageData(0, 0, size, size).data;

  const filled: number[] = [];
  const edges: number[] = [];

  for (let y = 1; y < size - 1; y++) {
    for (let x = 1; x < size - 1; x++) {
      const idx = y * size + x;
      if (mask[idx * 4] > 128) {
        filled.push(idx);
        if (
          mask[(idx - 1) * 4] <= 128 ||
          mask[(idx + 1) * 4] <= 128 ||
          mask[(idx - size) * 4] <= 128 ||
          mask[(idx + size) * 4] <= 128
        ) {
          edges.push(idx);
        }
      }
    }
  }

  const positions = new Float32Array(count * 3);
  const scatter = new Float32Array(count * 3);
  const randoms = new Float32Array(count);
  const scale = width / size;

  const edgeCount = Math.floor(count * 0.35);

  for (let i = 0; i < count; i++) {
    const isEdge = i < edgeCount && edges.length > 0;
    const pool = isEdge ? edges : filled;
    const px = pool[Math.floor(Math.random() * pool.length)];
    const x = (px % size) + Math.random() - 0.5;
    const y = Math.floor(px / size) + Math.random() - 0.5;
    const h = height[px * 4] / 255;
    const depth = (Math.random() * 2 - 1) * (isEdge ? 0.2 : 1.0) * Math.sqrt(h) * width * 0.035;

    positions[i * 3] = (x - size / 2) * scale;
    positions[i * 3 + 1] = (size / 2 - y) * scale;
    positions[i * 3 + 2] = depth;

    const a = Math.random() * Math.PI * 2;
    const r = Math.sqrt(Math.random()) * RADIUS * 0.85;
    scatter[i * 3] = Math.cos(a) * r;
    scatter[i * 3 + 1] = Math.sin(a) * r;
    scatter[i * 3 + 2] = (Math.random() - 0.2) * 9;
    randoms[i] = Math.random();
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("aScatter", new THREE.BufferAttribute(scatter, 3));
  geometry.setAttribute("aRandom", new THREE.BufferAttribute(randoms, 1));
  geometry.computeBoundingSphere();
  return geometry;
}


function makeRoundedMask() {
  const w = 640;
  const h = 400;
  const r = 22;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = "#fff";
  ctx.beginPath();
  ctx.roundRect(2, 2, w - 4, h - 4, r);
  ctx.fill();
  return new THREE.CanvasTexture(canvas);
}

function makeCurvedScreen(width: number, height: number) {
  const geometry = new THREE.PlaneGeometry(width, height, 32, 16);
  const pos = geometry.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const phi = pos.getX(i) / RADIUS;
    pos.setX(i, Math.sin(phi) * RADIUS);
    pos.setZ(i, RADIUS - Math.cos(phi) * RADIUS);
  }
  geometry.computeBoundingSphere();
  return geometry;
}

const HeroScreenWell = ({ brand, screens, intro, chapters, length = 7, scrollHint = "Scroll to dive", interactionHint = "Hover to scatter · Drag to spin" }: HeroScreenWellProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const chapterRefs = useRef<(HTMLDivElement | null)[]>([]);
  const hudRef = useRef<HTMLDivElement>(null);
  const fadeRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const loaderRef = useRef<HTMLDivElement>(null);
  const loaderBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = canvasHostRef.current;
    const section = sectionRef.current;
    if (!host || !section) return;

    const isMobile = window.innerWidth < 768;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const perRing = isMobile ? 9 : 12;
    const ringCount = isMobile ? 12 : 15;

    const slotAngle = (Math.PI * 2) / perRing;
    const panelW = RADIUS * slotAngle * FILL;
    const panelH = panelW / 1.6;
    const ringStep = panelH * (1 + RING_GAP);
    const topY = 0;
    const floorY = topY - ringCount * ringStep - 0.6;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    } catch {
      [introRef.current, hudRef.current].forEach((el) => {
        if (!el) return;
        el.style.opacity = "1";
        el.style.visibility = "visible";
      });
      cueMarkers(introRef.current, "play");
      if (loaderRef.current) loaderRef.current.style.visibility = "hidden";
      return;
    }
    const budget = frameBudget();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 1);
    host.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = "width:100%;height:100%;display:block";

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x000000, 3, 26);

    const camera = new THREE.PerspectiveCamera(62, 1, 0.05, 80);

    const shaft = new THREE.Mesh(
      new THREE.CylinderGeometry(RADIUS + 0.05, RADIUS + 0.05, topY - floorY + 4, 48, 1, true),
      new THREE.MeshBasicMaterial({ color: 0x000000, side: THREE.BackSide, depthTest: false })
    );
    shaft.position.y = (topY + floorY) / 2;
    shaft.renderOrder = 0;
    scene.add(shaft);

    const floorTexture = makeFloorTexture();
    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(RADIUS + 0.05, 64),
      new THREE.MeshBasicMaterial({ map: floorTexture, fog: false, depthTest: false })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = floorY;
    floor.renderOrder = 1;
    scene.add(floor);

    const logoY = floorY + 1.6;
    const logoGeometry = makeLogoGeometry(isMobile ? 14000 : 24000, RADIUS * 1.05);
    const logoHome = (logoGeometry.attributes.position.array as Float32Array).slice();
    const logoCloud = new BeadCloud(
      logoHome,
      logoGeometry.attributes.aScatter.array as Float32Array,
      logoGeometry.attributes.aRandom.array as Float32Array
    );
    const logoField = new StirField();
    const depth = new Float32Array(logoCloud.count);
    for (let i = 0; i < logoCloud.count; i++) depth[i] = logoHome[i * 3 + 2];
    logoGeometry.setAttribute("aDepth", new THREE.BufferAttribute(depth, 1));
    const logoPositions = new THREE.BufferAttribute(logoCloud.pos, 3);
    logoPositions.setUsage(THREE.DynamicDrawUsage);
    logoGeometry.setAttribute("position", logoPositions);
    const logoMaterial = new THREE.ShaderMaterial({
      vertexShader: BEAD_VERTEX,
      fragmentShader: BEAD_FRAGMENT,
      uniforms: {
        uSize: { value: isMobile ? 0.075 : 0.068 },
        uScale: { value: 1 },
        uForm: { value: 0 },
        uDepthTone: { value: 0.25 },
        uTime: { value: 0 },
        uDrift: { value: 0.018 },
        uAlpha: { value: 0 },
      },
      transparent: true,
    });
    const logo = new THREE.Points(logoGeometry, logoMaterial);
    logo.frustumCulled = false;
    logo.renderOrder = 5;
    const logoSpin = new THREE.Group();
    logoSpin.add(logo);
    const logoTilt = new THREE.Group();
    logoTilt.rotation.x = -Math.PI / 2;
    logoTilt.add(logoSpin);
    const logoYaw = new THREE.Group();
    logoYaw.position.y = logoY;
    logoYaw.add(logoTilt);
    scene.add(logoYaw);

    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin("anonymous");
    const videos: HTMLVideoElement[] = [];
    const baseTextures = screens.map((src) => {
      let t: THREE.Texture;
      if (/\.(mp4|webm|mov)(\?|$)/i.test(src)) {
        const video = document.createElement("video");
        video.src = src;
        video.muted = true;
        video.loop = true;
        video.playsInline = true;
        video.preload = "auto";
        video.crossOrigin = "anonymous";
        video.currentTime = Math.random() * 4;
        videos.push(video);
        t = new THREE.VideoTexture(video);
      } else {
        t = loader.load(src);
      }
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = renderer.capabilities.getMaxAnisotropy();
      return t;
    });
    const sharedMaterials = new Map<THREE.Texture, THREE.MeshBasicMaterial>();

    const filmWaves = new FilmWaves();
    filmWaves.setScale({ speed: 1.5, wavelength: 0.42, height: 0.08, reach: 0.22, drag: 0.009, spacing: 0.05, fullSpeed: 4.5 });
    const press = { uAspect: { value: 1 }, ...filmWaves.uniforms };
    const addWave = (material: THREE.MeshBasicMaterial) => {
      material.onBeforeCompile = (shader) => {
        Object.assign(shader.uniforms, press);
        shader.vertexShader = shader.vertexShader
          .replace("#include <common>", `#include <common>\nuniform float uAspect;\n${waveGlsl}`)
          .replace(
            "#include <project_vertex>",
            `vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
            vec4 flat_ = projectionMatrix * mvPosition;
            vec2 sp = flat_.xy / flat_.w * vec2(uAspect, 1.0);
            mvPosition.z += waveHeight(sp);
            vec4 clip = projectionMatrix * mvPosition;
            clip.xy += waveDrag(sp) * vec2(1.0 / uAspect, 1.0) * clip.w;
            gl_Position = clip;`
          );
      };
    };

    const geometry = makeCurvedScreen(panelW, panelH);
    const roundedMask = makeRoundedMask();
    const materials: THREE.MeshBasicMaterial[] = [];
    const rings: THREE.Group[] = [];

    const siteAt: number[][] = [];
    let seed = 7;
    const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
    for (let ring = 0; ring < ringCount; ring++) {
      const row: number[] = [];
      for (let slot = 0; slot < perRing; slot++) {
        const banned = new Set<number>();
        if (slot > 0) banned.add(row[slot - 1]);
        if (slot === perRing - 1) banned.add(row[0]);
        const above = siteAt[ring - 1];
        if (above) {
          const k = ring % 2 === 1 ? [slot, slot + 1] : [slot - 1, slot];
          k.forEach((j) => banned.add(above[(j + perRing) % perRing]));
        }
        const options = baseTextures.map((_, i) => i).filter((i) => !banned.has(i));
        const pool = options.length ? options : baseTextures.map((_, i) => i);
        row.push(pool[Math.floor(rand() * pool.length)]);
      }
      siteAt.push(row);
    }

    for (let ring = 0; ring < ringCount; ring++) {
      const group = new THREE.Group();
      group.position.y = topY - ring * ringStep - panelH / 2;
      for (let slot = 0; slot < perRing; slot++) {
        const base = baseTextures[siteAt[ring][slot]];
        const isVideo = base instanceof THREE.VideoTexture;
        let material = isVideo ? sharedMaterials.get(base) : undefined;
        if (!material) {
          const map = isVideo ? base : base.clone();
          if (!isVideo) {
            map.repeat.set(1, 0.72);
            map.offset.set(0, 0.28 * hash(ring * 31 + slot));
          }
          material = new THREE.MeshBasicMaterial({
            map,
            alphaMap: roundedMask,
            color: 0xe6e6e6,
            transparent: true,
            depthTest: false,
            depthWrite: false,
          });
          addWave(material);
          materials.push(material);
          if (isVideo) sharedMaterials.set(base, material);
        }
        const mesh = new THREE.Mesh(geometry, material);
        const a = slotAngle * slot + (ring % 2) * (slotAngle / 2);
        mesh.position.set(Math.cos(a) * RADIUS, 0, Math.sin(a) * RADIUS);
        mesh.lookAt(0, 0, 0);
        mesh.renderOrder = 10;
        mesh.userData.phase = ring * 1.7 + a * 3;
        mesh.userData.still = !isVideo;
        group.add(mesh);
      }
      scene.add(group);
      rings.push(group);
    }

    const ringDirs = Array.from({ length: ringCount }, (_, i) => (i % 2 === 0 ? 1 : -1) * (0.6 + (i / ringCount) * 0.8));
    let lastScroll = window.scrollY;
    let velocity = 0;
    let shown = 0;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const onPointer = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    const spin = { x: 0, y: 0, vx: 0, vy: 0, dragging: false, lastX: 0, lastY: 0 };
    const hover = { ndc: new THREE.Vector2(9, 9), inside: false };
    const local = new THREE.Vector3();
    const raycaster = new THREE.Raycaster();
    const hitPlane = new THREE.Plane();
    const fwd = new THREE.Vector3();
    const logoCenter = new THREE.Vector3();
    const canvasEl = renderer.domElement;

    const onCanvasMove = (e: PointerEvent) => {
      const rect = canvasEl.getBoundingClientRect();
      hover.ndc.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
      if (spin.dragging) {
        spin.vx = (e.clientX - spin.lastX) * 0.008;
        spin.vy = (e.clientY - spin.lastY) * 0.008;
        spin.x += spin.vx;
        spin.y += spin.vy;
        spin.lastX = e.clientX;
        spin.lastY = e.clientY;
      }
    };
    const onCanvasDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !hover.inside) return;
      spin.dragging = true;
      spin.lastX = e.clientX;
      spin.lastY = e.clientY;
      canvasEl.setPointerCapture(e.pointerId);
    };
    const onCanvasUp = (e: PointerEvent) => {
      spin.dragging = false;
      if (canvasEl.hasPointerCapture(e.pointerId)) canvasEl.releasePointerCapture(e.pointerId);
    };
    const onCanvasLeave = () => hover.ndc.set(9, 9);
    canvasEl.addEventListener("pointermove", onCanvasMove);
    canvasEl.addEventListener("pointerdown", onCanvasDown);
    canvasEl.addEventListener("pointerup", onCanvasUp);
    canvasEl.addEventListener("pointerleave", onCanvasLeave);

    const resize = () => {
      const w = host.clientWidth;
      const h = host.clientHeight;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5) * budget.scale());
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      press.uAspect.value = w / h;
      camera.updateProjectionMatrix();
      logoMaterial.uniforms.uScale.value = (h * renderer.getPixelRatio()) / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    const progressFromScroll = () => {
      const rect = section.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      return total > 0 ? clamp01(-rect.top / total) : 0;
    };

    const lastStyle = new WeakMap<HTMLElement, string>();
    const setOpacity = (el: HTMLElement | null, o: number, y = 0) => {
      if (!el) return;
      const key = `${o.toFixed(3)}|${y.toFixed(1)}`;
      if (lastStyle.get(el) === key) return;
      lastStyle.set(el, key);
      el.style.opacity = String(o);
      el.style.transform = `translate3d(0, ${y}px, 0)`;
      el.style.visibility = o <= 0.001 ? "hidden" : "visible";
    };

    let raf = 0;
    let last = performance.now();
    const mountedAt = performance.now();
    let introStart = Infinity;
    let loaded = 0;
    let lastLoaderKey = "";
    let introCued = false;
    const chapterShown = chapters.map(() => false);
    let visible = true;
    const syncVideos = () => videos.forEach((v) => (visible && !document.hidden ? v.play().catch(() => {}) : v.pause()));
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncVideos();
    });
    io.observe(section);
    document.addEventListener("visibilitychange", syncVideos);

    let lost = false;
    let lastDrawn = -1;
    const onLost = (e: Event) => {
      e.preventDefault();
      lost = true;
    };
    const onRestored = () => {
      lost = false;
      lastDrawn = -1;
    };
    canvasEl.addEventListener("webglcontextlost", onLost);
    canvasEl.addEventListener("webglcontextrestored", onRestored);

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!visible || document.hidden) {
        lastDrawn = -1;
        return;
      }
      if (lastDrawn > 0 && budget.measure(now - lastDrawn)) resize();
      lastDrawn = now;

      const target = progressFromScroll();
      shown += (target - shown) * (reduceMotion ? 1 : 1 - Math.exp(-dt * 24));
      const p = shown;

      const scrollY = window.scrollY;
      const rawV = (scrollY - lastScroll) / Math.max(dt, 0.001) / window.innerHeight;
      lastScroll = scrollY;
      velocity += (rawV - velocity) * (1 - Math.exp(-dt * 6));
      const drumSpeed = 0.04 + velocity * 0.55;
      const ready = videos.length ? videos.filter((v) => v.readyState >= 2).length / videos.length : 1;
      if (introStart === Infinity && (now - mountedAt > LOAD_CAP || ready === 1)) introStart = now + 100;
      const introElapsed = now - introStart;
      const loadTarget = introStart === Infinity ? Math.min(1, Math.max(ready, (now - mountedAt) / LOAD_CAP)) : 1;
      loaded += (loadTarget - loaded) * (reduceMotion ? 1 : 1 - Math.exp(-dt * 14));
      const loaderOut = reduceMotion ? (introStart === Infinity ? 0 : 1) : smooth01(clamp01((introElapsed + 100) / 700));
      const loaderKey = `${loaded.toFixed(3)}|${loaderOut.toFixed(3)}`;
      if (loaderKey !== lastLoaderKey && loaderRef.current && loaderBarRef.current) {
        lastLoaderKey = loaderKey;
        loaderBarRef.current.style.transform = `scaleX(${loaded.toFixed(3)})`;
        loaderRef.current.style.opacity = String(1 - loaderOut);
        loaderRef.current.style.transform = reduceMotion ? "" : `scale(${(1 + loaderOut * 0.06).toFixed(4)})`;
        loaderRef.current.style.visibility = loaderOut >= 0.999 ? "hidden" : "visible";
      }
      for (let i = 0; i < ringCount; i++) {
        const ring = rings[i];
        ring.userData.spin = (ring.userData.spin ?? 0) + dt * drumSpeed * ringDirs[i];
        const t = reduceMotion ? 1 : clamp01((introElapsed - i * 60) / 2800);
        const settle = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        ring.rotation.y = ring.userData.spin + (1 - settle) * 0.85 * Math.sign(ringDirs[i]);
        ring.scale.setScalar(1 + (1 - settle) * 0.3);
      }

      pointer.x += (pointer.tx - pointer.x) * (1 - Math.exp(-dt * 3));
      pointer.y += (pointer.ty - pointer.y) * (1 - Math.exp(-dt * 3));

      const diveT = range(p, 0.02, 0.74);
      const dive = diveT * 0.7 + easeInOut(diveT) * 0.3;
      const plunge = Math.pow(range(p, 0.74, 0.94), 2);
      const camY = THREE.MathUtils.lerp(topY + 3.2, floorY + 8.5, dive) - plunge * 5.6;
      camera.position.set(pointer.x * 0.35, camY, pointer.y * 0.35);
      const roll = dive * 0.9 + plunge * 0.6 + velocity * 0.08;
      camera.up.set(Math.sin(roll), 0, -Math.cos(roll));
      camera.lookAt(pointer.x * 0.9, camY - 10, pointer.y * 0.9);

      for (const ring of rings) {
        for (const child of ring.children) {
          const mesh = child as THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
          if (!mesh.userData.still) continue;
          mesh.material.map!.offset.y = 0.28 * (0.5 + 0.5 * Math.sin(mesh.userData.phase + p * 14));
        }
      }

      const u = logoMaterial.uniforms;
      const form = easeInOut(range(p, 0.45, 0.70));
      u.uForm.value = form;
      u.uDrift.value = THREE.MathUtils.lerp(0.018, 0.003, form);
      logoYaw.rotation.y = -roll;
      if (!spin.dragging) {
        spin.x += spin.vx;
        spin.y += spin.vy;
        spin.vx *= 0.94;
        spin.vy *= 0.94;
        spin.x += (Math.sin(now / 2600) * 0.1 - spin.x) * (1 - Math.exp(-dt * 1.2));
        spin.y += (0 - spin.y) * (1 - Math.exp(-dt * 1.2));
      }
      logoSpin.rotation.set(spin.y, spin.x, 0);
      camera.updateMatrixWorld();
      logoYaw.updateMatrixWorld(true);

      raycaster.setFromCamera(hover.ndc, camera);
      camera.getWorldDirection(fwd);
      logoCenter.set(0, logoY, 0);
      hitPlane.setFromNormalAndCoplanarPoint(fwd.clone().negate(), logoCenter);
      const hit = raycaster.ray.intersectPlane(hitPlane, local);
      hover.inside = !!hit && hit.distanceTo(logoCenter) < RADIUS * 0.55 && form > 0.6;

      const onCanvas = Math.abs(hover.ndc.x) <= 1 && Math.abs(hover.ndc.y) <= 1;
      const stirring = onCanvas && form > 0.6 && !spin.dragging;
      logoField.update(dt, stirring ? { u: (hover.ndc.x + 1) / 2, v: (hover.ndc.y + 1) / 2 } : null, camera.aspect);
      const logoDist = camera.position.distanceTo(logoCenter);
      const viewH = 2 * logoDist * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      u.uTime.value = now / 1000;
      u.uAlpha.value = smooth01(range(p, 0.30, 0.46));
      logo.visible = u.uAlpha.value > 0.001;
      if (logo.visible && logoCloud.step(dt, now, logoField, logo, camera, { x: viewH * camera.aspect, y: viewH }, form)) {
        logoPositions.needsUpdate = true;
      }
      const onWalls = Math.abs(hover.ndc.x) <= 1 && Math.abs(hover.ndc.y) <= 1 && !hover.inside && !spin.dragging;
      filmWaves.update(now, hover.ndc.x * press.uAspect.value, hover.ndc.y, onWalls);
      const cursor = spin.dragging ? "grabbing" : hover.inside ? "grab" : "";
      if (canvasEl.style.cursor !== cursor) canvasEl.style.cursor = cursor;

      if (!lost) renderer.render(scene, camera);

      const canvasIn = reduceMotion ? 1 : smooth01(clamp01(introElapsed / 1400)).toFixed(3);
      if (host.style.opacity !== String(canvasIn)) host.style.opacity = String(canvasIn);

      const introIn = reduceMotion ? 1 : smooth01(clamp01((introElapsed - 1400) / 1000));
      if (!introCued && introIn > 0.02) {
        introCued = true;
        cueMarkers(introRef.current, "play");
      }
      setOpacity(introRef.current, Math.min(introIn, 1 - range(p, 0.03, 0.1)), (1 - introIn) * 16 - range(p, 0, 0.1) * 40);
      chapters.forEach((chapter, i) => {
        const fadeIn = range(p, chapter.from, chapter.from + 0.04);
        const fadeOut = 1 - range(p, chapter.to - 0.04, chapter.to);
        const o = Math.min(fadeIn, fadeOut);
        setOpacity(chapterRefs.current[i], o, (1 - fadeIn) * 24 - (1 - fadeOut) * 24);
        const showing = o > 0.01;
        if (showing !== chapterShown[i]) {
          chapterShown[i] = showing;
          cueMarkers(chapterRefs.current[i], showing ? "play" : "reset");
        }
      });
      const hintIn = Math.min(range(p, 0.66, 0.72), 1 - range(p, 0.82, 0.88));
      setOpacity(hintRef.current, hintIn);

      const fade = range(p, 0.84, 0.98);
      setOpacity(hudRef.current, Math.min(introIn, 1 - fade));
      const fadeValue = fade.toFixed(3);
      if (fadeRef.current && fadeRef.current.style.opacity !== fadeValue) fadeRef.current.style.opacity = fadeValue;
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointer);
      canvasEl.removeEventListener("pointermove", onCanvasMove);
      canvasEl.removeEventListener("pointerdown", onCanvasDown);
      canvasEl.removeEventListener("pointerup", onCanvasUp);
      canvasEl.removeEventListener("pointerleave", onCanvasLeave);
      canvasEl.removeEventListener("webglcontextlost", onLost);
      canvasEl.removeEventListener("webglcontextrestored", onRestored);
      logoGeometry.dispose();
      logoMaterial.dispose();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", syncVideos);
      materials.forEach((m) => {
        m.map?.dispose();
        m.dispose();
      });
      baseTextures.forEach((t) => t.dispose());
      videos.forEach((v) => {
        v.pause();
        v.removeAttribute("src");
        v.load();
      });
      geometry.dispose();
      floorTexture.dispose();
      roundedMask.dispose();
      floor.geometry.dispose();
      floor.material.dispose();
      shaft.geometry.dispose();
      shaft.material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [screens, chapters]);

  return (
    <section ref={sectionRef} className="relative bg-black snap-start" style={{ height: `${length * 100}svh` }} aria-label={intro.title}>
      {/* Scroll Snap Checkpoints for Hero Content Chapters */}
      <div className="absolute top-0 left-0 w-full h-px pointer-events-none snap-start snap-always" aria-hidden="true" />
      <div className="absolute top-[15.55%] left-0 w-full h-px pointer-events-none snap-start snap-always" aria-hidden="true" />
      <div className="absolute top-[31.11%] left-0 w-full h-px pointer-events-none snap-start snap-always" aria-hidden="true" />
      <div className="absolute top-[46.66%] left-0 w-full h-px pointer-events-none snap-start snap-always" aria-hidden="true" />
      <div className="absolute top-[60.66%] left-0 w-full h-px pointer-events-none snap-start snap-always" aria-hidden="true" />

      <div className="sticky top-0 h-svh w-full overflow-hidden">
        <div ref={canvasHostRef} className="absolute inset-0" />

        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(2,2,6,0.75)_100%)]" />

        <div ref={loaderRef} role="status" aria-label={brand} className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-5 px-6 text-center">
          <p className="text-platinum font-(family-name:--font-heading) text-[clamp(1.75rem,3vw,2.5rem)] leading-none tracking-tight">{brand}</p>
          <div className="h-px w-[min(12rem,50vw)] overflow-hidden bg-white/15">
            <div ref={loaderBarRef} className="h-full origin-left scale-x-0 bg-white/80" />
          </div>
        </div>

        <div ref={hudRef} className="pointer-events-none invisible absolute inset-x-0 top-0 flex opacity-0 items-start p-6 md:p-8 text-white">
          <p className="text-sm font-medium tracking-tight">{brand}</p>
        </div>

        <div ref={introRef} className="pointer-events-none invisible absolute inset-0 flex opacity-0 flex-col items-center justify-center gap-5 px-6 text-center text-white">
          <MarkerText as="h1" trigger="manual" className="text-platinum font-(family-name:--font-heading) text-[clamp(3.75rem,17vw,9rem)] md:text-[clamp(3rem,9vw,9rem)] leading-[0.9] tracking-tight [filter:drop-shadow(0_10px_40px_rgba(0,0,0,0.65))]">{intro.title}</MarkerText>
          <p className="max-w-md text-base text-white/70 md:text-lg">{intro.description}</p>
          {intro.cta && (
            <div className="pointer-events-auto mt-2">
              <a
                href={intro.cta.href}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-white shadow-lg shadow-accent/30 transition-all duration-300 hover:bg-accent/90 hover:scale-105 active:scale-95"
              >
                {intro.cta.text} <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          )}
          <p className="absolute inset-x-0 bottom-10 text-xs uppercase tracking-[0.25em] text-white/50 md:static md:mt-6">{scrollHint}</p>
        </div>

        {chapters.map((chapter, i) => (
          <div
            key={chapter.index}
            ref={(el) => {
              chapterRefs.current[i] = el;
            }}
            className={
              "pointer-events-none invisible absolute flex max-w-sm flex-col gap-3 text-white opacity-0 " +
              (chapter.align === "left"
                ? "bottom-10 left-6 md:bottom-14 md:left-10"
                : chapter.align === "right"
                  ? "right-6 top-24 md:right-10 md:top-28"
                  : "inset-0 m-auto h-fit items-center text-center")
            }
          >
            <p className="text-xs uppercase tracking-[0.2em] text-white/50">{chapter.index}</p>
            <MarkerText as="h2" trigger="manual" className="text-platinum font-(family-name:--font-heading) text-[clamp(2rem,3.6vw,3.25rem)] leading-[0.95] tracking-tight [filter:drop-shadow(0_6px_28px_rgba(0,0,0,0.7))]">
              {chapter.title}
            </MarkerText>
            {chapter.description && <p className="text-sm text-white/70 md:text-base">{chapter.description}</p>}
            {chapter.cta && (
              <div className="pointer-events-auto mt-2">
                <a
                  href={chapter.cta.href}
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-medium text-white shadow-lg shadow-accent/30 transition-all duration-300 hover:bg-accent/90 hover:scale-105 active:scale-95"
                >
                  {chapter.cta.text} <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>
        ))}

        <div ref={hintRef} className="pointer-events-none invisible absolute inset-x-0 bottom-10 flex justify-center opacity-0 md:bottom-14">
          <p className="relative px-6 py-3 font-mono text-xs uppercase tracking-[0.2em] text-white/80">
            <span className="absolute left-0 top-0 size-3 border-l border-t border-white/70" />
            <span className="absolute right-0 top-0 size-3 border-r border-t border-white/70" />
            <span className="absolute bottom-0 left-0 size-3 border-b border-l border-white/70" />
            <span className="absolute bottom-0 right-0 size-3 border-b border-r border-white/70" />
            {interactionHint}
          </p>
        </div>

        <div ref={fadeRef} className="pointer-events-none absolute inset-0 bg-black opacity-0" />
      </div>
    </section>
  );
};

export default HeroScreenWell;
