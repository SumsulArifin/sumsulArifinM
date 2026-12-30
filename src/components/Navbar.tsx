"use client";
import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X, Download } from "lucide-react";
import { nav, profile } from "@/data/content";

function toggleTheme() {
  const dark = document.documentElement.classList.toggle("dark");
  try { localStorage.theme = dark ? "dark" : "light"; } catch {}
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    // The section crossing a line 40% down the viewport is the active one.
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -59% 0px" },
    );
    nav.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  const links = nav.map((id) => (
    <li key={id}>
      <a href={`#${id}`} onClick={() => setOpen(false)} aria-current={active === id ? "location" : undefined} className="nav-link capitalize">
        {id}
      </a>
    </li>
  ));

  return (
    <header className="sticky top-0 z-50 px-3 pt-3" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <div className="progress" aria-hidden="true" />
      <div className="mx-auto max-w-[76rem] rounded-2xl border border-line bg-card/85 shadow-lg shadow-black/5 backdrop-blur-xl">
      <nav aria-label="Main" className="flex h-16 items-center justify-between gap-4 pl-4 pr-2.5">
        <a href="#home" className="font-display text-lg font-bold tracking-tight">{profile.name}</a>
        <ul className="hidden gap-6 text-sm font-medium lg:flex">{links}</ul>
        <div className="flex items-center gap-2">
          <a href="/documents/Sumsul-Arifin-CV.pdf" download className="btn btn-ghost hidden sm:inline-flex">
            <Download className="size-4" aria-hidden /> Download CV
          </a>
          <button onClick={toggleTheme} className="icon-btn" aria-label="Toggle light or dark theme">
            <Sun className="hidden size-5 dark:block" aria-hidden /><Moon className="size-5 dark:hidden" aria-hidden />
          </button>
          <button onClick={() => setOpen(!open)} className="icon-btn lg:hidden" aria-label="Menu" aria-expanded={open} aria-controls="mobile-menu">
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </nav>
      {open && (
        <ul id="mobile-menu" className="grid gap-1 border-t border-line px-4 py-3 lg:hidden [&_a]:block [&_a]:py-2.5">
          {links}
          <li className="sm:hidden"><a href="/documents/Sumsul-Arifin-CV.pdf" download>Download CV</a></li>
        </ul>
      )}
      </div>
    </header>
  );
}
