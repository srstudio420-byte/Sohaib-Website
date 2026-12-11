import { getTool, toolGroups } from "@/data/tools";
import Reveal from "./ui/Reveal";

/** Monochrome typographic tool marks, grouped by category (src/data/tools.ts). */
export default function ToolsGrid() {
  return (
    <div className="grid gap-px overflow-hidden border border-graphite bg-graphite sm:grid-cols-2 lg:grid-cols-4">
      {toolGroups.map((group, gi) => (
        <Reveal key={group.title} delay={gi * 0.06} className="flex flex-col bg-black p-6 md:p-8">
          <p className="eyebrow mb-10 flex justify-between">
            <span>{group.title}</span>
            <span className="text-ash">0{gi + 1}</span>
          </p>
          <ul className="mt-auto space-y-3">
            {group.tools.map((id) => {
              const t = getTool(id);
              return (
                <li
                  key={id}
                  className="group flex items-center gap-4 border-t border-graphite/70 pt-3 transition-colors"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[10px] border border-graphite font-display text-[17px] font-medium transition-all duration-500 ease-expo group-hover:border-white group-hover:bg-white group-hover:text-black">
                    {t.mark}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[15px] text-white">{t.name}</span>
                    <span className="block text-[12px] leading-snug text-ash">{t.use}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </Reveal>
      ))}
    </div>
  );
}
