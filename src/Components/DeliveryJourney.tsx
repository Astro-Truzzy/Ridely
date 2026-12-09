import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { Band, SectionHeading } from "./UI/rd";

gsap.registerPlugin(ScrollTrigger);

const IMG = "/Web%20Images/mockups";

const STEPS = [
  {
    img: `${IMG}/home-screen.webp`,
    tag: "Book",
    title: "Book in seconds",
    desc: "Drop a pin, confirm the address, and the request goes live instantly. No calls, no forms, no waiting on hold.",
  },
  {
    img: `${IMG}/parcel-size.webp`,
    tag: "Size",
    title: "Pick your parcel size",
    desc: "Small, medium, or large — the fare updates as you choose, so the price you see is the price you pay.",
  },
  {
    img: `${IMG}/pick-up.webp`,
    tag: "Pickup",
    title: "A rider is assigned",
    desc: "The nearest available rider accepts in seconds and heads straight to your pickup point.",
  },
  {
    img: `${IMG}/confirm-booking.webp`,
    tag: "Confirm",
    title: "Confirm and pay",
    desc: "Review the fare, pay by card, transfer, or cash, and lock the delivery in with a single tap.",
  },
  {
    img: `${IMG}/live-tracking.webp`,
    tag: "Track",
    title: "Track it live",
    desc: "Follow the rider on the map in real time, with an ETA that recalculates as they move.",
  },
  {
    img: `${IMG}/chat.webp`,
    tag: "Chat",
    title: "Stay in touch",
    desc: "Message or call your rider directly from the app until the parcel is in the right hands.",
  },
];

const N = STEPS.length;
const ADVANCE_MS = 4200;

/* --- phone geometry, in scene units (matches the mockup's proportions) ------ */
const BODY_W = 1.047;
const BODY_H = 2.14;
const BODY_R = 0.148;
const BODY_D = 0.085;
const SCREEN_W = 0.948;
const SCREEN_H = 2.066;
const SCREEN_R = 0.108;

/* Screen crop inside the 771x1450 mockup canvas (MARGIN 70 + BEZEL 18 + GLASS 5). */
const CROP_X = 93;
const CROP_Y = 93;
const CROP_W = 585;
const CROP_H = 1244;
const TEX_W = 512;
const TEX_H = Math.round((TEX_W * CROP_H) / CROP_W);

/** Shortest signed distance from the focused step, so the carousel wraps. */
function wrap(i: number, focus: number) {
  let d = i - focus;
  if (d >= N / 2) d -= N;
  if (d < -N / 2) d += N;
  return d;
}

type Target = {
  x: number;
  y: number;
  z: number;
  ry: number;
  s: number;
  op: number;
};

function targetFor(d: number): Target {
  const abs = Math.abs(d);
  const sign = d === 0 ? 0 : Math.sign(d);
  if (abs === 0) return { x: 0, y: 0, z: 0, ry: 0, s: 1, op: 1 };
  if (abs === 1)
    return { x: sign * 1.18, y: -0.03, z: -1.2, ry: -sign * 0.52, s: 0.9, op: 1 };
  if (abs === 2)
    return { x: sign * 2.1, y: -0.08, z: -2.4, ry: -sign * 0.82, s: 0.8, op: 0.55 };
  return { x: sign * 2.8, y: -0.12, z: -3.4, ry: -sign * 0.95, s: 0.7, op: 0 };
}

function roundedRectShape(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  const hw = w / 2;
  const hh = h / 2;
  s.moveTo(-hw + r, -hh);
  s.lineTo(hw - r, -hh);
  s.absarc(hw - r, -hh + r, r, -Math.PI / 2, 0, false);
  s.lineTo(hw, hh - r);
  s.absarc(hw - r, hh - r, r, 0, Math.PI / 2, false);
  s.lineTo(-hw + r, hh);
  s.absarc(-hw + r, hh - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(-hw, -hh + r);
  s.absarc(-hw + r, -hh + r, r, Math.PI, Math.PI * 1.5, false);
  return s;
}

/**
 * ShapeGeometry emits UVs equal to raw vertex positions; remap them to 0..1 so
 * the screenshot texture lands on the screen instead of tiling off-scale.
 */
function screenGeometry() {
  const geo = new THREE.ShapeGeometry(
    roundedRectShape(SCREEN_W, SCREEN_H, SCREEN_R),
    24,
  );
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    uv.setXY(
      i,
      (pos.getX(i) + SCREEN_W / 2) / SCREEN_W,
      (pos.getY(i) + SCREEN_H / 2) / SCREEN_H,
    );
  }
  uv.needsUpdate = true;
  return geo;
}

