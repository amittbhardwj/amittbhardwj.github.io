"use client";

import { useEffect, useId, useRef, useState } from "react";
import { caseStudies, type CaseStudy } from "@/data/caseStudies";
import ArchitectureDiagram from "@/components/ArchitectureDiagram";

const badgeClass: Record<CaseStudy["badgeVariant"], string> = {
  purple: "badge badge-purple text-xs",
  blue: "badge badge-blue text-xs",
  green: "badge badge-green text-xs",
};

export default function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  const [activeStudy, setActiveStudy] = useState<CaseStudy | null>(null);
  const [showMermaid, setShowMermaid] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0, rootMargin: "0px 0px -40px 0px" }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  // Fallback light-dismiss for browsers without native <dialog closedby="any"> (e.g. Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const onClose = () => {
      dialog.returnValue = "";
      setActiveStudy(null);
      setShowMermaid(false);
    };
    dialog.addEventListener("close", onClose);

    if ("closedBy" in HTMLDialogElement.prototype) {
      return () => {
        dialog.removeEventListener("close", onClose);
      };
    }

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);

    return () => {
      dialog.removeEventListener("close", onClose);
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  const openStudy = (study: CaseStudy) => {
    setActiveStudy(study);
    setShowMermaid(false);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  return (
    <section id="projects" className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div ref={ref} className="section-animate">
          <div className="text-center mb-16">
            <span className="text-xs font-mono text-purple-400 tracking-widest uppercase mb-4 block">
              Forward Deployed Engineering · Proof of Work
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Projects &amp;{" "}
              <span className="gradient-text">Case Studies</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-base">
              Production-shaped AI agent systems built, red-teamed, and verified
              with automated test suites, live evals, and deterministic safety
              boundaries. Every metric below is directly verified from code and
              execution logs.
            </p>
          </div>

          {/* 3 FDE Case Studies */}
          <div className="space-y-8 mb-10">
            {caseStudies.map((study) => (
              <article
                key={study.id}
                className="glass rounded-2xl p-6 md:p-8 relative overflow-hidden group transition-all duration-300 hover:shadow-[0_0_60px_rgba(124,58,237,0.14)] hover:border-purple-500/35 border border-white/8"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div className="relative z-10">
                  {/* Top Header */}
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-5">
                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-purple-600/90 to-blue-600/90 flex items-center justify-center font-mono text-sm font-bold text-white shrink-0 shadow-[0_0_20px_rgba(124,58,237,0.3)]">
                        {study.number}
                      </div>
                      <div>
                        <h3 className="text-white font-bold text-xl md:text-2xl leading-snug mb-1">
                          {study.title}
                        </h3>
                        <p className="text-slate-400 text-sm leading-relaxed max-w-3xl">
                          {study.summary}
                        </p>
                      </div>
                    </div>
                    <span className={`${badgeClass[study.badgeVariant]} shrink-0 self-start`}>
                      {study.badge}
                    </span>
                  </div>

                  {/* Verified Metrics Strip */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
                    {study.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-xl bg-white/[0.03] border border-white/[0.06] px-4 py-3"
                      >
                        <p className="text-white font-bold text-lg font-mono tracking-tight">
                          {m.value}
                        </p>
                        <p className="text-slate-400 text-xs mt-0.5 leading-snug">
                          {m.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Problem + Safety Preview */}
                  <div className="grid md:grid-cols-2 gap-4 mb-6">
                    <div className="rounded-xl bg-white/[0.02] border border-white/5 p-4">
                      <p className="text-xs font-mono text-purple-400 uppercase tracking-wider mb-1.5">
                        Problem &amp; Customer Context
                      </p>
                      <p className="text-slate-400 text-xs leading-relaxed">
                        {study.problem}
                      </p>
                    </div>
                    <div className="rounded-xl bg-white/[0.02] border border-white/5 p-4">
                      <p className="text-xs font-mono text-blue-400 uppercase tracking-wider mb-1.5">
                        Safety, Eval &amp; Architecture Highlights
                      </p>
                      <ul className="space-y-1 text-slate-400 text-xs leading-relaxed">
                        {study.safetyAndEval.slice(0, 2).map((item) => (
                          <li key={item.label} className="flex gap-2">
                            <span className="text-purple-400 shrink-0">▸</span>
                            <span>
                              <strong className="text-slate-200">{item.label}:</strong>{" "}
                              {item.detail}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Footer Row: Tags + Actions */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-4 border-t border-white/5">
                    <div className="flex flex-wrap gap-2">
                      {study.tags.map((tag) => (
                        <span key={tag} className="badge badge-purple text-xs">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 shrink-0">
                      <button
                        type="button"
                        onClick={() => openStudy(study)}
                        className="btn-primary text-xs px-4 py-2.5"
                      >
                        Read Full Case Study →
                      </button>
                      <a
                        href={study.pdfHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary text-xs px-4 py-2.5 inline-flex items-center gap-1.5"
                      >
                        1-Page PDF ↗
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* OpenClaw — Additional Personal Project */}
          <div className="glass rounded-2xl p-6 md:p-8 relative overflow-hidden border border-white/8">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center text-lg">
                  🦞
                </div>
                <div>
                  <h3 className="text-white font-bold text-xl">OpenClaw</h3>
                  <p className="text-slate-500 text-sm">
                    Personal AI Agent Platform · Research &amp; Workflow Sandbox
                  </p>
                </div>
              </div>
              <span className="badge badge-green text-xs self-start">
                Personal Project
              </span>
            </div>

            <p className="text-slate-400 text-sm leading-relaxed mb-5 max-w-3xl">
              An earlier self-hosted personal AI agent platform built for
              research automation and multi-agent task coordination—handling web
              research, data collection, document synthesis, and autonomous
              workflow execution that informed the Hermes multi-agent fleet
              architecture above.
            </p>

            <div className="flex flex-wrap gap-2">
              {[
                "Python",
                "AI Agents",
                "LLM Integration",
                "Automation",
                "Research",
                "Self-Hosted",
              ].map((tag) => (
                <span key={tag} className="badge badge-blue text-xs">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Native Modal Dialog for Full Case Study Reader */}
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        className="case-study-dialog"
        {...({ closedby: "any" } as Record<string, string>)}
      >
        {activeStudy && (
          <>
            {/* Sticky Modal Header */}
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4 px-4 sm:px-6 py-4 sm:py-5 border-b border-white/10 bg-[#10101b] rounded-t-2xl shrink-0 min-w-0">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="text-xs font-mono text-purple-400 uppercase tracking-widest">
                    Case Study {activeStudy.number}
                  </span>
                  <span className={badgeClass[activeStudy.badgeVariant]}>
                    {activeStudy.badge}
                  </span>
                </div>
                <h1
                  id={titleId}
                  className="text-lg sm:text-xl md:text-2xl font-bold text-white leading-snug break-words"
                >
                  {activeStudy.title}
                </h1>
              </div>

              <div className="flex items-center gap-2 shrink-0 self-start">
                <a
                  href={activeStudy.pdfHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary text-xs px-3 py-2 inline-flex items-center gap-1 whitespace-nowrap"
                >
                  1-Page PDF ↗
                </a>
                <form method="dialog">
                  <button
                    type="submit"
                    autoFocus
                    aria-label="Close case study"
                    className="rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap"
                  >
                    ✕ Close
                  </button>
                </form>
              </div>
            </div>

            {/* Scrollable Modal Body */}
            <div className="overflow-y-auto overflow-x-hidden min-w-0 px-4 sm:px-6 py-5 sm:py-6 space-y-6">
              {/* Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {activeStudy.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl bg-white/[0.03] border border-purple-500/20 px-3.5 py-3"
                  >
                    <p className="text-white font-bold text-base font-mono">
                      {m.value}
                    </p>
                    <p className="text-slate-400 text-xs mt-0.5 leading-snug">
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Problem & Customer Context */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="rounded-xl bg-white/[0.02] border border-white/8 p-4">
                  <h2 className="text-xs font-mono text-purple-400 uppercase tracking-widest mb-2">
                    1. Problem
                  </h2>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    {activeStudy.problem}
                  </p>
                </div>
                <div className="rounded-xl bg-white/[0.02] border border-white/8 p-4">
                  <h2 className="text-xs font-mono text-blue-400 uppercase tracking-widest mb-2">
                    2. Customer Context
                  </h2>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    {activeStudy.customerContext}
                  </p>
                </div>
              </div>

              {/* Architecture Diagram + Mermaid Source Toggle */}
              <div className="rounded-xl bg-white/[0.02] border border-white/10 p-4 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <h2 className="text-xs font-mono text-purple-400 uppercase tracking-widest">
                    3. System Architecture
                  </h2>
                  <button
                    type="button"
                    onClick={() => setShowMermaid((prev) => !prev)}
                    className="text-xs font-mono text-slate-400 hover:text-purple-300 border border-white/10 rounded-md px-2.5 py-1 transition-colors"
                  >
                    {showMermaid ? "Hide Mermaid Source" : "View Mermaid Source"}
                  </button>
                </div>
                <div className="rounded-lg bg-[#090910] border border-white/5 p-3 overflow-x-auto">
                  <ArchitectureDiagram id={activeStudy.id} />
                </div>
                {showMermaid && (
                  <pre className="mt-3 p-3 rounded-lg bg-black/50 border border-white/10 text-xs font-mono text-slate-300 overflow-x-auto max-w-full leading-relaxed">
                    <code>{activeStudy.mermaid}</code>
                  </pre>
                )}
              </div>

              {/* What Was Built & Safety/Eval */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="rounded-xl bg-white/[0.02] border border-white/8 p-4">
                  <h2 className="text-xs font-mono text-purple-400 uppercase tracking-widest mb-3">
                    4. What Was Built
                  </h2>
                  <ul className="space-y-2.5 text-sm text-slate-300">
                    {activeStudy.whatWasBuilt.map((item) => (
                      <li key={item.label} className="leading-relaxed">
                        <strong className="text-white">{item.label}:</strong>{" "}
                        {item.detail}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl bg-white/[0.02] border border-white/8 p-4">
                  <h2 className="text-xs font-mono text-blue-400 uppercase tracking-widest mb-3">
                    5. Safety, Compliance &amp; Eval Approach
                  </h2>
                  <ul className="space-y-2.5 text-sm text-slate-300">
                    {activeStudy.safetyAndEval.map((item) => (
                      <li key={item.label} className="leading-relaxed">
                        <strong className="text-white">{item.label}:</strong>{" "}
                        {item.detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Verified Results Table */}
              <div className="rounded-xl bg-white/[0.02] border border-white/8 p-4 min-w-0">
                <h2 className="text-xs font-mono text-emerald-400 uppercase tracking-widest mb-3">
                  6. Verified Results
                </h2>
                <div className="overflow-x-auto max-w-full">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-white/10 text-slate-400">
                        <th className="py-2 pr-4 font-semibold">Scope</th>
                        <th className="py-2 pr-4 font-semibold">Verified Outcome</th>
                        <th className="py-2 font-semibold">Evidence / Detail</th>
                      </tr>
                    </thead>
                    <tbody>
                      {activeStudy.results.map((row) => (
                        <tr
                          key={row.item}
                          className={
                            row.highlight
                              ? "border-t border-purple-500/30 bg-purple-500/10 text-white font-semibold"
                              : "border-b border-white/5 text-slate-300"
                          }
                        >
                          <td className="py-2.5 pr-4 whitespace-nowrap">{row.item}</td>
                          <td className="py-2.5 pr-4 font-mono whitespace-nowrap">
                            {row.metric}
                          </td>
                          <td className="py-2.5">{row.detail}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-slate-500 mt-3">
                  {activeStudy.resultsNote}
                </p>
              </div>

              {/* Lessons Learned */}
              <div>
                <h2 className="text-xs font-mono text-purple-400 uppercase tracking-widest mb-3">
                  7. Engineering Lessons
                </h2>
                <div className="grid sm:grid-cols-3 gap-3">
                  {activeStudy.lessons.map((lesson) => (
                    <div
                      key={lesson.title}
                      className="rounded-xl bg-white/[0.03] border border-white/8 border-l-2 border-l-blue-500 p-4"
                    >
                      <h3 className="text-white font-semibold text-sm mb-1.5">
                        {lesson.title}
                      </h3>
                      <p className="text-slate-400 text-xs leading-relaxed">
                        {lesson.body}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
