"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { categoryLabel, type Project } from "@/data/projects";
import Media from "./ui/Media";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  index?: number;
  ratio?: string;
  className?: string;
  sizes?: string;
}

/** Editorial project tile with cinematic hover (image scale + veil + title slide). */
export default function ProjectCard({ project, index = 0, ratio = "4/5", className, sizes }: ProjectCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.9, delay: (index % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className={cn("group", className)}
    >
      <Link href={`/projects/${project.slug}`} className="block" aria-label={`View project: ${project.title}`}>
        <div className="relative overflow-hidden">
          <div className="transition-transform duration-[1200ms] ease-expo group-hover:scale-[1.04]">
            <Media
              src={project.cover}
              alt={`${project.title} cover`}
              label={project.placeholder ? "Project cover" : undefined}
              hint={project.placeholder ? `/public/images/projects/${project.slug}/cover.jpg` : undefined}
              ratio={ratio}
              sizes={sizes}
            />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-700 group-hover:bg-black/35" />
          <div className="absolute right-4 top-4 grid h-12 w-12 scale-50 place-items-center rounded-full bg-white text-black opacity-0 transition-all duration-500 ease-expo group-hover:scale-100 group-hover:opacity-100">
            <ArrowUpRight className="h-5 w-5" />
          </div>
          {project.placeholder && (
            <span className="absolute left-4 top-4 rounded-full border border-graphite bg-black/60 px-3 py-1 font-display text-[10px] uppercase tracking-[0.2em] text-mist backdrop-blur">
              Empty slot
            </span>
          )}
        </div>
        <div className="mt-5 flex items-start justify-between gap-6 border-t border-graphite pt-4">
          <div className="min-w-0">
            <h3 className="truncate text-lg font-medium transition-transform duration-500 ease-expo group-hover:translate-x-1 md:text-xl">
              {project.title}
            </h3>
            <p className="mt-1 text-[13px] text-ash">{categoryLabel(project.categories[0])}</p>
            <p className="mt-3 line-clamp-2 max-w-md text-[13px] leading-relaxed text-mist/80">{project.description}</p>
            <span className="mt-4 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-white">
              View Project
              <span className="h-px w-6 bg-white transition-all duration-500 ease-expo group-hover:w-10" />
            </span>
          </div>
          <span className="shrink-0 font-display text-[12px] tracking-widest text-mist">{project.year || "YYYY"}</span>
        </div>
      </Link>
    </motion.article>
  );
}