/** Crop the screen out of the transparent mockup and give it rounded corners. */
function screenTexture(img: HTMLImageElement) {
  const c = document.createElement("canvas");
  c.width = TEX_W;
  c.height = TEX_H;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#0b0e13";
  ctx.beginPath();
  ctx.roundRect(0, 0, TEX_W, TEX_H, (SCREEN_R / SCREEN_W) * TEX_W);
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.drawImage(img, CROP_X, CROP_Y, CROP_W, CROP_H, 0, 0, TEX_W, TEX_H);
  ctx.restore();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

type Phone = {
  group: THREE.Group;
  bodyMat: THREE.MeshStandardMaterial;
  screenMat: THREE.MeshBasicMaterial;
  tex: THREE.CanvasTexture;
  cur: Target;
  phase: number;
};

export default function DeliveryJourney() {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  const [focus, setFocus] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  const focusRef = useRef(0);
  focusRef.current = focus;
  const pausedRef = useRef(false);
  pausedRef.current = paused;
  const reducedRef = useRef(false);
  reducedRef.current = reduced;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  /* -------------------------------------------------------- three.js stage */
  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    let disposed = false;
    let started = false;
    let inView = true;
    let raf = 0;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 40);
    /* Closer camera => ~15% larger phones in frame. */
    /* Camera distance sets apparent size: ~21% larger than the original 7.4. */
    camera.position.set(0, 0, 5.89);

    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

    const key = new THREE.DirectionalLight(0xffffff, 1.6);
    key.position.set(2.5, 4, 5);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xdde6ff, 0.8);
    rim.position.set(-4, 1.5, -2);
    scene.add(rim);

    const bodyGeo = new THREE.ExtrudeGeometry(
      roundedRectShape(BODY_W, BODY_H, BODY_R),
      {
        depth: BODY_D,
        bevelEnabled: true,
        bevelThickness: 0.012,
        bevelSize: 0.012,
        bevelSegments: 3,
        curveSegments: 20,
      },
    );
    bodyGeo.translate(0, 0, -BODY_D / 2);

    const btnGeo = new THREE.BoxGeometry(0.02, 0.15, 0.034);
    const scrGeo = screenGeometry();

    const phones: Phone[] = [];
    const clock = new THREE.Clock();

    const build = (imgs: HTMLImageElement[]) => {
      if (disposed) return;
      imgs.forEach((img, i) => {
        const bodyMat = new THREE.MeshStandardMaterial({
          color: 0xa35b6f,
          metalness: 0.85,
          roughness: 0.32,
          transparent: true,
        });
        const tex = screenTexture(img);
        const screenMat = new THREE.MeshBasicMaterial({
          map: tex,
          transparent: true,
          toneMapped: false,
        });

        const group = new THREE.Group();
        group.add(new THREE.Mesh(bodyGeo, bodyMat));
        const screen = new THREE.Mesh(scrGeo, screenMat);
        screen.position.z = BODY_D / 2 + 0.0135;
        group.add(screen);

        const btnMat = new THREE.MeshStandardMaterial({
          color: 0x7d4453,
          metalness: 0.95,
          roughness: 0.28,
          transparent: true,
        });
        const power = new THREE.Mesh(btnGeo, btnMat);
        power.scale.y = 1.15;
        power.position.set(BODY_W / 2 + 0.006, 0.38, 0);
        group.add(power);
        const volUp = new THREE.Mesh(btnGeo, btnMat);
        volUp.position.set(-BODY_W / 2 - 0.006, 0.46, 0);
        group.add(volUp);
        const volDown = new THREE.Mesh(btnGeo, btnMat);
        volDown.position.set(-BODY_W / 2 - 0.006, 0.28, 0);
        group.add(volDown);

        /* Entry state: below frame, invisible — the damp in the loop plays it in. */
        const cur: Target = { x: 0, y: -1.6, z: -0.8, ry: 0, s: 0.9, op: 0 };
        group.position.set(0, cur.y, cur.z);
        group.scale.setScalar(cur.s);
        group.visible = false;
        scene.add(group);

        phones.push({ group, bodyMat, screenMat, tex, cur, phase: i * 0.9 });
      });

      /* Entry trigger */
      const play = () => {
        started = true;
      };
      if (stage.getBoundingClientRect().top < window.innerHeight * 0.8) {
        play();
      } else {
        ScrollTrigger.create({
          trigger: stage,
          start: "top 82%",
          once: true,
          onEnter: play,
        });
      }
    };

    Promise.all(
      STEPS.map(
        (s) =>
          new Promise<HTMLImageElement>((resolve) => {
            const img = new Image();
            img.onload = () => resolve(img);
            img.onerror = () => resolve(img);
            img.src = s.img;
          }),
      ),
    ).then(build);

    /* ------------------------------------------------------------- resizing */
    const resize = () => {
      const w = stage.clientWidth;
      const h = stage.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(stage);

    const io = new IntersectionObserver(
      ([e]) => {
        inView = e.isIntersecting;
      },
      { rootMargin: "120px" },
    );
    io.observe(stage);

    /* ---------------------------------------------------------- render loop */
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!inView || document.hidden) return;

      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;
      const lambda = reducedRef.current ? 100 : 4.2;

      phones.forEach((p, i) => {
        const d = wrap(i, focusRef.current);
        const tgt = targetFor(d);

        p.cur.x = THREE.MathUtils.damp(p.cur.x, tgt.x, lambda, dt);
        p.cur.y = THREE.MathUtils.damp(p.cur.y, tgt.y, lambda, dt);
        p.cur.z = THREE.MathUtils.damp(p.cur.z, tgt.z, lambda, dt);
        p.cur.ry = THREE.MathUtils.damp(p.cur.ry, tgt.ry, lambda, dt);
        p.cur.s = THREE.MathUtils.damp(p.cur.s, tgt.s, lambda, dt);
        p.cur.op = THREE.MathUtils.damp(p.cur.op, tgt.op, lambda, dt);

        const float =
          started && !reducedRef.current
            ? Math.sin(t * 0.85 + p.phase) * 0.035
            : 0;

        p.group.position.set(p.cur.x, p.cur.y + float, p.cur.z);
        p.group.rotation.y = p.cur.ry;
        p.group.rotation.x = float * 0.4;
        p.group.scale.setScalar(p.cur.s);
        p.group.visible = p.cur.op > 0.01 && started;

        p.bodyMat.opacity = p.cur.op;
        p.screenMat.opacity = p.cur.op;
      });

      renderer.render(scene, camera);
    };
    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      phones.forEach((p) => {
        p.bodyMat.dispose();
        p.tex.dispose();
        p.screenMat.dispose();
      });
      bodyGeo.dispose();
      scrGeo.dispose();
      btnGeo.dispose();
      scene.environment?.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, []);

  /* ------------------------------------------------------- card cross-fade */
  const firstRun = useRef(true);
  useEffect(() => {
    if (!contentRef.current) return;
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    if (reduced) return;
    gsap.fromTo(
      contentRef.current,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.55, ease: "power2.out", overwrite: "auto" },
    );
  }, [focus, reduced]);

  /* ------------------------------------------------------------ auto-advance */
  useEffect(() => {
    if (paused || reduced) return;
    const id = window.setTimeout(() => setFocus((f) => (f + 1) % N), ADVANCE_MS);
    return () => window.clearTimeout(id);
  }, [focus, paused, reduced]);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    gsap.killTweensOf(bar);
    if (paused || reduced) {
      gsap.set(bar, { scaleX: 0 });
      return;
    }
    gsap.fromTo(
      bar,
      { scaleX: 0 },
      { scaleX: 1, duration: ADVANCE_MS / 1000, ease: "none" },
    );
  }, [focus, paused, reduced]);

  const go = useCallback((i: number) => setFocus(((i % N) + N) % N), []);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(focus + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(focus - 1);
    }
  };

  const step = STEPS[focus];

  return (
    <Band tone="tint" texture="iso" seam className="py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <SectionHeading
          index="04"
          eyebrow="App experience"
          title="Every stage. Live on your phone."
          intro="From the first tap to the doorstep — watch the whole delivery happen, screen by screen."
        />

        <div
          className="mt-12 grid gap-10 lg:mt-14 lg:grid-cols-[1.12fr_0.88fr] lg:items-center lg:gap-12"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node)) setPaused(false);
          }}
        >
          {/* ------------------------------------------------------- 3D stage */}
          <div
            ref={stageRef}
            className="dj-stage3d"
            role="group"
            aria-roledescription="carousel"
            aria-label="Ridely app delivery stages"
            tabIndex={0}
            onKeyDown={onKeyDown}
          >
            <div aria-hidden="true" className="dj-glow" />
            <div aria-hidden="true" className="dj-floor" />
            <canvas ref={canvasRef} className="dj-canvas" />
          </div>

          {/* --------------------------------------------------- explanation */}
          <div className="dj-info">
            <div className="dj-rail" role="tablist" aria-label="Delivery stages">
              {STEPS.map((s, i) => (
                <button
                  key={s.tag}
                  type="button"
                  role="tab"
                  aria-selected={i === focus}
                  aria-label={`${i + 1}. ${s.title}`}
                  onClick={() => go(i)}
                  className={`dj-dot ${i === focus ? "is-on" : ""}`}
                >
                  <span className="rd-num">{String(i + 1).padStart(2, "0")}</span>
                </button>
              ))}
            </div>

            <div className="dj-card rd-card mt-5 p-6 md:p-7">
              <div ref={contentRef} aria-live="polite">
                <div className="flex items-center justify-between gap-4">
                  <span className="rd-eyebrow text-blue">{step.tag}</span>
                  <span className="rd-num text-xs text-muted-2">
                    {String(focus + 1).padStart(2, "0")} /{" "}
                    {String(N).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="rd-h3 mt-3 text-xl text-ink sm:text-2xl">
                  {step.title}
                </h3>
                <p className="rd-body mt-2.5 text-sm text-muted sm:text-[0.95rem]">
                  {step.desc}
                </p>
              </div>

              <div className="dj-progress mt-6" aria-hidden="true">
                <div ref={barRef} className="dj-progress-bar" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Band>
  );
}
