import {
  SiExpress,
  SiFirebase,
  SiFlutter,
  SiGithubactions,
  SiGo,
  SiJest,
  SiLinux,
  SiMysql,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiRedis,
  SiSocketdotio,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import LogoLoop from "@/components/reactbits/LogoLoop";
import { skillGroups } from "@/data";

const logos = [
  { node: <SiTypescript />, title: "TypeScript" },
  { node: <SiReact />, title: "React" },
  { node: <SiNextdotjs />, title: "Next.js" },
  { node: <SiNodedotjs />, title: "Node.js" },
  { node: <SiExpress />, title: "Express" },
  { node: <SiPostgresql />, title: "PostgreSQL" },
  { node: <SiMysql />, title: "MySQL" },
  { node: <SiPrisma />, title: "Prisma" },
  { node: <SiRedis />, title: "Redis" },
  { node: <SiSocketdotio />, title: "Socket.io" },
  { node: <SiTailwindcss />, title: "Tailwind CSS" },
  { node: <SiFirebase />, title: "Firebase" },
  { node: <SiFlutter />, title: "Flutter" },
  { node: <SiGo />, title: "Go" },
  { node: <SiJest />, title: "Jest" },
  { node: <SiGithubactions />, title: "GitHub Actions" },
  { node: <SiNginx />, title: "Nginx" },
  { node: <SiLinux />, title: "Linux" },
];

export function Stack() {
  return (
    <section id="stack" className="scroll-mt-16 py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_2fr] lg:gap-12">
        <div>
          <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">Stack</h2>
          <p className="mt-4 max-w-sm text-muted-foreground">Tools I use every day to ship and run production software.</p>
        </div>

        <dl className="divide-y divide-border border-y border-border">
          {skillGroups.map((g) => (
            <div key={g.title} className="grid gap-1 py-4 sm:grid-cols-[112px_1fr] sm:gap-6">
              <dt className="font-mono text-sm text-muted-foreground">{g.title.toLowerCase()}</dt>
              <dd className="text-sm leading-relaxed">{g.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-16 text-muted-foreground/70">
        <LogoLoop logos={logos} speed={40} logoHeight={28} gap={56} pauseOnHover fadeOut ariaLabel="Technologies" />
      </div>
    </section>
  );
}
