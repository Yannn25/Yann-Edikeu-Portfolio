"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { useI18n } from "@/i18n/I18nProvider";

type Ripple = { id: number; x: number; y: number };

const distantWaves = [
  [42, 282, 50], [160, 300, 34], [268, 276, 42], [390, 297, 58],
  [534, 279, 44], [660, 300, 48], [95, 338, 42], [222, 355, 60],
  [370, 337, 40], [502, 358, 54], [640, 342, 44],
] as const;

const foregroundWaves = [
  [28, 380, 66], [160, 402, 44], [286, 382, 60], [426, 409, 70],
  [566, 383, 48], [694, 406, 62],
] as const;

export function HeroBoat() {
  const ref = useRef<HTMLDivElement>(null);
  const nextRippleId = useRef(0);
  const reduce = useReducedMotion();
  const { t } = useI18n();
  const [hovered, setHovered] = useState(false);
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 65, damping: 22, mass: 0.8 });
  const smoothY = useSpring(pointerY, { stiffness: 65, damping: 22, mass: 0.8 });
  const skyX = useTransform(smoothX, [-0.5, 0.5], [2, -2]);
  const skyY = useTransform(smoothY, [-0.5, 0.5], [1, -1]);
  const seaX = useTransform(smoothX, [-0.5, 0.5], [7, -7]);
  const boatX = useTransform(smoothX, [-0.5, 0.5], [11, -11]);
  const boatTilt = useTransform(smoothX, [-0.5, 0.5], [-2, 2]);

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (
      reduce ||
      event.pointerType === "touch" ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      return;
    }

    const bounds = ref.current?.getBoundingClientRect();
    if (!bounds) return;
    pointerX.set((event.clientX - bounds.left) / bounds.width - 0.5);
    pointerY.set((event.clientY - bounds.top) / bounds.height - 0.5);
  };

  const addRipple = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduce) return;
    const bounds = ref.current?.getBoundingClientRect();
    if (!bounds) return;
    const x = ((event.clientX - bounds.left) / bounds.width) * 720;
    const y = ((event.clientY - bounds.top) / bounds.height) * 450;
    if (y < 238) return;

    const id = nextRippleId.current++;
    setRipples((current) => [...current.slice(-2), { id, x, y }]);
  };

  const resetPointer = () => {
    setHovered(false);
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={resetPointer}
      onPointerDown={addRipple}
      className="relative aspect-[16/10] w-full touch-pan-y overflow-hidden rounded-xl border border-line bg-[#e8f2ff] shadow-[0_24px_70px_-30px_rgba(28,86,201,0.3)]"
    >
      <svg
        viewBox="0 0 720 450"
        className="h-full w-full"
        role="img"
        aria-label={t.hero.imageAlt}
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="hero-day-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#dcecff" />
            <stop offset="100%" stopColor="#f4f8ff" />
          </linearGradient>
          <linearGradient id="hero-day-sea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#78a9e8" />
            <stop offset="100%" stopColor="#3c70bd" />
          </linearGradient>
          <linearGradient id="hero-hull" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4a7fc4" />
            <stop offset="100%" stopColor="#24559b" />
          </linearGradient>
          <radialGradient id="hero-sun-glow">
            <stop offset="0%" stopColor="#fff" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <filter id="hero-boat-shadow" x="-30%" y="-50%" width="160%" height="220%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
        </defs>

        <rect width="720" height="450" fill="url(#hero-day-sky)" />

        <motion.g style={reduce ? undefined : { x: skyX, y: skyY }}>
          <circle cx="550" cy="106" r="82" fill="url(#hero-sun-glow)" />
          <circle cx="550" cy="106" r="24" fill="#fff" opacity="0.92" />
          <path
            d="M0 245 Q90 232 180 245 T360 245 T540 245 T720 245 V300 H0Z"
            fill="#a8c4e7"
            opacity="0.75"
          />
        </motion.g>

        <path d="M0 270 Q90 258 180 270 T360 270 T540 270 T720 270 V450 H0Z" fill="url(#hero-day-sea)" />
        <path
          d="M0 270 Q90 258 180 270 T360 270 T540 270 T720 270"
          fill="none"
          stroke="#fff"
          strokeOpacity="0.7"
          strokeWidth="2"
        />

        <motion.g style={reduce ? undefined : { x: seaX }}>
          <motion.g
            animate={reduce ? undefined : { x: [-12, 12, -12] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          >
            {distantWaves.map(([x, y, width], index) => (
              <motion.path
                key={`distant-${x}-${y}`}
                d={`M${x} ${y} q${width / 2} -${index % 2 === 0 ? 5 : 3} ${width} 0`}
                fill="none"
                stroke="#e8f3ff"
                strokeLinecap="round"
                strokeWidth={index % 3 === 0 ? 2 : 1.4}
                initial={{ opacity: 0.25 }}
                animate={
                  reduce
                    ? undefined
                    : { opacity: [0.2, 0.65, 0.3], y: [0, -2, 0] }
                }
                transition={{
                  duration: 3.5 + (index % 4) * 0.7,
                  delay: (index % 5) * 0.3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            ))}
          </motion.g>
        </motion.g>

        <motion.g
          style={
            reduce
              ? undefined
              : { x: boatX, rotate: boatTilt, transformOrigin: "360px 314px" }
          }
          animate={
            reduce
              ? undefined
              : { y: hovered ? [0, -4, 0, 2, 0] : [0, -2, 0, 1, 0] }
          }
          transition={{
            y: { duration: hovered ? 3.6 : 6, repeat: Infinity, ease: "easeInOut" },
          }}
        >
          <ellipse
            cx="360"
            cy="350"
            rx={hovered ? 99 : 92}
            ry="9"
            fill="#173f78"
            opacity="0.22"
            filter="url(#hero-boat-shadow)"
          />
          <path
            d="M278 306 Q360 324 442 306 L420 339 Q360 354 300 339Z"
            fill="url(#hero-hull)"
            stroke="#174987"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="M291 313 Q360 330 429 313"
            fill="none"
            stroke="#dcecff"
            strokeOpacity="0.9"
            strokeWidth="2.5"
          />
          <path
            d="M303 334 Q360 347 417 334"
            fill="none"
            stroke="#174987"
            strokeOpacity="0.8"
            strokeWidth="2"
          />
          <path
            d="M320 309 L330 343 M348 315 L352 348 M372 315 L368 348 M400 309 L390 343"
            fill="none"
            stroke="#a9c8ee"
            strokeOpacity="0.7"
            strokeWidth="1.5"
          />
          <path
            d="M310 306 Q360 296 410 306 L402 316 Q360 325 318 316Z"
            fill="#6895ce"
            stroke="#174987"
            strokeWidth="2"
          />
          <path d="M325 304V316 M395 304V316" stroke="#dcecff" strokeWidth="2" />
        </motion.g>

        <motion.g style={reduce ? undefined : { x: seaX }}>
          <motion.g
            animate={reduce ? undefined : { x: [10, -10, 10] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          >
            {foregroundWaves.map(([x, y, width], index) => (
              <motion.path
                key={`foreground-${x}-${y}`}
                d={`M${x} ${y} q${width / 2} -${index % 2 === 0 ? 4 : 6} ${width} 0`}
                fill="none"
                stroke="#d8eaff"
                strokeLinecap="round"
                strokeWidth="1.7"
                animate={
                  reduce
                    ? undefined
                    : { opacity: [0.3, 0.8, 0.35], y: [0, -2, 0] }
                }
                transition={{
                  duration: 4 + (index % 3) * 0.8,
                  delay: (index % 4) * 0.35,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            ))}
          </motion.g>
        </motion.g>

        {ripples.map((ripple) => (
          <motion.circle
            key={ripple.id}
            cx={ripple.x}
            cy={ripple.y}
            r="3"
            fill="none"
            stroke="#eff7ff"
            strokeWidth="1.5"
            initial={{ r: 3, opacity: 0.8 }}
            animate={{ r: 38, opacity: 0 }}
            transition={{ duration: 1.4, ease: "easeOut" }}
            onAnimationComplete={() =>
              setRipples((current) =>
                current.filter((item) => item.id !== ripple.id),
              )
            }
          />
        ))}
      </svg>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#174987]/15 to-transparent"
      />
      <p className="absolute bottom-3 right-4 font-hand text-lg text-[#174987]/70">
        « {t.loader.caption} »
      </p>
    </div>
  );
}
