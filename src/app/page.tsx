"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import Hero3D from "@/components/hero-3d";

const projects = [
  {
    number: "01",
    name: "Personal Portfolio",
    category: "Web Development",
    description:
      "A refined digital portfolio presenting my engineering journey, technical capabilities, selected projects and vision for building impactful technology.",
    status: "COMPLETED",
  },
  {
    number: "02",
    name: "VORQENA",
    category: "Agricultural Technology",
    description:
      "An ambitious digital agricultural marketplace designed to connect farmers, buyers and agribusinesses through trusted commerce and transaction coordination.",
    status: "BUILDING",
  },
  {
    number: "03",
    name: "Voyage Connect",
    category: "Travel Technology",
    description:
      "A travel technology platform designed to simplify international connectivity through eSIM services and essential destination information.",
    status: "BUILDING",
  },
];

const technologies = [
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Python",
  "PostgreSQL",
  "Artificial Intelligence",
];

const navigation = [
  ["About", "#about"],
  ["Expertise", "#skills"],
  ["Projects", "#projects"],
  ["Contact", "#contact"],
];

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen overflow-hidden bg-[#08090d] text-white selection:bg-cyan-400 selection:text-black">

      {/* NAVIGATION */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-50 mx-auto max-w-7xl px-6 py-7"
      >
        <div className="flex items-center justify-between">
          <a href="#" className="text-2xl font-bold tracking-tight">
            JOEL<span className="text-cyan-400">.</span>
          </a>

          <div className="hidden items-center gap-9 text-sm text-gray-400 md:flex">
            {navigation.map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="transition hover:text-cyan-400"
              >
                {label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href="mailto:mbahjoel810@gmail.com"
              className="hidden rounded-full border border-white/20 px-5 py-2.5 text-sm transition hover:border-cyan-400 hover:text-cyan-400 sm:block"
            >
              Let&apos;s connect ↗
            </a>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              className="rounded-lg border border-white/20 px-3 py-2 text-xl text-white md:hidden"
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute left-6 right-6 top-full mt-2 flex flex-col gap-5 rounded-2xl border border-white/10 bg-[#11141b] p-6 shadow-2xl md:hidden"
          >
            {navigation.map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="text-sm text-gray-300 transition hover:text-cyan-400"
              >
                {label}
              </a>
            ))}

            <a
              href="mailto:mbahjoel810@gmail.com"
              className="border-t border-white/10 pt-4 text-sm text-cyan-400"
            >
              Let&apos;s connect ↗
            </a>
          </motion.div>
        )}
      </motion.nav>

      {/* HERO */}
      <section className="relative mx-auto max-w-7xl px-6 pb-16 pt-16 sm:pb-24 sm:pt-20">

        {/* BACKGROUND GLOW */}
        <motion.div
          animate={{ opacity: [0.3, 0.7, 0.3], scale: [1, 1.15, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute right-[5%] top-[10%] h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]"
        />

        {/* INTRODUCTION + PORTRAIT */}
        <div className="relative z-10 grid w-full items-center gap-16 md:grid-cols-[1.2fr_0.8fr]">

          {/* HERO TEXT */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.16 },
              },
            }}
          >
            <motion.div
              variants={reveal}
              className="mb-8 flex items-center gap-3"
            >
              <span className="h-px w-10 bg-cyan-400" />
              <p className="text-xs uppercase tracking-[0.3em] text-cyan-400">
                Software Engineer · AI Enthusiast · Builder
              </p>
            </motion.div>

            <motion.h1
              variants={reveal}
              className="text-5xl font-semibold leading-[1.1] tracking-tight sm:text-7xl"
            >
              Engineering
              <br />
              <span className="text-gray-500">ideas into</span>
              <br />
              <span className="text-cyan-400">impact.</span>
            </motion.h1>

            <motion.p
              variants={reveal}
              className="mt-8 max-w-xl text-base leading-8 text-gray-400 sm:text-lg"
            >
              I&apos;m Joel, an aspiring full-stack AI engineer passionate about
              designing intelligent systems, developing meaningful digital
              products and building technology that solves real-world problems.
            </motion.p>

            <motion.div
              variants={reveal}
              className="mt-10 flex flex-wrap gap-4"
            >
              <a
                href="#projects"
                className="rounded-full bg-cyan-400 px-8 py-3.5 text-sm font-semibold text-black transition hover:-translate-y-1 hover:bg-cyan-300"
              >
                Explore my work ↘
              </a>

              <a
                href="#contact"
                className="rounded-full border border-white/20 px-8 py-3.5 text-sm transition hover:-translate-y-1 hover:border-white"
              >
                Get in touch
              </a>
            </motion.div>

            <motion.div
              variants={reveal}
              className="mt-12 flex items-center gap-3 text-xs tracking-widest text-gray-500"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
              OPEN TO COLLABORATION & OPPORTUNITIES
            </motion.div>
          </motion.div>

          {/* PROFILE IMAGE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, x: 35 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
            className="relative mx-auto w-full max-w-[340px]"
          >
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative"
            >
              <div className="absolute -inset-4 rounded-[2rem] bg-cyan-400/10 blur-2xl" />

              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#11141b]">
                <Image
                  src="/images/joel-profile.png"
                  alt="Portrait of Mbah Joel"
                  width={900}
                  height={1200}
                  priority
                  className="aspect-[3/4] w-full object-cover object-center transition duration-700 hover:scale-105"
                />
              </div>

              <div className="absolute -bottom-5 -left-5 z-20 rounded-xl border border-white/10 bg-[#11141b] px-5 py-4 shadow-xl">
                <p className="text-sm font-semibold">Mbah Joel</p>
                <p className="mt-1 text-xs text-gray-400">
                  Building with purpose.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* DEDICATED 3D ORB SECTION */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative mt-24 border-t border-white/[0.06] pt-12 sm:mt-32 sm:pt-16"
        >
          <div className="pointer-events-none absolute inset-0 mx-auto max-w-3xl rounded-full bg-cyan-500/[0.04] blur-[100px]" />

          <div className="relative z-10 mx-auto max-w-5xl text-center">
            <p className="text-[10px] tracking-[0.4em] text-cyan-400 sm:text-xs">
              BEYOND THE ORDINARY
            </p>

            <h2 className="mt-4 text-2xl font-medium tracking-tight text-white sm:text-3xl">
              Exploring the possibilities of technology.
            </h2>

            <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-gray-500">
              Curiosity drives innovation. Every idea begins with the
              possibility of building something extraordinary.
            </p>

            {/* LARGE 3D CANVAS */}
            <div className="relative mx-auto mt-6 h-[360px] w-full max-w-5xl sm:mt-8 sm:h-[500px]">
              <Hero3D />
            </div>
          </div>
        </motion.div>
      </section>

      {/* ABOUT */}
      <motion.section
        id="about"
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="scroll-mt-10 border-t border-white/10 px-6 py-28"
      >
        <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-2">
          <div>
            <p className="mb-6 text-xs tracking-[0.3em] text-cyan-400">
              01 / ABOUT ME
            </p>

            <h2 className="max-w-lg text-4xl font-semibold leading-tight sm:text-5xl">
              Building with purpose. Thinking beyond code.
            </h2>
          </div>

          <div className="space-y-6 text-base leading-8 text-gray-400">
            <p>
              My name is Mbah Joel. I am a technology student focused on
              developing strong foundations in software engineering,
              artificial intelligence and modern application development.
            </p>

            <p>
              I enjoy transforming ideas into functional digital
              experiences, exploring emerging technologies and
              understanding how software can address practical challenges.
            </p>

            <p>
              Beyond engineering, I am interested in entrepreneurship,
              product development and building technology ventures that
              create opportunities and lasting value, particularly across
              Africa.
            </p>

            <p className="text-white">
              My ambition is simple: build exceptional technology and
              contribute to shaping what comes next.
            </p>
          </div>
        </div>
      </motion.section>

      {/* EXPERTISE */}
      <motion.section
        id="skills"
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="scroll-mt-10 border-t border-white/10 px-6 py-28"
      >
        <div className="mx-auto max-w-7xl">
          <p className="mb-6 text-xs tracking-[0.3em] text-cyan-400">
            02 / TECHNICAL INTERESTS
          </p>

          <h2 className="mb-14 text-4xl font-semibold sm:text-5xl">
            Technologies I work with.
          </h2>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
            {technologies.map((technology, index) => (
              <motion.div
                key={technology}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="rounded-xl border border-white/10 bg-white/[0.02] px-5 py-6 text-center text-sm text-gray-300 transition hover:border-cyan-400/50 hover:text-cyan-400"
              >
                {technology}
              </motion.div>
            ))}
          </div>

          <p className="mt-7 text-sm text-gray-500">
            Technical areas of focus. Proficiency varies as I continue
            developing my engineering skills.
          </p>
        </div>
      </motion.section>

      {/* PROJECTS */}
      <motion.section
        id="projects"
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="scroll-mt-10 border-t border-white/10 px-6 py-28"
      >
        <div className="mx-auto max-w-7xl">
          <p className="mb-6 text-xs tracking-[0.3em] text-cyan-400">
            03 / SELECTED PROJECTS
          </p>

          <div className="mb-14 flex flex-wrap items-end justify-between gap-5">
            <h2 className="text-4xl font-semibold sm:text-5xl">
              Ideas in execution.
            </h2>

            <p className="max-w-sm text-sm leading-7 text-gray-500">
              A selection of digital products and initiatives reflecting
              my interests in engineering, innovation and entrepreneurship.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((project, index) => (
              <motion.article
                key={project.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
                whileHover={{ y: -7 }}
                className="group rounded-2xl border border-white/10 bg-white/[0.02] p-8 transition duration-300 hover:border-cyan-400/50 sm:p-10"
              >
                <div className="mb-14 flex items-center justify-between">
                  <span className="text-sm text-gray-500">
                    {project.number}
                  </span>

                  <span
                    className={`rounded-full border px-3 py-1 text-[10px] tracking-widest ${
                      project.status === "COMPLETED"
                        ? "border-cyan-400/30 text-cyan-400"
                        : "border-white/15 text-gray-400"
                    }`}
                  >
                    {project.status}
                  </span>
                </div>

                <p className="mb-4 text-xs uppercase tracking-[0.2em] text-gray-500">
                  {project.category}
                </p>

                <h3 className="mb-5 text-3xl font-semibold transition group-hover:text-cyan-400">
                  {project.name}
                </h3>

                <p className="max-w-md text-sm leading-8 text-gray-400">
                  {project.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </motion.section>

      {/* CONTACT */}
      <motion.section
        id="contact"
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="scroll-mt-10 border-t border-white/10 px-6 py-28"
      >
        <div className="mx-auto max-w-7xl">
          <p className="mb-7 text-xs tracking-[0.3em] text-cyan-400">
            04 / GET IN TOUCH
          </p>

          <h2 className="max-w-4xl text-5xl font-semibold leading-tight sm:text-7xl">
            Let&apos;s create something
            <span className="text-cyan-400"> meaningful.</span>
          </h2>

          <p className="mt-8 max-w-xl leading-8 text-gray-400">
            Whether you have a project in mind, an opportunity to discuss
            or an interest in technology and innovation, I&apos;d be glad to
            connect.
          </p>

          <div className="mt-12 flex flex-col gap-5 sm:flex-row sm:items-center">
            <a
              href="mailto:mbahjoel810@gmail.com"
              className="rounded-full bg-cyan-400 px-8 py-4 text-center text-sm font-semibold text-black transition hover:-translate-y-1 hover:bg-cyan-300"
            >
              Email me ↗
            </a>

            <a
              href="https://wa.me/237678219441"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/20 px-8 py-4 text-center text-sm transition hover:-translate-y-1 hover:border-cyan-400 hover:text-cyan-400"
            >
              WhatsApp ↗
            </a>
          </div>

          <div className="mt-16 grid gap-8 border-t border-white/10 pt-10 sm:grid-cols-2">
            <div>
              <p className="mb-3 text-xs uppercase tracking-widest text-gray-500">
                Email
              </p>

              <a
                href="mailto:mbahjoel810@gmail.com"
                className="text-sm transition hover:text-cyan-400"
              >
                mbahjoel810@gmail.com
              </a>
            </div>

            <div>
              <p className="mb-3 text-xs uppercase tracking-widest text-gray-500">
                WhatsApp
              </p>

              <a
                href="https://wa.me/237678219441"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm transition hover:text-cyan-400"
              >
                +237 678 219 441
              </a>
            </div>
          </div>
        </div>
      </motion.section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-6 py-9">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5">
          <a href="#" className="text-xl font-bold">
            JOEL<span className="text-cyan-400">.</span>
          </a>

          <p className="text-xs text-gray-500">
            © 2026 Mbah Joel. All rights reserved.
          </p>

          <p className="text-xs tracking-wider text-gray-500">
            ENGINEERED WITH PURPOSE.
          </p>
        </div>
      </footer>
    </main>
  );
}