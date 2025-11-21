// app/components/HeroSection.tsx
"use client";

import React from "react";
import { LuBrainCircuit } from "react-icons/lu";
type QuestionId = "fit" | "skills" | "cases" | "workflow";

interface Question {
  id: QuestionId;
  title: string;
  subtitle?: string;
}

interface HeroSectionProps {
  onQuestionClick?: (id: QuestionId) => void;
}

const QUESTIONS: Question[] = [
  {
    id: "fit",
    title: "¿Cómo podría encajar Juan en mi equipo?",
    subtitle: "Roles, seniority y tipo de impacto que puede aportar.",
  },
  {
    id: "skills",
    title: "¿Qué stack y habilidades técnicas domina?",
    subtitle: "React, Next.js, Node.js, Python, IA aplicada y más.",
  },
  {
    id: "cases",
    title: "¿Qué proyectos y casos reales ha construido?",
    subtitle: "Productos, integraciones con IA y soluciones escalables.",
  },
  {
    id: "workflow",
    title: "¿Cómo trabaja, colabora y toma decisiones técnicas?",
    subtitle: "Forma de trabajo, calidad, comunicación y ownership.",
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onQuestionClick,
}) => {
  return (
    <section className="min-h-screen bg-[#212121] text-neutral-100 flex items-center justify-center px-4">
      <div className="w-full max-w-5xl mx-auto text-center">
        {/* Icono */}
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-neutral-700 bg-neutral-900/60">
          <LuBrainCircuit className="h-8 w-8 text-neutral-400" />
        </div>

        {/* Badges arriba del título */}
        <div className="mb-3 flex flex-wrap items-center justify-center gap-2 text-xs text-neutral-300">
          <span className="rounded-full border border-neutral-700 bg-neutral-900/70 px-3 py-1">
            Pensado para recruiters & hiring managers
          </span>
          <span className="rounded-full border border-neutral-700 bg-neutral-900/70 px-3 py-1">
            Disponible 24/7 como extensión de mi perfil
          </span>
        </div>

        {/* Título */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
        Asistente de Sebastián
        </h1>

        {/* Subtítulo autor */}
        <p className="mt-4 text-sm text-neutral-400">
          Full-stack developer & IA — esta es mi versión asistente para que
          puedas entender rápido cómo pienso, qué construyo y qué valor puedo
          aportar a tu equipo.
        </p>

        {/* Pequeña línea extra para recalcar valor a recruiters */}
        <p className="mt-3 text-xs sm:text-sm text-neutral-500 max-w-2xl mx-auto">
          En lugar de leer un CV estático, puedes hacerme preguntas y explorar
          mi experiencia técnica, proyectos con IA y forma de trabajo de manera
          interactiva.
        </p>

        {/* Botones / tarjetas de preguntas */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {QUESTIONS.map((q) => (
            <button
              key={q.id}
              type="button"
              onClick={() => onQuestionClick?.(q.id)}
              className="group rounded-3xl border border-neutral-800 bg-neutral-900/40 px-6 py-5 text-left transition 
                         hover:border-neutral-500 hover:bg-neutral-900/80 hover:-translate-y-0.5 focus-visible:outline-none 
                         focus-visible:ring-2 focus-visible:ring-neutral-500/70"
            >
              <span className="block text-sm sm:text-base font-medium text-neutral-100">
                {q.title}
              </span>
              {q.subtitle && (
                <span className="mt-1 block text-xs text-neutral-400">
                  {q.subtitle}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
