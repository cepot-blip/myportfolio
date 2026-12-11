import { ArrowUpRight, Check, Lock, Smartphone, Server } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { projects, type Project } from "@/data";

function Preview({ p, tall }: { p: Project; tall?: boolean }) {
  if (p.image && p.imageKind === "phone") {
    return (
      <div className={cn("relative flex justify-center overflow-hidden bg-muted/60 pt-6", tall ? "h-72 sm:h-80" : "h-56")}>
        <img
          src={p.image}
          alt={`${p.title} screenshot`}
          loading="lazy"
          className="h-[150%] w-auto rounded-t-[1.6rem] border-[6px] border-b-0 border-foreground/90 object-cover object-top shadow-xl transition-transform duration-500 group-hover:-translate-y-2"
        />
      </div>
    );
  }
  if (p.image) {
    return (
      <div className={cn("relative overflow-hidden bg-muted/60 px-5 pt-5", tall ? "h-72 sm:h-80" : "h-56")}>
        <img
          src={p.image}
          alt={`${p.title} screenshot`}
          loading="lazy"
          className="h-full w-full rounded-t-lg border border-b-0 border-border object-cover object-top shadow-lg transition-transform duration-500 group-hover:-translate-y-1"
        />
      </div>
    );
  }
  if (p.modules) {
    return (
      <div className="relative overflow-hidden bg-muted/60 p-5 sm:p-6">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {p.modules.map((m) => (
            <div key={m} className="rounded-lg border border-border bg-background/70 px-3 py-2.5 text-sm transition-colors group-hover:border-foreground/20">
              {m}
            </div>
          ))}
        </div>
      </div>
    );
  }
  const Icon = p.access === "App Store & Play Store" ? Smartphone : p.access === "On-premise" ? Server : Lock;
  return (
    <div className={cn("relative flex flex-col justify-between overflow-hidden bg-muted/60 p-5", tall ? "h-72 sm:h-80" : "h-56")}>
      <div
        aria-hidden
        className="absolute inset-y-0 right-0 w-1/2 opacity-[0.07] [background-image:repeating-linear-gradient(135deg,currentColor_0_2px,transparent_2px_14px)] [mask-image:linear-gradient(to_left,black,transparent)]"
      />
      <Icon className="size-6 text-muted-foreground" />
      <ul className="relative space-y-1.5 text-sm text-muted-foreground">
        {p.points.slice(0, 3).map((pt) => (
          <li key={pt} className="flex gap-2">
            <Check className="mt-0.5 size-4 shrink-0 text-foreground" />
            <span className="line-clamp-2">{pt}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProjectCard({ p, className }: { p: Project; className?: string }) {
  const body = (
    <>
      <Preview p={p} tall={p.featured} />
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold tracking-tight">{p.title}</h3>
          {p.url && <ArrowUpRight className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />}
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">{p.summary}</p>
        {p.featured && (
          <ul className="grid gap-1.5 text-sm text-muted-foreground sm:grid-cols-2">
            {p.points.map((pt) => (
              <li key={pt} className="flex gap-2">
                <Check className="mt-0.5 size-4 shrink-0 text-foreground" />
                {pt}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-2">
          {p.stack.map((s) => (
            <Badge key={s} variant="secondary" className="font-normal">
              {s}
            </Badge>
          ))}
          <span className="ml-auto text-xs text-muted-foreground">{p.access}</span>
        </div>
      </div>
    </>
  );

  const cls = cn(
    "group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-foreground/25",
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
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Selected work</h2>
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
