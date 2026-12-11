import { ArrowRight, Download, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import BlurText from "@/components/reactbits/BlurText";
import CountUp from "@/components/reactbits/CountUp";
import DotGrid from "@/components/reactbits/DotGrid";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { profile, stats } from "@/data";

export function Hero({ theme }: { theme: "light" | "dark" }) {
  const dark = theme === "dark";

  return (
    <section id="top" className="relative overflow-hidden border-b border-border/60">
      <div className="pointer-events-auto absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]">
        <DotGrid
          key={theme}
          dotSize={3}
          gap={22}
          baseColor={dark ? "#2a2a2a" : "#d9d9d9"}
          activeColor={dark ? "#ffffff" : "#111111"}
          proximity={110}
          className="h-full w-full"
        />
      </div>

      <div className="pointer-events-none relative mx-auto flex max-w-6xl flex-col px-4 pt-20 pb-14 sm:px-6 sm:pt-28 sm:pb-20">
        <div className="pointer-events-auto mb-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-emerald-500" /> Open to remote roles
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="size-3.5" /> {profile.location}
          </span>
        </div>

        <BlurText
          text={profile.name}
          animateBy="words"
          direction="top"
          delay={120}
          className="text-5xl leading-[1.05] font-medium tracking-tight sm:text-7xl lg:text-8xl"
        />
        <p className="mt-3 text-2xl font-medium tracking-tight text-muted-foreground sm:text-3xl">
          Full stack engineer building HR, payroll, and data systems
        </p>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{profile.summary}</p>

        <div className="pointer-events-auto mt-8 flex flex-wrap items-center gap-2 sm:gap-3">
          <a href="#work" className={cn(buttonVariants({ size: "lg" }), "h-10 px-4 sm:h-11 sm:px-5")}>
            See my work <ArrowRight className="size-4" />
          </a>
          <a href={profile.cv} download className={cn(buttonVariants({ size: "lg", variant: "outline" }), "h-10 px-4 sm:h-11 sm:px-5")}>
            <Download className="size-4" /> Resume
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className={cn(buttonVariants({ size: "icon-lg", variant: "ghost" }), "size-10 sm:size-11")}>
            <FaGithub className="size-5" />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className={cn(buttonVariants({ size: "icon-lg", variant: "ghost" }), "size-10 sm:size-11")}>
            <FaLinkedin className="size-5" />
          </a>
        </div>

        <dl className="pointer-events-auto mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-background/90 p-5 backdrop-blur-sm">
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-3xl font-medium tracking-tight tabular-nums sm:text-4xl">
                <CountUp to={s.value} duration={1.6} />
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
