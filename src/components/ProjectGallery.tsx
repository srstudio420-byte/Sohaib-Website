"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { projectFilters, projects, type ProjectCategory } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import { cn } from "@/lib/utils";

const ratios = ["4/5", "1/1", "3/4", "4/3", "4/5", "16/11"];

/** Filterable portfolio grid. The active filter is kept in the URL (?category=). */
export default function ProjectGallery() {
  const router = useRouter();
  const params = useSearchParams();
  const raw = params.get("category");
  const active = projectFilters.some((f) => f.id === raw) ? (raw as ProjectCategory) : "all";

  const visible = active === "all" ? projects : projects.filter((p) => p.categories.includes(active));
  const count = (id: string) => (id === "all" ? projects.length : projects.filter((p) => p.categories.includes(id as ProjectCategory)).length);

  const select = (id: string) => {
    const url = id === "all" ? "/projects" : `/projects?category=${id}`;
    router.replace(url, { scroll: false });
  };

  // distribute into 3 columns for a masonry feel on desktop
  const columns: (typeof visible)[] = [[], [], []];
  visible.forEach((p, i) => columns[i % 3].push(p));

  return (
    <LayoutGroup>
      <div
        role="tablist"
        aria-label="Filter projects"
        className="no-scrollbar -mx-5 mb-14 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0"
      >
        {projectFilters.map((f) => {
          const on = active === f.id;
          return (
            <button
              key={f.id}
              role="tab"
              type="button"
              aria-selected={on}
              onClick={() => select(f.id)}
              className={cn(
                "relative shrink-0 rounded-full border px-5 py-2.5 text-[13px] transition-colors duration-300",
                on ? "border-white text-black" : "border-graphite text-mist hover:border-ash hover:text-white",
              )}
            >
              {on && (
                <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-white" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
              )}
              <span className="relative">
                {f.label}
                <sup className="ml-1 font-display text-[9px] opacity-60">{count(f.id)}</sup>
              </span>
            </button>
          );
        })}
      </div>

      {visible.length === 0 ? (
        <p className="py-24 text-center text-mist">No projects in this category yet.</p>
      ) : (
        <>
          {/* mobile / tablet: simple grid */}
          <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:hidden">
            <AnimatePresence mode="popLayout">
              {visible.map((p, i) => (
                <ProjectCard key={p.slug} project={p} index={i} ratio={ratios[i % ratios.length]} sizes="(max-width: 640px) 100vw, 50vw" />
              ))}
            </AnimatePresence>
          </div>
          {/* desktop: 3-column masonry */}
          <div className="hidden gap-8 lg:grid lg:grid-cols-3">
            {columns.map((col, c) => (
              <div key={c} className={cn("flex flex-col gap-20", c === 1 && "pt-28", c === 2 && "pt-12")}>
                <AnimatePresence mode="popLayout">
                  {col.map((p, i) => (
                    <ProjectCard key={p.slug} project={p} index={c} ratio={ratios[(i * 3 + c) % ratios.length]} sizes="33vw" />
                  ))}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </>
      )}
    </LayoutGroup>
  );
}
