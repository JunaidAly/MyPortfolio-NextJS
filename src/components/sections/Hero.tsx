"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, MapPin } from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from "react";
import { allProjects, profile, projects, skills } from "@/constants/portfolio";
import Magnetic from "@/components/ui/Magnetic";

const ease = [0.22, 1, 0.36, 1] as const;

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const notes = [
  "Dear next client,\nI'll turn your idea into a fast, scalable product with clean code and honest weekly updates.",
  "Dear product team,\nI'll ship typed React interfaces, solid Node.js APIs and deployments you don't have to babysit.",
  "Dear founder,\nLet's take your SaaS from first sketch to production, and keep it fast once real users arrive.",
];

const featured = projects.filter((project) => project.gallery.length > 0).slice(0, 4);

const splashes = [
  { className: "left-[4%] top-[6%] h-[260px] w-[260px]", delay: 0.05 },
  { className: "left-[22%] top-[18%] h-[150px] w-[150px]", delay: 0.18 },
  { className: "right-[30%] top-[2%] h-[200px] w-[200px]", delay: 0.3 },
  { className: "left-[38%] top-[34%] h-[380px] w-[380px]", delay: 0.12 },
];

function useTypewriter(lines: string[], disabled: boolean) {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(0);
  const full = lines[index];

  useEffect(() => {
    if (disabled) return;
    if (length < full.length) {
      const id = window.setTimeout(() => setLength((value) => value + 1), full[length] === "\n" ? 260 : 34);
      return () => window.clearTimeout(id);
    }
    const id = window.setTimeout(() => {
      setIndex((value) => (value + 1) % lines.length);
      setLength(0);
    }, 3800);
    return () => window.clearTimeout(id);
  }, [disabled, full, length, lines.length]);

  return { text: disabled ? full : full.slice(0, length), index, typing: !disabled && length < full.length };
}

function ProjectShelf({ reduceMotion }: { reduceMotion: boolean }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduceMotion || paused || featured.length < 2) return;
    const id = window.setInterval(() => setActive((value) => (value + 1) % featured.length), 3600);
    return () => window.clearInterval(id);
  }, [paused, reduceMotion]);

  if (featured.length === 0) return null;
  const project = featured[active];

  return (
    <div className="hero-shelf theme-card" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <Link href={`/projects/${project.slug}`} aria-label={`Open ${project.title} case study`} className="hero-shelf-window group">
        <span className="hero-shelf-chrome" aria-hidden="true"><i /><i /><i /></span>
        <span className="relative block aspect-[3/2] overflow-hidden">
          <AnimatePresence initial={false}>
            <motion.span
              key={project.slug}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease }}
            >
              <Image src={project.gallery[0]} alt="" fill sizes="180px" className="object-cover object-top transition duration-500 group-hover:scale-105" />
            </motion.span>
          </AnimatePresence>
        </span>
      </Link>

      <div className="flex min-w-0 flex-1 flex-col self-stretch">
        <p className="text-[10px] uppercase tracking-[.16em] text-[#858983]">Work · {String(active + 1).padStart(2, "0")}/{String(featured.length).padStart(2, "0")}</p>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={project.slug} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }}>
            <p className="mt-2 line-clamp-2 font-display text-[15px] font-semibold leading-tight">{project.title}</p>
            <p className="mt-1 line-clamp-2 text-[11px] leading-4 text-[#aeb2ab]">{project.category}</p>
          </motion.div>
        </AnimatePresence>
        <div className="mt-auto flex items-center justify-between pt-2">
          <div className="flex gap-1.5">
            {featured.map((entry, index) => (
              <button
                key={entry.slug}
                type="button"
                aria-label={`Show ${entry.title}`}
                onClick={() => setActive(index)}
                className={`h-1.5 rounded-full transition-all ${index === active ? "w-5 bg-[var(--lime)]" : "w-1.5 bg-[var(--line)]"}`}
              />
            ))}
          </div>
          <Link href={`/projects/${project.slug}`} aria-label={`Open ${project.title} case study`} className="hero-shelf-link">
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}

