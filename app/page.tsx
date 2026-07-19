"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView, useReducedMotion } from "framer-motion";
import { Flame, UtensilsCrossed, Beef, PiggyBank, Truck, Wine, ArrowRight, Quote } from "lucide-react";

type Prestation = {
  num: string;
  title: string;
  desc: string;
  icon: typeof Flame;
  span: string;
};

const prestations: Prestation[] = [
  {
    num: "01",
    title: "Grands buffets",
    desc: "Des tables garnies pour vos mariages, baptêmes et fêtes d'entreprise — une abondance généreuse pensée pour rassembler.",
    icon: UtensilsCrossed,
    span: "lg:col-span-7",
  },
  {
    num: "02",
    title: "Apéro dînatoire",
    desc: "Un format convivial pour faire le lien entre l'apéritif et le repas.",
    icon: Wine,
    span: "lg:col-span-5",
  },
  {
    num: "03",
    title: "Barbecues Brasero",
    desc: "Le feu du brasero, la signature de la maison.",
    icon: Flame,
    span: "lg:col-span-5",
  },
  {
    num: "04",
    title: "Michouis",
    desc: "Une tradition culinaire au menu de vos événements.",
    icon: Beef,
    span: "lg:col-span-4",
  },
  {
    num: "05",
    title: "Porcelets grillés",
    desc: "Au tourne-broche, pour les grandes tablées.",
    icon: PiggyBank,
    span: "lg:col-span-3",
  },
  {
    num: "06",
    title: "Food truck burgers",
    desc: "Street food disponible pour vos événements — burgers maison, généreux, faits avec les mêmes produits frais.",
    icon: Truck,
    span: "lg:col-span-12",
  },
];

type Step = {
  age: string;
  label: string;
  text: string;
};

const steps: Step[] = [
  {
    age: "15",
    label: "Premiers feux",
    text: "Je commence dans la restauration. Les gestes, les odeurs, le rythme d'une cuisine — j'apprends le métier depuis le début, et je ne l'ai plus jamais quitté.",
  },
  {
    age: "21",
    label: "La route",
    text: "Je lance mon food truck. La street food, le direct, le contact. Une cuisine de terrain qui m'a tout appris sur la générosité et le service.",
  },
  {
    age: "28",
    label: "Aujourd'hui",
    text: "L'activité de traiteur, depuis deux ans. La même exigence, la même cuisine simple et faite avec cœur — pour vos événements privés et professionnels.",
  },
];

