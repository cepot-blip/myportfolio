import { ArrowUpRight, Check } from "lucide-react";
import { Payslip } from "@/components/site/Payslip";
import { cn } from "@/lib/utils";
import { projects, type Project } from "@/data";

const frame = "relative overflow-hidden border-b border-border bg-muted/50";

function Preview({ p }: { p: Project }) {
  if (p.featured) {
    return (
      <div className={cn(frame, "flex h-80 items-end justify-center px-6 pt-8")}>
        <Payslip />
      </div>
    );
  }
  if (p.image && p.imageKind === "phone") {
    return (
      <div className={cn(frame, "flex h-56 justify-center pt-6")}>
        <img
          src={p.image}
          alt={`${p.title} screenshot`}
          loading="lazy"
          className="h-[150%] w-auto rounded-t-[24px] border-[6px] border-b-0 border-foreground/90 object-cover object-top transition-transform duration-300 ease-out group-hover:-translate-y-1"
        />
      </div>
    );
  }
  if (p.image) {
    return (
      <div className={cn(frame, "h-56 px-5 pt-5")}>
        <img
          src={p.image}
          alt={`${p.title} screenshot`}
          loading="lazy"
          className="h-full w-full rounded-t-lg border border-b-0 border-border object-cover object-top transition-transform duration-300 ease-out group-hover:-translate-y-1"
        />
      </div>
    );
  }
  return (
    <div className={cn(frame, "flex h-56 flex-col justify-end p-5")}>
      <dl className="space-y-2 font-mono text-[13px]">
        {p.readout?.map(([k, v]) => (
          <div key={k} className="grid grid-cols-[112px_1fr] gap-3">
            <dt className="text-muted-foreground">{k}</dt>
            <dd className="text-foreground/90">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function ProjectCard({ p, className }: { p: Project; className?: string }) {
  const body = (
    <>
      <Preview p={p} />
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-medium tracking-tight">{p.title}</h3>
          {p.url && (
            <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-[transform,color] duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
          )}
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">{p.summary}</p>
        {p.featured && (
          <ul className="grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
            {p.points.map((pt) => (
              <li key={pt} className="flex gap-2">
                <Check className="mt-0.5 size-4 shrink-0 text-foreground" strokeWidth={1.5} />
                {pt}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-auto space-y-1 pt-2 font-mono text-xs text-muted-foreground">
          <p>{p.stack.join(" · ")}</p>
          <p className="flex items-center gap-2">
            {p.url && <span className="size-1.5 rounded-full bg-live" />}
            {p.access}
          </p>
        </div>
      </div>
    </>
  );

  const cls = cn(
    "group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors duration-150 hover:border-foreground/20",
    className,
  );

  return p.url ? (
    <a href={p.url} target="_blank" rel="noreferrer" className={cls}>
      {body}
    </a>
  ) : (
    <article className={cls}>{body}</article>
  );
}

export function Work() {
  const [featured, ...rest] = projects;
  return (
    <section id="work" className="mx-auto max-w-6xl scroll-mt-16 px-4 py-20 sm:px-6">
      <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">Selected work</h2>
        <p className="max-w-md text-muted-foreground">
          Production systems I designed and built, most of them as the only engineer. Internal apps link to their sign-in page.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <ProjectCard p={featured} className="md:col-span-2" />
        {rest.map((p, i) => (
          <ProjectCard key={p.title} p={p} className={i === rest.length - 1 ? "md:col-span-2" : undefined} />
        ))}
      </div>
    </section>
  );
}
