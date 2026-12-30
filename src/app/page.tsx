import Image from "next/image";
import { ArrowUpRight, Code2, Gauge, Megaphone, Network, Package, Plus, Target, TrendingUp } from "lucide-react";
import { about, education, experience, expertise, profile, skills, tags } from "@/data/content";
import { ContactForm } from "@/components/ContactForm";
import { Projects } from "@/components/Projects";

const icons = { megaphone: Megaphone, trending: TrendingUp, target: Target, package: Package, network: Network, gauge: Gauge, code: Code2 };

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-20 lg:py-28">
      <div className="wrap">
        <div data-reveal className="mb-12 max-w-3xl">
          <h2 id={`${id}-title`} className="text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">{title}</h2>
        </div>
        {children}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main id="main">
      <section id="home" aria-label="Introduction" className="hero relative overflow-hidden">
        <div className="wrap grid items-center gap-12 py-14 lg:grid-cols-[1.15fr_1fr] lg:py-24">
          <div className="stagger">
            <h1 className="text-[clamp(2.5rem,5vw,4.25rem)] font-extrabold leading-[1.04]">{profile.headline.replace(" Technology.", "")} <span className="mark">Technology.</span></h1>
            <p className="mt-6 max-w-xl text-sm font-semibold text-accent">{profile.identity}</p>
            <p className="mt-4 max-w-xl text-lg">{profile.subheadline}</p>
            <p className="mt-3 max-w-xl text-muted">{profile.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#expertise" data-magnetic className="btn btn-primary">Explore My Expertise</a>
              <a href="#projects" data-magnetic className="btn btn-ghost">View My Projects</a>
              <a href="#contact" data-magnetic className="btn btn-ghost">Let&apos;s Connect <ArrowUpRight className="size-4" aria-hidden /></a>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md">
            <div className="parallax overflow-hidden rounded-3xl border border-line shadow-2xl">
              <Image src="/images/portrait-studio.png" alt={`${profile.name} seated in a brown suit`} width={1122} height={1402} priority sizes="(min-width:1024px) 448px, 90vw" />
            </div>
            <ul aria-label="Focus areas" className="mt-4 flex flex-wrap justify-center gap-2 sm:mt-0">
              {tags.map((t, i) => <li key={t} className={`tag tag-${i}`} style={{ animationDelay: `${-i * 1.1}s` }}>{t}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <Section id="about" title="From markets and dealers to code and products.">
        <div className="grid gap-12 lg:grid-cols-[2fr_3fr]">
          <div data-reveal className="self-start overflow-hidden rounded-3xl border border-line lg:sticky lg:top-24">
            <Image src="/images/portrait-outdoor.jpg" alt={`${profile.name} outdoors in a navy jacket`} width={719} height={960} sizes="(min-width:1024px) 40vw, 100vw" className="h-auto w-full" />
          </div>
          <ol className="timeline">
            {about.map((a) => (
              <li key={a.title} data-reveal>
                <h3 className="text-2xl font-semibold">{a.title}</h3>
                <p className="mt-2 text-muted">{a.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section id="expertise" title="Seven disciplines, one commercial view.">
        <div className="grid grid-flow-dense items-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {expertise.map((e, i) => {
            const Icon = icons[e.icon as keyof typeof icons];
            return (
              <details key={e.title} name="expertise" data-reveal className={`card group p-6 ${i === 0 ? "feature lg:col-span-2" : ""} ${i === expertise.length - 1 ? "sm:col-span-2" : ""}`}>
                <summary className="cursor-pointer list-none">
                  <span className="flex items-start justify-between">
                    <span className="grid size-12 place-items-center rounded-xl border border-line text-accent"><Icon className="size-6" aria-hidden /></span>
                    <Plus className="size-5 text-muted transition group-open:rotate-45" aria-hidden />
                  </span>
                  <h3 className="mt-6 text-xl font-semibold">{e.title}</h3>
                  <p className="mt-2 text-sm text-muted">{e.text}</p>
                  <p className="mt-4 text-sm text-accent">{e.skills.length} skills</p>
                </summary>
                <ul className="mt-4 flex flex-wrap gap-1.5">{e.skills.map((s) => <li key={s} className="chip">{s}</li>)}</ul>
              </details>
            );
          })}
        </div>
      </Section>

      <Section id="experience" title="A career built across business and technology.">
        <ol className="timeline max-w-3xl">
          {experience.map((x) => (
            <li key={x.company} data-reveal>
              <article className="card p-6">
                <h3 className="text-2xl font-semibold">{x.company}</h3>
                <p className="font-medium">{x.role}</p>
                {x.period && <p className="mt-1 text-sm font-semibold text-accent">{x.period}</p>}
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted">{x.duties.map((d) => <li key={d}>{d}</li>)}</ul>
                <ul aria-label="Skills gained" className="mt-4 flex flex-wrap gap-1.5">{x.skills.map((s) => <li key={s} className="chip">{s}</li>)}</ul>
              </article>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="projects" title="Commercial work and software shipped.">
        <Projects />
      </Section>

      <Section id="skills" title="The toolkit.">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Object.entries(skills).map(([group, list]) => (
            <div key={group} data-reveal className="card p-5">
              <h3 className="mb-4 flex items-center gap-2 font-semibold"><span className="pulse" aria-hidden />{group}</h3>
              <ul className="flex flex-wrap gap-1.5">{list.map((s) => <li key={s} className="chip">{s}</li>)}</ul>
            </div>
          ))}
        </div>
        <h3 data-reveal className="mb-8 mt-20 text-3xl font-bold">Education &amp; training</h3>
        <ol className="timeline max-w-3xl">
          {education.map((e) => (
            <li key={e.title} data-reveal>
              <h4 className="font-semibold">{e.title}</h4>
              <p className="text-sm text-muted">{e.org}{e.period && ` · ${e.period}`}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="contact" title="Let's build something that grows.">
        <div className="grid gap-10 lg:grid-cols-2">
          <div data-reveal>
            <p className="max-w-md text-muted">{profile.vision}</p>
            <div className="mt-8 flex items-center gap-4">
              <Image src="/images/portrait-formal.jpg" alt="" width={461} height={579} sizes="80px" className="size-20 rounded-full object-cover object-top" />
              <div><p className="font-semibold">{profile.name}</p><p className="text-sm text-muted">Business &amp; Technology Professional</p></div>
            </div>
            <dl className="mt-8 grid gap-3 text-sm">
              {([["Email", profile.email, `mailto:${profile.email}`], ["Phone", profile.phone, `tel:${profile.phone}`], ["Portfolio", profile.url, profile.url], ["GitHub", profile.github, profile.github], ["LinkedIn", profile.linkedin, profile.linkedin]] as const)
                .filter(([, v]) => v)
                .map(([k, v, href]) => (
                  <div key={k} className="flex gap-4"><dt className="w-20 shrink-0 text-muted">{k}</dt><dd className="min-w-0 break-words"><a href={href} className="nav-link">{v.replace("https://", "")}</a></dd></div>
                ))}
            </dl>
          </div>
          <div data-reveal><ContactForm /></div>
        </div>
      </Section>
    </main>
  );
}
