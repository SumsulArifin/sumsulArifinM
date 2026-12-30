"use client";
import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects, type Category } from "@/data/content";

const filters: ("All" | Category)[] = ["All", "Business", "Marketing", "Technology"];

export function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const shown = projects.filter((p) => filter === "All" || p.categories.includes(filter));
  return (
    <>
      <div role="group" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f}
            className="btn btn-ghost aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-on-accent">
            {f}
          </button>
        ))}
      </div>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <li key={p.name} className="card group flex animate-rise flex-col overflow-hidden">
            <div className="relative aspect-[16/9] overflow-hidden border-b border-line" aria-hidden="true">
              {p.image ? (
                <Image src={p.image} alt="" fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
              ) : (
                <div className="thumb grid size-full place-items-center font-display text-5xl font-extrabold text-accent transition duration-500 group-hover:scale-110">
                  {p.name.split(/[^A-Za-z]+/).filter((w) => w && w !== "and").slice(0, 2).map((w) => w[0]).join("")}
                </div>
              )}
            </div>
            <div className="flex flex-1 flex-col gap-3 p-5">
              <h3 className="text-lg font-semibold">{p.name}</h3>
              <p className="text-xs font-semibold text-accent">{p.categories.join(" · ")}</p>
              <p className="text-sm text-muted">{p.text}</p>
              <ul className="mt-auto flex flex-wrap gap-1.5">{p.stack.map((s) => <li key={s} className="chip">{s}</li>)}</ul>
              {(p.live || p.repo) && (
                <div className="flex gap-4 text-sm font-medium text-accent">
                  {p.live && <a href={p.live} target="_blank" rel="noreferrer">Live Demo <ArrowUpRight className="inline size-4" aria-hidden /></a>}
                  {p.repo && <a href={p.repo} target="_blank" rel="noreferrer">GitHub Repository <ArrowUpRight className="inline size-4" aria-hidden /></a>}
                </div>
              )}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
