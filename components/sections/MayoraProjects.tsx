"use client";

import Image from "next/image";
import { ShieldCheck, BriefcaseBusiness, ArrowUpRight } from "lucide-react";

import { getAllMayoraProjects } from "@/lib/projects";
import { MotionSection } from "../ui/MotionSection";
import { SectionHeader } from "../ui/SectionHeader";

export function MayoraProjectsSection() {
  const projects = getAllMayoraProjects();

  return (
    <MotionSection
      className="py-16 md:py-24 border-b border-border"
      delay={0.1}
    >
      {/* Section Header */}
      <div className="mb-12 md:mb-16">
        <SectionHeader title="Beyond the Portfolio." />

        <div className="mt-5 max-w-2xl">
          <p className="text-muted-foreground text-lg md:text-xl font-medium leading-relaxed">
            Enterprise applications I've helped build and maintain at{" "}
            <span className="font-bold text-[#D71920]">Mayora</span>, supporting
            procurement, purchasing, and supplier operations.
          </p>
        </div>

        {/* Professional Experience Indicator */}
        <div className="flex flex-wrap items-center gap-3 mt-6">
          <div className="inline-flex items-center gap-2 px-3 py-2 rounded-full border border-border bg-surface-muted/30">
            <BriefcaseBusiness className="w-4 h-4 text-muted-foreground" />
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Professional Experience
            </span>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-2 rounded-full border border-border bg-surface-muted/30">
            <ShieldCheck className="w-4 h-4 text-muted-foreground" />
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              NDA Protected
            </span>
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
        {projects.map((project, index) => (
          <article
            key={project.slug}
            className="
              group
              relative
              flex flex-col
              p-6 md:p-8
              rounded-3xl
              border border-border/60
              bg-surface-muted/20
              hover:bg-surface-muted/50
              hover:border-border
              transition-all duration-300
              shadow-sm hover:shadow-md
            "
          >
            {/* Card Header */}
            <div className="flex items-start justify-between gap-4 mb-7">
              <div className="flex flex-col gap-2">
                <span className="text-4xl md:text-5xl font-black tracking-tight text-foreground/15 group-hover:text-accent/50 transition-colors">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground">
                  {project.domain}
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <Image
                  src="/images/mayora-logo.png"
                  alt=""
                  aria-hidden="true"
                  width={24}
                  height={24}
                  className="w-5 h-5 object-contain"
                />
                <span className="text-sm font-bold text-[#D71920]">Mayora</span>
              </div>
            </div>

            {/* Project Title */}
            <div className="mb-6">
              <h3 className="text-xl md:text-2xl font-bold text-foreground leading-tight mb-2 group-hover:text-accent transition-colors">
                {project.title}
              </h3>

              <p className="text-sm md:text-base text-muted-foreground font-medium leading-relaxed">
                {project.tagline}
              </p>
            </div>

            {/* Overview */}
            <div className="mb-7">
              <h4 className="text-sm font-bold text-foreground mb-2">
                Overview
              </h4>

              <p className="text-sm text-muted-foreground leading-relaxed">
                {project.overview}
              </p>
            </div>

            {/* Responsibilities */}
            <div className="mb-7">
              <h4 className="text-sm font-bold text-foreground mb-3">
                My contributions
              </h4>

              <ul className="space-y-2.5">
                {project.responsibilities.map((responsibility, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-sm text-muted-foreground leading-relaxed"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 mt-2" />
                    <span>{responsibility}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Key Features */}
            <div className="mb-7">
              <h4 className="text-sm font-bold text-foreground mb-3">
                Key capabilities
              </h4>

              <div className="flex flex-wrap gap-2">
                {project.keyFeatures.map((feature, i) => (
                  <span
                    key={i}
                    className="
                      px-3 py-1.5
                      rounded-lg
                      bg-surface
                      border border-border/50
                      text-xs font-medium
                      text-muted-foreground
                    "
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>

            {/* Technologies */}
            <div className="mt-auto pt-6 border-t border-border/60">
              <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground mb-3">
                Technologies
              </h4>

              <div className="flex flex-wrap gap-2">
                {project.technologies.map((technology, i) => (
                  <span
                    key={i}
                    className="
                      px-3 py-1.5
                      rounded-full
                      border border-border
                      text-xs font-semibold
                      text-foreground
                      bg-background/50
                      group-hover:border-accent/30
                      transition-colors
                    "
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>

            {/* NDA Notice */}
            {project.confidentialityNote && (
              <div className="mt-6 flex items-start gap-2.5 p-3 rounded-xl bg-surface/70 border border-border/40">
                <ShieldCheck className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />

                <p className="text-xs text-muted-foreground leading-relaxed">
                  {project.confidentialityNote}
                </p>
              </div>
            )}
          </article>
        ))}
      </div>

      {/* Bottom Note */}
      <div className="mt-10 md:mt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3 max-w-xl">
          <ShieldCheck className="w-5 h-5 text-muted-foreground shrink-0 mt-0.5" />

          <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
            Project descriptions are shared at a high level. Screenshots,
            proprietary business data, and confidential implementation details
            are intentionally excluded.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground">
          Built with responsibility
          <ArrowUpRight className="w-4 h-4" />
        </div>
      </div>
    </MotionSection>
  );
}
