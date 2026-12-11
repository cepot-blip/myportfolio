import { ArrowRight, Download, MapPin } from "lucide-react";
import BlurText from "@/components/reactbits/BlurText";
import CountUp from "@/components/reactbits/CountUp";
import DotGrid from "@/components/reactbits/DotGrid";
import { PayrollRun } from "@/components/site/PayrollRun";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { profile, stats } from "@/data";

export function Hero({ theme }: { theme: "light" | "dark" }) {
  const dark = theme === "dark";

  return (
    <section id="top" className="relative overflow-hidden border-b border-border/60">
      <div className="pointer-events-auto absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]">
        <DotGrid
          key={theme}
          dotSize={2}
          gap={24}
          baseColor={dark ? "#1c1c1c" : "#e6e6e6"}
          activeColor={dark ? "#3a3a3a" : "#bdbdbd"}
          proximity={100}
          className="h-full w-full"
        />
      </div>

      <div className="pointer-events-none relative mx-auto flex min-h-[calc(100svh-56px)] max-w-6xl flex-col justify-center gap-12 px-4 py-16 sm:px-6 lg:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div>
            <div className="pointer-events-auto mb-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-live" /> Open to remote roles
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="size-4" strokeWidth={1.5} /> {profile.location}
              </span>
            </div>

            <BlurText
              text={profile.name}
              animateBy="words"
              direction="top"
              delay={120}
              className="text-5xl leading-[1.05] font-medium tracking-tight sm:text-6xl xl:text-7xl"
            />
            <p className="mt-4 text-xl tracking-tight text-muted-foreground sm:text-2xl">
              Full stack engineer building HR, payroll, and data systems
            </p>
            <p className="mt-6 max-w-xl leading-relaxed text-muted-foreground">{profile.summary}</p>

            <div className="pointer-events-auto mt-8 flex flex-wrap items-center gap-3">
              <a href="#work" className={cn(buttonVariants({ size: "lg" }), "h-10 px-4")}>
                See my work <ArrowRight className="size-4" />
              </a>
              <a href={profile.cv} download className={cn(buttonVariants({ size: "lg", variant: "outline" }), "h-10 px-4")}>
                <Download className="size-4" /> Resume
              </a>
            </div>
          </div>

          <div className="pointer-events-auto">
            <PayrollRun />
          </div>
        </div>

        <dl className="pointer-events-auto grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-background p-5">
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-3xl font-medium tracking-tight tabular-nums">
                <CountUp to={s.value} duration={1.2} />
                {s.suffix}
              </dd>
              <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
