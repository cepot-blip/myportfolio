import { GraduationCap } from "lucide-react";
import { education, jobs } from "@/data";

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-16 border-y border-border/60 bg-muted/30">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_2fr]">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">Experience</h2>
          <p className="mt-4 text-muted-foreground">
            Seven years of backend and full stack work, from REST APIs for startups to owning a SaaS platform end-to-end.
          </p>
          <div className="mt-8 space-y-4">
            {education.map((e) => (
              <div key={e.school} className="flex gap-3">
                <GraduationCap className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                <div>
                  <p className="font-medium">{e.school}</p>
                  <p className="text-sm text-muted-foreground">
                    {e.degree} · {e.period}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <ol className="relative space-y-10 border-l border-border pl-6 sm:pl-8">
          {jobs.map((j, i) => (
            <li key={j.company} className="relative">
              <span
                className={`absolute top-1.5 -left-[29px] size-2.5 rounded-full ring-4 ring-background sm:-left-[37px] ${i === 0 ? "bg-foreground" : "bg-muted-foreground/50"}`}
              />
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="text-lg font-medium tracking-tight">
                  {j.role} <span className="font-normal text-muted-foreground">at {j.company}</span>
                </h3>
                <span className="shrink-0 font-mono text-xs text-muted-foreground tabular-nums">{j.period}</span>
              </div>
              <p className="text-sm text-muted-foreground">{j.place}</p>
              <ul className="mt-3 space-y-1.5 text-[0.95rem] leading-relaxed">
                {j.points.map((pt) => (
                  <li key={pt} className="flex gap-2 text-muted-foreground">
                    <span className="mt-2.5 size-1 shrink-0 rounded-full bg-muted-foreground" />
                    {pt}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