function ClientNote({ reduceMotion }: { reduceMotion: boolean }) {
  const { text, index, typing } = useTypewriter(notes, reduceMotion);

  return (
    <motion.div
      className="hero-note"
      initial={{ opacity: 0, y: 40, rotate: 0 }}
      animate={{ opacity: 1, y: 0, rotate: 2.2 }}
      transition={{ duration: 0.9, delay: 0.7, ease }}
      whileHover={{ rotate: 0, y: -6 }}
    >
      <div className="flex items-start justify-between gap-4">
        <p className="hero-note-label">A note to my next client</p>
        <motion.span
          className="hero-stamp"
          aria-hidden="true"
          animate={reduceMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
        >
          <svg viewBox="0 0 100 100" className="h-full w-full">
            <defs>
              <path id="hero-stamp-path" d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0" />
            </defs>
            <text fontSize="11.5" letterSpacing="3.2" fill="currentColor">
              <textPath href="#hero-stamp-path">OPEN TO WORK · OPEN TO WORK ·</textPath>
            </text>
          </svg>
          <span className="absolute inset-0 grid place-items-center">
            <span className="h-2.5 w-2.5 rounded-full bg-current" />
          </span>
        </motion.span>
      </div>

      <p className="hero-note-text" aria-live="off">
        {text}
        <span className={`hero-caret ${typing ? "" : "animate-pulse"}`} aria-hidden="true" />
      </p>
      <span className="sr-only">{notes[0]}</span>

      <div className="hero-note-foot">
        <span>Note {String(index + 1).padStart(2, "0")} / {String(notes.length).padStart(2, "0")}</span>
        <span>— Junaid</span>
      </div>
    </motion.div>
  );
}

const ringProjects = allProjects
  .flatMap((project) => {
    const image: string | undefined = project.gallery[0];
    return image ? [{ slug: project.slug, title: project.title, image }] : [];
  })
  .slice(0, 8);

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const easeOutCubic = (value: number) => 1 - Math.pow(1 - value, 3);

type RingCardProps = {
  progress: MotionValue<number>;
  index: number;
  total: number;
  radiusX: number;
  radiusY: number;
  slug: string;
  title: string;
  image: string;
};

function RingCard({ progress, index, total, radiusX, radiusY, slug, title, image }: RingCardProps) {
  const baseAngle = (index / total) * Math.PI * 2 - Math.PI / 2 + Math.PI / total;
  const scatterRotate = ((index * 37) % 50) - 25;

  const position = (value: number) => {
    const gather = easeOutCubic(clamp01((value - 0.28) / 0.32));
    const spin = clamp01((value - 0.6) / 0.4) * (Math.PI / 2.4);
    const angle = baseAngle + spin;
    const fromX = Math.cos(baseAngle) * radiusX * 2.6;
    const fromY = Math.sin(baseAngle) * radiusY * 3.2;
    return {
      x: fromX + (Math.cos(angle) * radiusX - fromX) * gather,
      y: fromY + (Math.sin(angle) * radiusY - fromY) * gather,
      gather,
    };
  };

  const x = useTransform(progress, (value) => position(value).x);
  const y = useTransform(progress, (value) => position(value).y);
  const rotate = useTransform(progress, (value) => scatterRotate * (1 - position(value).gather));
  const opacity = useTransform(progress, [0.26, 0.42], [0, 1]);
  const pointerEvents = useTransform(progress, (value) => (value > 0.55 ? "auto" : "none"));

  return (
    <motion.div className="hero-ring-card" style={{ x, y, rotate, opacity, pointerEvents }}>
      <Link href={`/projects/${slug}`} className="group block" tabIndex={-1} aria-label={`Open ${title} case study`}>
        <span className="hero-shelf-chrome" aria-hidden="true"><i /><i /><i /></span>
        <span className="relative block aspect-[3/2] overflow-hidden">
          <Image src={image} alt="" fill loading="eager" sizes="180px" className="object-cover object-top transition duration-500 group-hover:scale-105" />
        </span>
        <span className="hero-ring-title">{title}</span>
      </Link>
    </motion.div>
  );
}

export default function Hero() {
  const ticker = [...skills, ...skills];
  const reduceMotion = useReducedMotion() ?? false;
  const sectionRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLDivElement>(null);
  const [scrollMode, setScrollMode] = useState(false);
  const [stickyTop, setStickyTop] = useState(0);
  const [ring, setRing] = useState({ x: 480, y: 230 });

  const pointerX = useMotionValue(-400);
  const pointerY = useMotionValue(-400);
  const spotX = useSpring(pointerX, { stiffness: 220, damping: 28, mass: 0.5 });
  const spotY = useSpring(pointerY, { stiffness: 220, damping: 28, mass: 0.5 });
  const spotlight = useMotionTemplate`radial-gradient(circle 190px at ${spotX}px ${spotY}px, black 0%, black 55%, transparent 100%)`;

  const tiltPointerX = useMotionValue(0);
  const tiltPointerY = useMotionValue(0);
  const tiltX = useSpring(useTransform(tiltPointerY, [-0.5, 0.5], [7, -7]), { stiffness: 180, damping: 18 });
  const tiltY = useSpring(useTransform(tiltPointerX, [-0.5, 0.5], [-9, 9]), { stiffness: 180, damping: 18 });

  // ---- Scroll-driven frames (desktop only) ----
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.0005 });
  const progress = useMotionValue(0);
  const scrollModeRef = useRef(false);

  useMotionValueEvent(smoothProgress, "change", (value) => {
    if (scrollModeRef.current) progress.set(value);
  });

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const update = () => {
      const enabled = query.matches && !reduceMotion;
      scrollModeRef.current = enabled;
      setScrollMode(enabled);
      progress.set(enabled ? smoothProgress.get() : 0);
      setRing({ x: Math.min(600, window.innerWidth * 0.37), y: Math.min(270, window.innerHeight * 0.29) });
      if (innerRef.current) setStickyTop(Math.min(0, window.innerHeight - innerRef.current.offsetHeight));
    };
    update();
    query.addEventListener("change", update);
    window.addEventListener("resize", update);
    const observer = new ResizeObserver(update);
    if (innerRef.current) observer.observe(innerRef.current);
    return () => {
      query.removeEventListener("change", update);
      window.removeEventListener("resize", update);
      observer.disconnect();
    };
  }, [progress, reduceMotion, smoothProgress]);

  // Frame 1 -> 2: name splits, side content flies out, portrait settles
  const firstLineX = useTransform(progress, [0.04, 0.5], ["0%", "-62%"]);
  const lastLineX = useTransform(progress, [0.04, 0.5], ["0%", "62%"]);
  const nameOpacity = useTransform(progress, [0.2, 0.5], [1, 0.1]);
  const metaOpacity = useTransform(progress, [0, 0.15], [1, 0]);
  const introX = useTransform(progress, [0.02, 0.3], [0, -160]);
  const introOpacity = useTransform(progress, [0.02, 0.25], [1, 0]);
  const shelfX = useTransform(progress, [0.02, 0.3], [0, 220]);
  const shelfY = useTransform(progress, [0.02, 0.3], [0, -90]);
  const shelfRotate = useTransform(progress, [0.02, 0.3], [0, 14]);
  const noteX = useTransform(progress, [0.02, 0.32], [0, 260]);
  const noteY = useTransform(progress, [0.02, 0.32], [0, 140]);
  const noteRotate = useTransform(progress, [0.02, 0.32], [0, 22]);
  const sideOpacity = useTransform(progress, [0.05, 0.3], [1, 0]);
  const sidePointer = useTransform(progress, (value) => (value > 0.12 ? "none" : "auto"));
  const portraitScale = useTransform(progress, [0, 0.25, 0.6, 1], [1, 1.06, 0.8, 0.74]);
  const frameRotate = useTransform(progress, [0, 1], [3.5, -8]);
  // Frame 3: closing caption
  const outroOpacity = useTransform(progress, [0.62, 0.78], [0, 1]);
  const outroY = useTransform(progress, [0.62, 0.78], [30, 0]);
  const outroPointer = useTransform(progress, (value) => (value > 0.66 ? "auto" : "none"));

  const handleTilt = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || reduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    tiltPointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    tiltPointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const resetTilt = () => {
    tiltPointerX.set(0);
    tiltPointerY.set(0);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || !nameRef.current) return;
    const rect = nameRef.current.getBoundingClientRect();
    pointerX.set(event.clientX - rect.left);
    pointerY.set(event.clientY - rect.top);
  };

  const handlePointerLeave = () => {
    pointerX.set(-400);
    pointerY.set(-400);
  };

  const scrollToWork = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
    if (window.location.hash) window.history.replaceState(null, "", "/");
  };

  const nameLines = (
    <>
      <motion.span className="hero-name-line" style={{ x: firstLineX }}>Junaid</motion.span>
      <motion.span className="hero-name-line hero-name-last" style={{ x: lastLineX }}>Ali<span className="hero-name-dot">.</span></motion.span>
    </>
  );

  return (
    <>
      <section ref={sectionRef} id="home" className="theme-page relative overflow-clip" data-scroll-frames={scrollMode ? "on" : "off"}>
        <div
          ref={innerRef}
          className="relative overflow-hidden pb-14 pt-28 md:pb-16 md:pt-32"
          style={scrollMode ? { position: "sticky", top: stickyTop } : undefined}
        >
          <div className="hero-grid absolute inset-0" aria-hidden="true" />

          {/* Ink splash intro */}
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            {splashes.map((splash, index) => (
              <motion.span
                key={index}
                className={`hero-splash ${splash.className}`}
                initial={{ scale: 0, opacity: 0.9 }}
                animate={{ scale: 1, opacity: 0.16 }}
                transition={{ duration: 1.4, delay: splash.delay, ease }}
              />
            ))}
          </div>

          <div className="site-shell relative z-10">
            {/* Top meta row */}
            <motion.div style={{ opacity: metaOpacity }}>
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="mb-8 flex flex-wrap items-center justify-between gap-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#b9bcb6]"
              >
                <span className="theme-card inline-flex items-center gap-3 rounded-full border px-4 py-2">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#c9ff63] opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#c9ff63]" />
                  </span>
                  Available for select projects
                </span>
                <span className="hidden items-center gap-2 text-[#858983] sm:inline-flex">
                  <MapPin size={13} /> {profile.location}
                </span>
              </motion.div>
            </motion.div>

            <div className="hero-stage-editorial">
              {/* Giant name with cursor ink-spotlight */}
              <motion.div ref={nameRef} className="hero-name-wrap" style={{ opacity: nameOpacity }} onPointerMove={handlePointerMove} onPointerLeave={handlePointerLeave} aria-hidden="true">
                <motion.div className="hero-name" initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease }}>
                  {nameLines}
                </motion.div>
                <motion.div className="hero-name hero-name-fill" style={{ WebkitMaskImage: spotlight, maskImage: spotlight }} initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease }}>
                  {nameLines}
                </motion.div>
              </motion.div>

              {/* Rotating project shelf (top right) */}
              <motion.div className="hero-shelf-slot" style={{ x: shelfX, y: shelfY, rotate: shelfRotate, opacity: sideOpacity, pointerEvents: sidePointer }}>
                <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.45, ease }}>
                  <ProjectShelf reduceMotion={reduceMotion} />
                </motion.div>
              </motion.div>

              {/* Portrait + scroll ring of projects */}
              <motion.div className="hero-portrait-wrap" initial={{ opacity: 0, y: 70 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, delay: 0.25, ease }}>
                {scrollMode && (
                  <div className="hero-ring" aria-hidden="true">
                    {ringProjects.map((project, index) => (
                      <RingCard
                        key={project.slug}
                        progress={progress}
                        index={index}
                        total={ringProjects.length}
                        radiusX={ring.x}
                        radiusY={ring.y}
                        slug={project.slug}
                        title={project.title}
                        image={project.image}
                      />
                    ))}
                  </div>
                )}
                <motion.div className="relative z-[1]" style={{ scale: portraitScale }}>
                  <motion.span className="hero-portrait-frame" style={{ rotate: frameRotate }} aria-hidden="true" />
                  <motion.div className="hero-portrait group" style={{ rotateX: tiltX, rotateY: tiltY }} onPointerMove={handleTilt} onPointerLeave={resetTilt}>
                    <Image src="/myprofile.jpg" alt="Junaid Ali — Full Stack Developer in Islamabad, Pakistan" fill priority sizes="(max-width: 1023px) 80vw, 360px" className="hero-portrait-img" />
                    <span className="hero-corner tl" aria-hidden="true" />
                    <span className="hero-corner tr" aria-hidden="true" />
                    <span className="hero-corner bl" aria-hidden="true" />
                    <span className="hero-corner br" aria-hidden="true" />
                    <span className="hero-portrait-chip always-dark">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#c9ff63]" /> Online · PKT
                    </span>
                    <span className="hero-portrait-info always-dark">
                      <span>
                        <span className="block font-display text-base font-semibold">{profile.name}</span>
                        <span className="mt-0.5 block text-[11px] text-white/60">{profile.role}</span>
                      </span>
                      <span className="rounded-full bg-[#c9ff63] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[.12em] text-[#0b0d0c]">5+ yrs</span>
                    </span>
                  </motion.div>
                </motion.div>
              </motion.div>

              {/* Intro copy (left) */}
              <motion.div className="hero-intro" style={{ x: introX, opacity: introOpacity, pointerEvents: sidePointer }} initial="hidden" animate="visible" transition={{ staggerChildren: 0.1, delayChildren: 0.35 }}>
                <motion.p variants={item} transition={{ duration: 0.6 }} className="hero-roles">
                  React <i>/</i> Next.js <i>/</i> Node.js <i>/</i> MERN
                </motion.p>
                <motion.h1 variants={item} transition={{ duration: 0.7 }} className="mt-4 max-w-[22rem] font-display text-[clamp(1.6rem,2.4vw,2.1rem)] font-medium leading-[1.08] tracking-[-.03em]">
                  Full Stack Developer in <span className="text-[#8b8f89]">Islamabad, Pakistan.</span>
                </motion.h1>
                <motion.span variants={item} className="mt-6 block h-[2px] w-12 bg-[var(--lime)]" />
                <motion.p variants={item} transition={{ duration: 0.6 }} className="mt-6 max-w-[22rem] text-sm leading-7 text-[#aeb2ab]">
                  I build scalable web applications, SaaS platforms and digital products, from responsive TypeScript interfaces to MERN stack APIs, Supabase/PostgreSQL databases and cloud deployments.
                </motion.p>

                <motion.div variants={item} transition={{ duration: 0.6 }} className="mt-7 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap lg:flex-col xl:flex-row">
                  <Magnetic className="inline-flex">
                    <motion.a href="/" onClick={scrollToWork} className="button-primary" whileHover={{ y: -4, scale: 1.025 }} whileTap={{ scale: 0.97 }} transition={{ type: "spring", stiffness: 360, damping: 24 }}>
                      Explore work <ArrowDownRight size={17} />
                    </motion.a>
                  </Magnetic>
                  <Magnetic className="inline-flex">
                    <motion.a href="/hire-full-stack-developer" className="button-secondary" whileHover={{ y: -4, scale: 1.025 }} whileTap={{ scale: 0.97 }} transition={{ type: "spring", stiffness: 360, damping: 24 }}>
                      Hire me <ArrowUpRight size={17} />
                    </motion.a>
                  </Magnetic>
                </motion.div>

                <motion.div variants={item} transition={{ duration: 0.6 }} className="mt-8 flex items-center gap-3 text-sm text-[#858983]">
                  <motion.a href={profile.github} target="_blank" rel="noreferrer" className="theme-hover-link inline-flex items-center gap-2 transition" whileHover={{ x: 3 }}><Github size={15} /> GitHub</motion.a>
                  <span className="text-[var(--lime)]">/</span>
                  <motion.a href={profile.linkedin} target="_blank" rel="noreferrer" className="theme-hover-link inline-flex items-center gap-2 transition" whileHover={{ x: 3 }}><Linkedin size={15} /> LinkedIn</motion.a>
                </motion.div>
              </motion.div>

              {/* Self-writing note (right) */}
              <motion.div className="hero-note-slot" style={{ x: noteX, y: noteY, rotate: noteRotate, opacity: sideOpacity, pointerEvents: sidePointer }}>
                <ClientNote reduceMotion={reduceMotion} />
              </motion.div>
            </div>
          </div>

          {/* Frame 3 caption */}
          {scrollMode && (
            <motion.div className="hero-outro theme-card" style={{ opacity: outroOpacity, y: outroY, pointerEvents: outroPointer }}>
              <p className="hero-roles">Selected work <i>/</i> {String(ringProjects.length).padStart(2, "0")} products</p>
              <a href="/" onClick={scrollToWork} className="button-primary" tabIndex={-1}>
                See all case studies <ArrowDownRight size={17} />
              </a>
            </motion.div>
          )}
        </div>

        {/* Scroll runway that drives the pinned frames */}
        {scrollMode && <div className="h-[170vh]" aria-hidden="true" />}
      </section>

      <div className="marquee" aria-label="Technology stack">
        <div className="marquee-track">
          {ticker.map((skill, index) => <span className="marquee-item" key={`${skill}-${index}`}>{skill}</span>)}
        </div>
      </div>
    </>
  );
}