export default function Page() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const prefersReduced = useReducedMotion();

  const heroNumberY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : -120]);
  const heroNumberOpacity = useTransform(scrollYProgress, [0, 0.8], [1, prefersReduced ? 1 : 0]);
  const heroContentY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : 80]);

  return (
    <main className="bg-[var(--cream)] text-[var(--ink)] overflow-x-hidden">
      {/* HERO — Invitation conviviale */}
      <section ref={heroRef} className="relative min-h-[100svh] flex flex-col justify-center px-6 sm:px-10 lg:px-16 pt-24 pb-16 overflow-hidden">
        {/* Giant decorative number */}
        <motion.div
          style={{ y: heroNumberY, opacity: heroNumberOpacity }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <span
            className="font-[Georgia,'Times_New_Roman',serif] text-[42vw] leading-none font-bold select-none"
            style={{
              color: "var(--terracotta)",
              opacity: 0.12,
              letterSpacing: "-0.04em",
            }}
          >
            28
          </span>
        </motion.div>

        {/* Stylized flame SVG */}
        <svg
          aria-hidden="true"
          viewBox="0 0 200 280"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[36vw] max-w-[420px] opacity-[0.07]"
          style={{ color: "var(--amber)" }}
        >
          <path
            fill="currentColor"
            d="M100 0 C 110 50, 160 80, 150 140 C 180 130, 185 160, 170 190 C 200 180, 195 220, 160 250 C 170 270, 130 280, 100 280 C 70 280, 30 270, 40 250 C 5 220, 0 180, 30 190 C 15 160, 20 130, 50 140 C 40 80, 90 50, 100 0 Z"
          />
        </svg>

        <motion.div
          style={{ y: heroContentY }}
          className="relative z-10 max-w-5xl"
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-xs sm:text-sm uppercase tracking-[0.3em] text-[var(--smoke)] mb-8 sm:mb-12"
          >
            Traiteur événementiel · Cuisine faite avec cœur
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-[Georgia,'Times_New_Roman',serif] text-[15vw] sm:text-[12vw] lg:text-[10rem] leading-[0.88] tracking-[-0.03em] font-bold"
          >
            DATTS
            <br />
            <span style={{ color: "var(--terracotta)" }}>FOOD</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 sm:mt-10 max-w-xl text-lg sm:text-xl leading-relaxed text-[var(--ink)]"
          >
            
            Une cuisine simple, généreuse et familiale pour tous vos événements.
            Mariages, anniversaires, baptêmes, fêtes d&apos;entreprise — ou tout autre
            moment à célébrer ensemble.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 sm:mt-12 flex flex-col sm:flex-row gap-4 items-start sm:items-center"
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 bg-[var(--terracotta)] text-[var(--cream)] px-7 py-4 rounded-full text-base font-medium hover:bg-[var(--ink)] transition-colors duration-300"
            >
              Demander un devis
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </a>
            <a
              href="#prestations"
              className="text-base text-[var(--ink)] underline underline-offset-[6px] decoration-[var(--terracotta)] decoration-2 hover:text-[var(--terracotta)] transition-colors duration-300"
            >
              Découvrir les prestations
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[var(--smoke)]"
        >
          <span className="text-[0.7rem] uppercase tracking-[0.25em]">Défiler</span>
          <div className="w-px h-12 bg-gradient-to-b from-[var(--smoke)] to-transparent" />
        </motion.div>
      </section>

      {/* PRESTATIONS — Le buffet des offres */}
      <section id="prestations" className="relative px-6 sm:px-10 lg:px-16 py-24 sm:py-32 lg:py-40">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 sm:mb-20 lg:mb-24 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--smoke)] mb-6">
                Le buffet des offres
              </p>
              <h2 className="font-[Georgia,'Times_New_Roman',serif] text-5xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-[-0.02em] max-w-2xl">
                Six façons de
                <br />
                <span style={{ color: "var(--terracotta)" }}>faire bonne table</span>
              </h2>
            </div>
            <p className="max-w-sm text-base sm:text-lg text-[var(--smoke)] leading-relaxed lg:text-right">
              Du grand buffet au food truck, une même cuisine — fraîche, simple et
              généreuse — au service de vos envies.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
            {prestations.map((p, i) => (
              <PrestationCard key={p.num} prestation={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* PARCOURS — Le chemin du chef */}
      <section id="parcours" className="relative px-6 sm:px-10 lg:px-16 py-24 sm:py-32 lg:py-40">
        <div className="max-w-3xl mx-auto">
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--smoke)] mb-6">
            Le chemin du chef
          </p>
          <h2 className="font-[Georgia,'Times_New_Roman',serif] text-5xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-[-0.02em] mb-20 sm:mb-28">
            Une cuisine qui
            <br />
            <span style={{ color: "var(--terracotta)" }}>ne lâche pas</span>
          </h2>

          <div className="relative">
            {/* Vertical line */}
            <div
              className="absolute left-[3.5rem] sm:left-24 top-2 bottom-2 w-px"
              style={{ background: "linear-gradient(to bottom, var(--terracotta), var(--amber) 50%, var(--terracotta))" }}
              aria-hidden="true"
            />

            {steps.map((step, i) => (
              <TimelineStep key={step.age} step={step} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* PHILOSOPHIE — Cuisine faite avec cœur */}
      <section
        id="philosophie"
        className="relative px-6 sm:px-10 lg:px-16 py-28 sm:py-36 lg:py-48 overflow-hidden"
        style={{ backgroundColor: "var(--ink)", color: "var(--cream)" }}
      >
        {/* Decorative giant text */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-[Georgia,'Times_New_Roman',serif] text-[28vw] leading-none font-bold select-none whitespace-nowrap"
          style={{ color: "var(--amber)", opacity: 0.06 }}
        >
          CŒUR
        </span>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-10"
            style={{ border: "1px solid var(--amber)" }}
          >
            <Quote className="w-7 h-7" style={{ color: "var(--amber)" }} />
          </motion.div>

          <motion.blockquote
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="font-[Georgia,'Times_New_Roman',serif] text-3xl sm:text-4xl lg:text-6xl leading-[1.1] tracking-[-0.01em]"
          >
            Pas de gastronomie compliquée.
            <br />
            Des <span style={{ color: "var(--amber)" }}>recettes familiales</span>
            <br />
            qui rassemblent.
          </motion.blockquote>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 sm:mt-14 max-w-2xl mx-auto text-lg leading-relaxed"
            style={{ color: "var(--cream)", opacity: 0.75 }}
          >
            
            Tous nos plats sont préparés à partir de produits frais, avec des recettes
            originales et savoureuses. Pour chaque événement, privé ou professionnel,
            j&apos;apporte la même exigence : une cuisine authentique et gourmande, où le
            plaisir de partager est au centre.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-14 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-sm uppercase tracking-[0.25em]"
            style={{ color: "var(--amber)" }}
          >
            <span>Produits frais</span>
            <span className="w-1 h-1 rounded-full bg-current opacity-50" />
            <span>Recettes originales</span>
            <span className="w-1 h-1 rounded-full bg-current opacity-50" />
            <span>Plaisir de partager</span>
          </motion.div>
        </div>
      </section>

      {/* CONTACT — Passons à table */}
      <section id="contact" className="relative px-6 sm:px-10 lg:px-16 py-28 sm:py-36 lg:py-44 overflow-hidden">
        {/* Decorative number */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-8 sm:-bottom-16 right-0 font-[Georgia,'Times_New_Roman',serif] text-[35vw] leading-[0.8] font-bold select-none"
          style={{ color: "var(--terracotta)", opacity: 0.08 }}
        >
          28
        </span>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--smoke)] mb-6">
            Passons à table
          </p>
          <h2 className="font-[Georgia,'Times_New_Roman',serif] text-6xl sm:text-7xl lg:text-9xl leading-[0.9] tracking-[-0.03em]">
            Parlons de
            <br />
            <span style={{ color: "var(--terracotta)" }}>votre événement</span>
          </h2>
          <p className="mt-8 sm:mt-10 max-w-xl mx-auto text-lg sm:text-xl leading-relaxed text-[var(--smoke)]">
            
            Un mariage, un anniversaire, une fête d&apos;entreprise — ou simplement l&apos;envie
            de se retrouver. Écrivez-moi, on discute de votre projet et je vous prépare
            un devis.
          </p>

          <div className="mt-12 sm:mt-14 flex flex-col items-center gap-6">
            <a
              href="/auth"
              className="group inline-flex items-center gap-3 bg-[var(--terracotta)] text-[var(--cream)] px-8 sm:px-10 py-4 sm:py-5 rounded-full text-lg font-medium hover:bg-[var(--ink)] transition-colors duration-300"
            >
              Demander un devis
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </a>
            <p className="text-sm text-[var(--smoke)]">
              Ou écrivez directement — je réponds avec plaisir.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

function PrestationCard({ prestation, index }: { prestation: Prestation; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const prefersReduced = useReducedMotion();

  const Icon = prestation.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative p-6 sm:p-8 lg:p-10 rounded-sm transition-colors duration-500 hover:bg-[var(--ink)] ${prestation.span} min-h-[220px] sm:min-h-[260px] flex flex-col justify-between`}
      style={{ border: "1px solid var(--terracotta)" }}
    >
      <div className="flex items-start justify-between">
        <span
          className="font-[Georgia,'Times_New_Roman',serif] text-2xl sm:text-3xl font-bold transition-colors duration-500 group-hover:text-[var(--amber)]"
          style={{ color: "var(--terracotta)" }}
        >
          {prestation.num}
        </span>
        <Icon
          className="w-7 h-7 sm:w-8 sm:h-8 transition-colors duration-500 group-hover:text-[var(--cream)]"
          style={{ color: "var(--terracotta)" }}
        />
      </div>

      <div className="mt-8">
        <h3 className="font-[Georgia,'Times_New_Roman',serif] text-2xl sm:text-3xl lg:text-4xl leading-tight tracking-[-0.01em] mb-3 transition-colors duration-500 group-hover:text-[var(--cream)]">
          {prestation.title}
        </h3>
        <p className="text-sm sm:text-base leading-relaxed transition-colors duration-500 group-hover:text-[var(--cream)] group-hover:opacity-80 text-[var(--ink)] opacity-80">
          {prestation.desc}
        </p>
      </div>
    </motion.div>
  );
}

function TimelineStep({ step, index }: { step: Step; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: prefersReduced ? 0 : -30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex items-start gap-6 sm:gap-12 pb-16 sm:pb-24 last:pb-0"
    >
      {/* Giant number */}
      <div className="relative flex-shrink-0">
        <span
          className="font-[Georgia,'Times_New_Roman',serif] text-6xl sm:text-8xl lg:text-9xl leading-none font-bold"
          style={{ color: "var(--terracotta)" }}
        >
          {step.age}
        </span>
        {/* Dot on the timeline */}
        <span
          className="absolute top-6 sm:top-8 -right-2 sm:-right-3 w-3 h-3 rounded-full ring-4 ring-[var(--cream)]"
          style={{ backgroundColor: "var(--amber)" }}
        />
      </div>

      {/* Text */}
      <div className="flex-1 pt-2 sm:pt-4">
        <p className="text-xs uppercase tracking-[0.25em] mb-3" style={{ color: "var(--olive)" }}>
          {step.label}
        </p>
        <p className="text-lg sm:text-xl leading-relaxed text-[var(--ink)] max-w-md">
          {step.text}
        </p>
      </div>
    </motion.div>
  );
}
