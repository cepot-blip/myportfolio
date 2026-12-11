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
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Stack</h2>
        <p className="mt-4 max-w-xl text-muted-foreground">Tools I use every day to ship and run production software.</p>
      </div>

      <div className="mt-10 text-muted-foreground">
        <LogoLoop logos={logos} speed={60} logoHeight={36} gap={56} pauseOnHover scaleOnHover fadeOut ariaLabel="Technologies" />
      </div>

      <div className="mx-auto mt-12 max-w-6xl px-4 sm:px-6">
      <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g) => (
          <div key={g.title} className="bg-background p-6">
            <h3 className="font-semibold">{g.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{g.items.join(", ")}</p>
          </div>
        ))}
      </div>
      </div>
    </section>
  );
}
