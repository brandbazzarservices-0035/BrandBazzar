"use client";

import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from "framer-motion";
import Navbar from "@/app/component/Navbar";
import Footer from "@/app/component/Footer";
import { useEffect, useState, useRef, useCallback } from "react";

/* ─── COUNT-UP HOOK ─── */
function useCountUp(target: number, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);
  return count;
}

/* ─── 3D TILT CARD ─── */
function TiltCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-0.5, 0.5], [8, -8]);
  const rotateY = useTransform(x, [-0.5, 0.5], [-8, 8]);
  const springRotateX = useSpring(rotateX, { stiffness: 300, damping: 30 });
  const springRotateY = useSpring(rotateY, { stiffness: 300, damping: 30 });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  }, [x, y]);

  const handleMouseLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX: springRotateX, rotateY: springRotateY, transformStyle: "preserve-3d" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─── MOUSE PARALLAX WRAPPER ─── */
function useMouseParallax(strength = 0.02) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 80, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 80, damping: 20 });

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      mouseX.set((e.clientX - cx) * strength);
      mouseY.set((e.clientY - cy) * strength);
    };
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, [mouseX, mouseY, strength]);

  return { springX, springY };
}

/* ─── CLIP PATH REVEAL ─── */
const clipReveal = {
  hidden: { clipPath: "inset(0 100% 0 0)", opacity: 0 },
  visible: (delay = 0) => ({
    clipPath: "inset(0 0% 0 0)",
    opacity: 1,
    transition: { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

/* ─── BLUR REVEAL ─── */
const blurReveal = {
  hidden: { opacity: 0, filter: "blur(16px)", y: 30 },
  visible: (delay = 0) => ({
    opacity: 1,
    filter: "blur(0px)",
    y: 0,
    transition: { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

/* ─── STAGGER CONTAINER ─── */
const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};
const staggerChild = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const } },
};

/* ─── STAT ITEM ─── */
function StatItem({ number, title, index }: { number: string; title: string; index: number }) {
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // parse number
  const suffix = number.replace(/[\d.]/g, "");
  const raw = parseFloat(number.replace(/[^0-9.]/g, ""));
  const count = useCountUp(raw, 2000, inView);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setInView(true); }, { threshold: 0.5 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <TiltCard className="relative overflow-hidden rounded-[28px] md:rounded-[35px] border border-zinc-800 bg-white/[0.03] backdrop-blur-xl p-6 sm:p-8 md:p-10 transition group cursor-pointer">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.15, duration: 0.8 }}
        whileHover={{ borderColor: "#a855f7" }}
      >
        {/* CARD GLOW */}
        <div className="absolute top-0 right-0 w-[150px] h-[150px] bg-purple-600/20 blur-[90px] group-hover:opacity-100 transition-opacity duration-500" />
        <motion.div
          className="absolute inset-0 rounded-[28px] md:rounded-[35px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ background: "radial-gradient(circle at 70% 30%, rgba(168,85,247,0.08) 0%, transparent 70%)" }}
        />

        <div className="relative z-10">
          <motion.h3
            initial={{ opacity: 0, scale: 0.7 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2, duration: 0.7 }}
            className="text-[38px] sm:text-[50px] md:text-[72px] font-bold leading-none bg-gradient-to-r from-purple-400 via-white to-zinc-500 bg-clip-text text-transparent"
          >
            {inView ? `${number.includes(".") ? count.toFixed(1) : count}${suffix}` : `0${suffix}`}
          </motion.h3>
          <p className="mt-4 text-zinc-400 text-sm sm:text-base md:text-lg">{title}</p>
        </div>
      </motion.div>
    </TiltCard>
  );
}

export default function Home() {
  const [loading, setLoading] = useState(true);
  const { springX, springY } = useMouseParallax(15);
  const glowX = useMotionValue(0);
  const glowY = useMotionValue(0);

  // FIX: these must be called unconditionally, every render — not inline
  // inside the `loading ? (...) : (...)` JSX branch below. Calling a hook
  // only when `loading` is false caused "change in order of Hooks" /
  // "Rendered more hooks than during the previous render".
  const glowOffsetX = useTransform(glowX, (v) => v - 200);
  const glowOffsetY = useTransform(glowY, (v) => v - 200);

  // Lenis smooth scroll
  useEffect(() => {
    let lenis: any;
    (async () => {
      try {
        const { default: Lenis } = await import("@studio-freight/lenis");
        lenis = new Lenis({ duration: 1.4, easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
        const raf = (time: number) => { lenis.raf(time); requestAnimationFrame(raf); };
        requestAnimationFrame(raf);
      } catch {
        // lenis not installed — gracefully skip
      }
    })();
    return () => lenis?.destroy?.();
  }, []);

  // GSAP ScrollTrigger animations
  useEffect(() => {
    if (loading) return;
    (async () => {
      try {
        const { gsap } = await import("gsap");
        const { ScrollTrigger } = await import("gsap/ScrollTrigger");
        gsap.registerPlugin(ScrollTrigger);

        // Horizontal slide for marquees - pause on hover
        const marquees = document.querySelectorAll("[data-marquee]");
        marquees.forEach((el) => {
          el.addEventListener("mouseenter", () => gsap.to(el, { timeScale: 0, duration: 0.5 }));
          el.addEventListener("mouseleave", () => gsap.to(el, { timeScale: 1, duration: 0.5 }));
        });

        // Parallax on section glows
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          const depth = parseFloat(el.dataset.parallax || "0.3");
          gsap.to(el, {
            y: () => -(el.offsetHeight * depth),
            ease: "none",
            scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
          });
        });

        // Section heading char split reveal
        document.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => {
          const text = el.innerText;
          el.innerHTML = text.split("").map((c) => `<span style="display:inline-block;will-change:transform,opacity">${c === " " ? "&nbsp;" : c}</span>`).join("");
          gsap.from(el.querySelectorAll("span"), {
            opacity: 0, y: 60, rotateX: 90, stagger: 0.02, duration: 0.8, ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none none" },
          });
        });

        ScrollTrigger.refresh();
      } catch {
        // gsap not installed — skip
      }
    })();
  }, [loading]);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 4500);
    return () => clearTimeout(timer);
  }, []);

  // Cursor glow
  useEffect(() => {
    const handler = (e: MouseEvent) => { glowX.set(e.clientX); glowY.set(e.clientY); };
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, [glowX, glowY]);

  return (
    <AnimatePresence>
      {loading ? (
        /* ================= INTRO ================= */
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="fixed inset-0 bg-black flex items-center justify-center overflow-hidden z-[999]"
        >
          {/* BACKGROUND GLOW */}
          <motion.div
            animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute w-[350px] h-[350px] md:w-[800px] md:h-[800px] rounded-full bg-purple-600/20 blur-[120px] md:blur-[160px]"
          />

          {/* ROTATING CIRCLE */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            className="absolute w-[260px] h-[260px] md:w-[500px] md:h-[500px] rounded-full border border-purple-500/20"
          />

          {/* SECOND ROTATING RING - added premium depth */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
            className="absolute w-[320px] h-[320px] md:w-[640px] md:h-[640px] rounded-full border border-white/5"
          />

          {/* CONTENT */}
          <div className="relative z-10 text-center px-4">
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="uppercase tracking-[8px] md:tracking-[12px] text-purple-400 text-[10px] md:text-sm mb-8 md:mb-10"
            >
              Premium Digital Agency
            </motion.p>

            {/* LETTER ANIMATION */}
            <motion.h1 className="text-[32px] sm:text-[55px] md:text-[170px] font-bold leading-none flex flex-wrap justify-center gap-1 md:gap-3 tracking-[-2px] md:tracking-[-6px]">
              {"BRANDBAZZAR".split("").map((letter, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, y: 140, rotateX: 90, filter: "blur(10px)" }}
                  animate={{ opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" }}
                  transition={{ delay: index * 0.08, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                  className={`inline-block ${index >= 5 ? "text-zinc-600" : "text-white"}`}
                >
                  {letter}
                </motion.span>
              ))}
            </motion.h1>

            {/* LINE */}
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: "100%", opacity: 1 }}
              transition={{ delay: 1.2, duration: 1 }}
              className="h-[1px] bg-gradient-to-r from-purple-500 via-zinc-500 to-white mt-6 md:mt-8"
            />

            {/* LOADING BAR */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ delay: 1.5, duration: 2.5, ease: "easeInOut" }}
              style={{ originX: 0 }}
              className="mt-6 h-[2px] bg-purple-500/40 rounded-full"
            />
          </div>
        </motion.div>
      ) : (
        /* ================= WEBSITE ================= */
        <main className="bg-black text-white overflow-hidden min-h-screen">
          {/* CURSOR GLOW */}
          <motion.div
            className="fixed top-0 left-0 w-[400px] h-[400px] rounded-full pointer-events-none z-[998] mix-blend-screen"
            style={{
              background: "radial-gradient(circle, rgba(168,85,247,0.06) 0%, transparent 70%)",
              x: glowOffsetX,
              y: glowOffsetY,
            }}
          />

          {/* NAVBAR COMPONENT */}
          <Navbar />

          {/* HERO */}
          <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4">
            {/* ROTATING BG */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="absolute w-[500px] h-[500px] md:w-[1200px] md:h-[1200px] rounded-full border border-purple-500/10"
            />

            {/* SECOND COUNTER-ROTATING RING */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
              className="absolute w-[400px] h-[400px] md:w-[900px] md:h-[900px] rounded-full border border-white/[0.04]"
            />

            {/* GLOW */}
            <motion.div
              style={{ x: springX, y: springY }}
              className="absolute w-[350px] h-[350px] md:w-[900px] md:h-[900px] bg-purple-600/20 rounded-full blur-[120px] md:blur-[180px]"
            />

            {/* SMALL GLOW */}
            <div className="absolute bottom-[-100px] w-[300px] h-[200px] md:w-[700px] md:h-[300px] bg-purple-500/20 blur-[80px] md:blur-[120px]" />

            {/* CONTENT */}
            <div className="relative z-10 text-center px-4 md:px-6">
              <motion.p
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 1 }}
                className="uppercase tracking-[8px] md:tracking-[12px] text-purple-400 mb-6 md:mb-8 text-[10px] md:text-sm"
              >
                FUTURISTIC DIGITAL EXPERIENCES
              </motion.p>

              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 100 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ scale: 1.02 }}
                className="flex justify-center"
              >
                <img
                  src="/logo.svg"
                  alt="BrandBazzar Logo"
                  className="w-[220px] sm:w-[350px] md:w-[700px] lg:w-[850px] h-auto object-cover block"
                />
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="max-w-4xl mx-auto text-zinc-400 text-base sm:text-lg md:text-xl mt-6 md:mt-10 leading-relaxed"
              >
                BrandBazzar helps startups, creators, and modern businesses grow
                online through premium branding, social media marketing, SEO,
                performance marketing, paid advertising, website design, and
                viral content strategies that drive real results.
              </motion.p>

              {/* SCROLL INDICATOR */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.8, duration: 1 }}
                className="mt-16 flex flex-col items-center gap-2"
              >
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  className="w-[1px] h-12 bg-gradient-to-b from-purple-500 to-transparent"
                />
              </motion.div>
            </div>
          </section>

          {/* ================= PREMIUM REACH SECTION ================= */}
          <section className="relative py-24 md:py-32 bg-black overflow-hidden">
            {/* BG GLOW */}
            <div data-parallax="0.2" className="absolute top-[-200px] left-[-150px] w-[400px] md:w-[500px] h-[400px] md:h-[500px] bg-purple-700/20 blur-[160px] md:blur-[180px] rounded-full" />
            <div data-parallax="0.15" className="absolute bottom-[-200px] right-[-150px] w-[400px] md:w-[500px] h-[400px] md:h-[500px] bg-zinc-700/20 blur-[160px] md:blur-[180px] rounded-full" />

            {/* GRID EFFECT */}
            <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:70px_70px]" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
              {/* TOP CONTENT */}
              <div className="text-center">
                <motion.h2
                  initial={{ opacity: 0, y: 80 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                  className="text-[38px] sm:text-[55px] md:text-[90px] font-bold leading-[1.05] tracking-[-2px] md:tracking-[-4px]"
                >
                  We build brands where modern
                  <br />
                  audiences
                  <span className="bg-gradient-to-r from-purple-400 via-white to-zinc-500 bg-clip-text text-transparent">
                    {" "}pay attention
                  </span>
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2, duration: 1 }}
                  className="max-w-4xl mx-auto mt-6 md:mt-8 text-zinc-400 text-sm sm:text-lg md:text-2xl leading-relaxed"
                >
                  From search engines and social media to content and digital
                  experiences we help businesses stay visible, trusted, and
                  ahead in the digital world.
                </motion.p>

                {/* BUTTON */}
                <motion.button
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ scale: 1.07, boxShadow: "0 0 120px rgba(168,85,247,0.7)" }}
                  whileTap={{ scale: 0.97 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4, duration: 0.8 }}
                  className="mt-10 md:mt-12 px-7 sm:px-10 py-4 md:py-5 rounded-full bg-purple-600 hover:bg-purple-500 transition text-white text-sm sm:text-lg shadow-[0_0_80px_rgba(168,85,247,0.5)]"
                >
                  Let's Build Together
                </motion.button>
              </div>

              {/* MAIN GRID */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10 mt-20 md:mt-28 items-center">
                {/* LEFT SIDE */}
                <motion.div
                  initial={{ opacity: 0, x: -80 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                  variants={staggerContainer}
                  className="grid grid-cols-2 gap-4 md:gap-6"
                >
                  {[
                    "Google Search", "Instagram Growth", "YouTube Marketing", "AI Marketing",
                    "Meta Ads", "Social Media", "Performance Ads", "Viral Content",
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 30, scale: 0.95 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                      whileHover={{ scale: 1.06, borderColor: "#a855f7", boxShadow: "0 0 40px rgba(168,85,247,0.2)" }}
                      className="h-[90px] sm:h-[110px] md:h-[130px] rounded-[22px] md:rounded-[28px] border border-zinc-800 bg-white/[0.03] backdrop-blur-xl flex items-center justify-center text-sm sm:text-xl md:text-3xl font-semibold text-zinc-300 transition px-3 text-center cursor-pointer"
                    >
                      {item}
                    </motion.div>
                  ))}
                </motion.div>

                {/* RIGHT SIDE */}
                <TiltCard>
                  <motion.div
                    initial={{ opacity: 0, x: 80 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="rounded-[30px] md:rounded-[40px] border border-zinc-800 bg-gradient-to-b from-zinc-900 to-black p-6 sm:p-8 md:p-12 backdrop-blur-xl"
                  >
                    <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 md:mb-10 leading-tight">
                      How do we grow
                      <br />
                      your brand?
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
                      {[
                        "Brand Strategy", "Social Media Growth", "SEO Optimization", "Creative Content",
                        "Premium Website Design", "Performance Marketing", "AI Marketing Campaigns", "Analytics & Insights",
                      ].map((service, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: 20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.07, duration: 0.6 }}
                          whileHover={{ scale: 1.04, borderColor: "#a855f7", x: 4 }}
                          className="rounded-2xl border border-zinc-700 bg-white/[0.03] px-5 md:px-6 py-4 md:py-5 text-sm sm:text-base md:text-lg text-zinc-300 transition cursor-pointer"
                        >
                          {service}
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </TiltCard>
              </div>
            </div>
          </section>

          {/* ================= PREMIUM STATS SECTION ================= */}
          <section className="relative py-24 md:py-32 bg-black overflow-hidden">
            {/* BG GLOW */}
            <div data-parallax="0.25" className="absolute top-[-150px] left-[-100px] w-[400px] h-[400px] bg-purple-600/20 blur-[160px] rounded-full" />
            <div data-parallax="0.2" className="absolute bottom-[-150px] right-[-100px] w-[400px] h-[400px] bg-zinc-700/20 blur-[160px] rounded-full" />

            {/* GRID */}
            <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:70px_70px]" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
              {/* TOP */}
              <div className="text-center">
                <motion.h2
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                  className="text-[38px] sm:text-[55px] md:text-[90px] font-bold leading-[1.05] tracking-[-2px] md:tracking-[-4px]"
                >
                  Built for brands
                  <br />
                  that want
                  <span className="bg-gradient-to-r from-purple-400 via-white to-zinc-500 bg-clip-text text-transparent">
                    {" "}digital dominance
                  </span>
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2, duration: 1 }}
                  className="max-w-4xl mx-auto mt-6 text-zinc-400 text-sm sm:text-lg md:text-2xl leading-relaxed"
                >
                  We combine branding, content, SEO, performance marketing, and
                  creative strategy to help modern businesses grow faster and
                  stand out online.
                </motion.p>
              </div>

              {/* STATS GRID — count-up + 3D tilt */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-7 mt-20 md:mt-28">
                {[
                  { number: "250+", title: "Projects Delivered" },
                  { number: "98%", title: "Client Satisfaction" },
                  { number: "12M+", title: "Audience Reached" },
                  { number: "5+", title: "Years Experience" },
                ].map((item, index) => (
                  <StatItem key={index} number={item.number} title={item.title} index={index} />
                ))}
              </div>
            </div>
          </section>

          {/* ================= BENTO GRID SECTION ================= */}
          <section className="relative py-24 md:py-32 bg-black overflow-hidden">
            {/* BG GLOW */}
            <div data-parallax="0.3" className="absolute top-[-200px] left-[-150px] w-[500px] h-[500px] bg-purple-700/20 blur-[180px] rounded-full" />
            <div data-parallax="0.2" className="absolute bottom-[-200px] right-[-150px] w-[500px] h-[500px] bg-zinc-700/20 blur-[180px] rounded-full" />

            {/* GRID EFFECT */}
            <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:70px_70px]" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
              {/* TOP */}
              <div className="text-center">
                <motion.h2
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                  className="text-[38px] sm:text-[55px] md:text-[90px] font-bold leading-[1.05] tracking-[-2px] md:tracking-[-4px]"
                >
                  Designed for modern brands
                  <br />
                  that want real
                  <span className="bg-gradient-to-r from-purple-400 via-white to-zinc-500 bg-clip-text text-transparent">
                    {" "}digital growth
                  </span>
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2, duration: 1 }}
                  className="max-w-4xl mx-auto mt-6 text-zinc-400 text-sm sm:text-lg md:text-2xl leading-relaxed"
                >
                  We create premium digital experiences with branding, SEO,
                  website design, social media marketing, content strategy, and
                  performance-driven campaigns that help businesses grow online.
                </motion.p>
              </div>

              {/* BENTO GRID */}
              <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-[260px] gap-5 md:gap-6 mt-20">
                {/* BIG CARD */}
                <TiltCard className="md:col-span-2">
                  <motion.div
                    initial={{ opacity: 0, y: 60 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    whileHover={{ scale: 1.02, borderColor: "rgba(168,85,247,0.5)" }}
                    className="relative overflow-hidden rounded-[35px] border border-purple-500/20 bg-gradient-to-br from-purple-900/20 to-zinc-900 p-8 md:p-10 h-full"
                  >
                    <div className="absolute top-[-50px] right-[-50px] w-[250px] h-[250px] bg-purple-500/20 blur-[120px]" />
                    <div className="relative z-10">
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-purple-400 text-sm uppercase tracking-[6px]"
                      >
                        Branding
                      </motion.div>
                      <h3 className="text-3xl md:text-5xl font-bold mt-6 leading-tight">
                        Brand identities
                        <br />
                        built for digital growth
                      </h3>
                      <p className="text-zinc-400 mt-6 text-base md:text-lg max-w-xl leading-relaxed">
                        Premium branding, logo systems, visual identity design,
                        and creative direction crafted to help modern businesses
                        stand out online.
                      </p>
                    </div>
                  </motion.div>
                </TiltCard>

                {/* CARD */}
                <TiltCard>
                  <motion.div
                    initial={{ opacity: 0, y: 60 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1, duration: 0.8 }}
                    whileHover={{ scale: 1.03, borderColor: "rgba(168,85,247,0.4)" }}
                    className="relative overflow-hidden rounded-[35px] border border-zinc-800 bg-white/[0.03] backdrop-blur-xl p-8 h-full"
                  >
                    <div className="absolute bottom-0 left-0 w-[180px] h-[180px] bg-white/10 blur-[100px]" />
                    <div className="relative z-10">
                      <div className="text-zinc-500 text-sm uppercase tracking-[6px]">Motion</div>
                      <h3 className="text-3xl font-bold mt-6">Scroll-stopping motion content</h3>
                      <p className="text-zinc-400 mt-6 text-base md:text-lg max-w-xl leading-relaxed">
                        High-quality animations, video editing, reels, and motion
                        graphics designed for social media engagement and brand
                        visibility.
                      </p>
                    </div>
                  </motion.div>
                </TiltCard>

                {/* CARD */}
                <TiltCard>
                  <motion.div
                    initial={{ opacity: 0, y: 60 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                    whileHover={{ scale: 1.03, borderColor: "rgba(168,85,247,0.4)" }}
                    className="relative overflow-hidden rounded-[35px] border border-zinc-800 bg-white/[0.03] backdrop-blur-xl p-8 h-full"
                  >
                    <div className="absolute top-0 right-0 w-[180px] h-[180px] bg-purple-600/20 blur-[100px]" />
                    <div className="relative z-10">
                      <div className="text-purple-400 text-sm uppercase tracking-[6px]">Websites</div>
                      <h3 className="text-3xl font-bold mt-6">Premium websites built to convert</h3>
                      <p className="text-zinc-400 mt-6 text-base md:text-lg max-w-xl leading-relaxed">
                        Modern website design, landing pages, UI/UX systems, and
                        SEO-optimized experiences built for speed, trust, and
                        conversions.
                      </p>
                    </div>
                  </motion.div>
                </TiltCard>

                {/* WIDE CARD */}
                <TiltCard className="md:col-span-2">
                  <motion.div
                    initial={{ opacity: 0, y: 60 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                    whileHover={{ scale: 1.02, borderColor: "rgba(168,85,247,0.4)" }}
                    className="relative overflow-hidden rounded-[35px] border border-zinc-800 bg-white/[0.03] backdrop-blur-xl p-8 md:p-10 h-full"
                  >
                    <div className="absolute bottom-[-80px] right-[-80px] w-[300px] h-[300px] bg-purple-600/20 blur-[120px]" />
                    <div className="relative z-10">
                      <div className="text-purple-400 text-sm uppercase tracking-[6px]">Marketing</div>
                      <h3 className="text-3xl md:text-5xl font-bold mt-6 leading-tight">
                        Digital marketing strategies
                        <br />
                        focused on growth
                      </h3>
                      <p className="text-zinc-400 mt-6 text-base md:text-lg max-w-2xl leading-relaxed">
                        From SEO and social media marketing to paid advertising
                        and performance campaigns — we help businesses grow faster
                        and dominate online.
                      </p>
                    </div>
                  </motion.div>
                </TiltCard>

                {/* AI CARD */}
                <TiltCard>
                  <motion.div
                    initial={{ opacity: 0, y: 60 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                    whileHover={{ scale: 1.03, borderColor: "rgba(168,85,247,0.6)" }}
                    className="relative overflow-hidden rounded-[35px] border border-purple-500/20 bg-gradient-to-br from-purple-900/20 to-zinc-900 p-8 h-full"
                  >
                    <div className="absolute top-0 left-0 w-[180px] h-[180px] bg-purple-600/20 blur-[100px]" />
                    <div className="relative z-10">
                      <div className="text-purple-400 text-sm uppercase tracking-[6px]">AI</div>
                      <h3 className="text-2xl font-bold mt-6">AI-powered marketing for future-ready brands</h3>
                      <p className="text-zinc-400 mt-6 text-base md:text-lg max-w-2xl leading-relaxed">
                        Smart AI solutions, automation systems, and data-driven
                        strategies built to help businesses grow faster in the
                        digital world.
                      </p>
                    </div>
                  </motion.div>
                </TiltCard>

                {/* STRATEGY CARD */}
                <TiltCard>
                  <motion.div
                    initial={{ opacity: 0, y: 60 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    whileHover={{ scale: 1.03, borderColor: "rgba(168,85,247,0.4)" }}
                    className="relative overflow-hidden rounded-[35px] border border-zinc-800 bg-white/[0.03] backdrop-blur-xl p-8 h-full"
                  >
                    <div className="absolute bottom-0 right-0 w-[220px] h-[220px] bg-purple-600/20 blur-[120px]" />
                    <div className="relative z-10">
                      <div className="text-purple-400 text-sm uppercase tracking-[6px]">Strategy</div>
                      <h3 className="text-3xl font-bold mt-6 leading-tight">
                        Creative strategies designed
                        <br />
                        for online growth
                      </h3>
                      <p className="text-zinc-400 mt-6 text-base leading-relaxed">
                        From branding and SEO to content marketing and performance
                        campaigns — we create digital strategies focused on
                        visibility, engagement, and long-term growth.
                      </p>
                    </div>
                  </motion.div>
                </TiltCard>

                {/* EXPERIENCE SMALL CARD */}
                <TiltCard>
                  <motion.div
                    initial={{ opacity: 0, y: 60 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6, duration: 0.8 }}
                    whileHover={{ scale: 1.03, borderColor: "rgba(168,85,247,0.6)" }}
                    className="relative overflow-hidden rounded-[35px] border border-purple-500/20 bg-gradient-to-br from-purple-900/20 to-zinc-900 p-8 h-full"
                  >
                    <div className="absolute top-[-60px] right-[-60px] w-[220px] h-[220px] bg-purple-600/20 blur-[120px]" />
                    <div className="relative z-10">
                      <div className="text-purple-400 text-sm uppercase tracking-[6px]">Experience</div>
                      <h3 className="text-3xl font-bold mt-6 leading-tight">
                        Premium digital
                        <br />
                        experiences that convert
                      </h3>
                      <p className="text-zinc-400 mt-6 text-base leading-relaxed">
                        Modern website experiences, cinematic interfaces, and
                        high-converting design systems crafted for brands that
                        want attention, trust, and growth online.
                      </p>
                    </div>
                  </motion.div>
                </TiltCard>
              </div>
            </div>
          </section>

          {/* ================= INFINITE MARQUEE SECTION ================= */}
          <section className="relative py-20 md:py-28 bg-black overflow-hidden border-y border-zinc-900">
            {/* BG GLOW */}
            <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-purple-600/20 blur-[140px] rounded-full" />
            <div className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-zinc-700/20 blur-[140px] rounded-full" />

            {/* GRID EFFECT */}
            <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:70px_70px]" />

            <div className="relative z-10">
              {/* TOP */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="text-center mb-14 md:mb-20 px-4"
              >
                <h2 className="text-[30px] sm:text-[51px] md:text-[70px] font-bold tracking-[-2px] md:tracking-[-4px] leading-none">
                  Creative digital
                  <span className="bg-gradient-to-r from-purple-400 via-white to-zinc-500 bg-clip-text text-transparent">
                    {" "}experiences that drive growth
                  </span>
                </h2>

                <motion.p
                  initial={blurReveal.hidden}
                  whileInView={blurReveal.visible(0.3)}
                  viewport={{ once: true }}
                  className="max-w-3xl mx-auto mt-6 text-zinc-400 text-sm sm:text-lg md:text-xl leading-relaxed"
                >
                  From premium branding and social media marketing to SEO and
                  high-converting websites — we build digital systems designed
                  for visibility, trust, and long-term growth.
                </motion.p>
              </motion.div>

              {/* FIRST MARQUEE */}
              <div className="relative flex overflow-hidden mb-6 md:mb-8">
                <motion.div
                  data-marquee
                  animate={{ x: ["0%", "-100%"] }}
                  transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
                  className="flex whitespace-nowrap gap-4 md:gap-6 pr-4 md:pr-6"
                >
                  {["Brand Identity", "Marketing", "SEO Growth", "AI Solutions", "Web Design", "Content Strategy", "Motion Graphics", "Premium UI/UX"].map((item, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.07, borderColor: "#a855f7", boxShadow: "0 0 40px rgba(168,85,247,0.25)" }}
                      className="px-5 sm:px-7 md:px-10 py-4 md:py-5 rounded-full border border-purple-500/20 bg-white/[0.03] backdrop-blur-xl text-sm sm:text-lg md:text-2xl font-medium text-zinc-300 transition shadow-[0_0_40px_rgba(168,85,247,0.12)] cursor-pointer"
                    >
                      {item}
                    </motion.div>
                  ))}
                </motion.div>

                <motion.div
                  data-marquee
                  animate={{ x: ["0%", "-100%"] }}
                  transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
                  className="flex whitespace-nowrap gap-4 md:gap-6 pr-4 md:pr-6"
                >
                  {["Brand Identity", "Marketing", "SEO Growth", "AI Solutions", "Web Design", "Content Strategy", "Motion Graphics", "Premium UI/UX"].map((item, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.07, borderColor: "#a855f7", boxShadow: "0 0 40px rgba(168,85,247,0.25)" }}
                      className="px-5 sm:px-7 md:px-10 py-4 md:py-5 rounded-full border border-purple-500/20 bg-white/[0.03] backdrop-blur-xl text-sm sm:text-lg md:text-2xl font-medium text-zinc-300 transition shadow-[0_0_40px_rgba(168,85,247,0.12)] cursor-pointer"
                    >
                      {item}
                    </motion.div>
                  ))}
                </motion.div>
              </div>

              {/* SECOND MARQUEE */}
              <div className="relative flex overflow-hidden">
                <motion.div
                  data-marquee
                  animate={{ x: ["-100%", "0%"] }}
                  transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                  className="flex whitespace-nowrap gap-4 md:gap-6 pr-4 md:pr-6"
                >
                  {["Creative Direction", "Visual Systems", "Digital Experiences", "Luxury Branding", "Future Ready", "Performance Ads", "Creative Campaigns", "Growth Strategy"].map((item, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.07, borderColor: "#ffffff", boxShadow: "0 0 30px rgba(255,255,255,0.1)" }}
                      className="px-5 sm:px-7 md:px-10 py-4 md:py-5 rounded-full border border-zinc-700 bg-zinc-900/40 backdrop-blur-xl text-sm sm:text-lg md:text-2xl font-medium text-zinc-300 transition cursor-pointer"
                    >
                      {item}
                    </motion.div>
                  ))}
                </motion.div>

                <motion.div
                  data-marquee
                  animate={{ x: ["-100%", "0%"] }}
                  transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                  className="flex whitespace-nowrap gap-4 md:gap-6 pr-4 md:pr-6"
                >
                  {["Creative Direction", "Visual Systems", "Digital Experiences", "Luxury Branding", "Future Ready", "Performance Ads", "Creative Campaigns", "Growth Strategy"].map((item, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.07, borderColor: "#ffffff", boxShadow: "0 0 30px rgba(255,255,255,0.1)" }}
                      className="px-5 sm:px-7 md:px-10 py-4 md:py-5 rounded-full border border-zinc-700 bg-zinc-900/40 backdrop-blur-xl text-sm sm:text-lg md:text-2xl font-medium text-zinc-300 transition cursor-pointer"
                    >
                      {item}
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </div>
          </section>

          {/* ================= PREMIUM SHOWCASE SECTION ================= */}
          <section className="relative py-24 md:py-32 bg-black overflow-hidden">
            {/* BG GLOW */}
            <div data-parallax="0.3" className="absolute top-[-200px] left-[-100px] w-[500px] h-[500px] bg-purple-700/20 blur-[180px] rounded-full" />
            <div data-parallax="0.2" className="absolute bottom-[-200px] right-[-100px] w-[500px] h-[500px] bg-zinc-700/20 blur-[180px] rounded-full" />

            {/* GRID */}
            <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:70px_70px]" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
              {/* TOP */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="text-center"
              >
                <h2 className="text-[38px] sm:text-[55px] md:text-[80px] font-bold leading-[1] tracking-[-2px] md:tracking-[-4px]">
                  Built with strategy,
                  <span className="bg-gradient-to-r from-purple-400 via-white to-zinc-500 bg-clip-text text-transparent">
                    {" "}creativity & digital precision
                  </span>
                </h2>

                <motion.p
                  initial={blurReveal.hidden}
                  whileInView={blurReveal.visible(0.3)}
                  viewport={{ once: true }}
                  className="max-w-3xl mx-auto mt-6 text-zinc-400 text-sm sm:text-lg md:text-xl leading-relaxed"
                >
                  We help modern businesses grow online through premium
                  branding, SEO, website design, social media marketing,
                  performance advertising, motion graphics, and high-converting
                  digital experiences.
                </motion.p>
              </motion.div>

              {/* MAIN LAYOUT */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-20">
                {/* BIG LEFT CARD */}
                <TiltCard className="lg:col-span-2">
                  <motion.div
                    initial={{ opacity: 0, y: 60 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    whileHover={{ y: -10, borderColor: "rgba(168,85,247,0.5)" }}
                    className="relative overflow-hidden rounded-[35px] border border-purple-500/20 bg-gradient-to-br from-zinc-900 to-black p-8 md:p-12 min-h-[420px]"
                  >
                    {/* GLOW */}
                    <div className="absolute top-[-80px] right-[-80px] w-[300px] h-[300px] bg-purple-600/20 blur-[120px]" />

                    {/* MINI TAG */}
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 }}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/20 bg-white/[0.03] text-sm text-zinc-300"
                    >
                      ● Premium Experience
                    </motion.div>

                    {/* TITLE */}
                    <h3 className="text-[40px] sm:text-[60px] md:text-[45px] font-bold leading-[0.95] tracking-[-3px] mt-10">
                      Modern digital systems
                      <br />
                      designed for brand growth
                      <span className="text-zinc-600"> systems</span>
                    </h3>

                    {/* DESC */}
                    <p className="mt-8 max-w-2xl text-zinc-400 text-sm sm:text-lg md:text-xl leading-relaxed">
                      From branding and website development to SEO, content
                      creation, and performance marketing we build digital systems
                      focused on visibility, engagement, and long-term business
                      growth.
                    </p>

                    {/* FLOATING BALL */}
                    <motion.div
                      animate={{ y: [0, -20, 0], rotate: [0, 180, 360] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute bottom-10 right-10 w-24 h-24 rounded-full bg-gradient-to-br from-purple-500 to-zinc-700 blur-[2px] opacity-80"
                    />
                  </motion.div>
                </TiltCard>

                {/* RIGHT STACK */}
                <div className="flex flex-col gap-6">
                  {/* CARD 1 */}
                  <TiltCard>
                    <motion.div
                      initial={{ opacity: 0, x: 60 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2, duration: 0.8 }}
                      whileHover={{ scale: 1.03, borderColor: "rgba(168,85,247,0.5)" }}
                      className="relative overflow-hidden rounded-[30px] border border-zinc-800 bg-white/[0.03] backdrop-blur-xl p-8 min-h-[200px]"
                    >
                      <div className="absolute top-0 right-0 w-[180px] h-[180px] bg-purple-600/20 blur-[100px]" />
                      <div className="relative z-10">
                        <div className="text-purple-400 text-sm uppercase tracking-[6px]">Strategy</div>
                        <h3 className="text-2xl font-bold mt-6">Smart digital strategies for modern brands</h3>
                        <p className="mt-8 max-w-2xl text-zinc-400 text-sm sm:text-lg md:text-xl leading-relaxed">
                          Data-driven branding, SEO optimization, social media
                          marketing, and creative campaigns built to increase
                          online visibility, audience engagement, and conversions.
                        </p>
                      </div>
                    </motion.div>
                  </TiltCard>

                  {/* CARD 2 */}
                  <TiltCard>
                    <motion.div
                      initial={{ opacity: 0, x: 60 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.35, duration: 0.8 }}
                      whileHover={{ scale: 1.03, borderColor: "rgba(168,85,247,0.5)" }}
                      className="relative overflow-hidden rounded-[30px] border border-purple-500/20 bg-gradient-to-br from-purple-900/20 to-black p-8 min-h-[200px]"
                    >
                      <div className="absolute bottom-0 left-0 w-[180px] h-[180px] bg-white/10 blur-[100px]" />
                      <div className="relative z-10">
                        <div className="text-zinc-400 text-sm uppercase tracking-[6px]">Motion</div>
                        <h3 className="text-2xl font-bold mt-6">Cinematic content designed to capture attention</h3>
                        <p className="mt-8 max-w-2xl text-zinc-400 text-sm sm:text-lg md:text-xl leading-relaxed">
                          High-quality video editing, motion graphics, reels, and
                          creative content crafted to help brands stand out across
                          social media and digital platforms.
                        </p>
                      </div>
                    </motion.div>
                  </TiltCard>
                </div>
              </div>
            </div>
          </section>

          <Footer />
        </main>
      )}
    </AnimatePresence>
  );
}