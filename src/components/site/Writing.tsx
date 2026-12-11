import { ArrowUpRight } from "lucide-react";
import { posts, profile } from "@/data";

export function Writing() {
  return (
    <section id="writing" className="scroll-mt-16 border-t border-border/60 py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_2fr] lg:gap-12">
        <div>
          <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">Writing</h2>
          <p className="mt-4 max-w-sm text-muted-foreground">Tutorials on Go, Node.js, and REST APIs, published on Medium.</p>
          <a
            href={profile.medium}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-1 text-sm underline-offset-4 transition-colors duration-150 hover:underline"
          >
            All posts on Medium <ArrowUpRight className="size-4" />
          </a>
        </div>

        <ul className="divide-y divide-border border-y border-border">
          {posts.map((p) => (
            <li key={p.url}>
              <a
                href={p.url}
                target="_blank"
                rel="noreferrer"
                className="group grid gap-1 py-4 sm:grid-cols-[112px_1fr_auto] sm:items-baseline sm:gap-6"
              >
                <span className="font-mono text-sm text-muted-foreground tabular-nums">{p.date}</span>
                <span className="text-sm leading-relaxed transition-colors duration-150 group-hover:text-foreground/70">
                  {p.title}
                  <span className="ml-2 font-mono text-xs text-muted-foreground">{p.lang}</span>
                </span>
                <ArrowUpRight className="hidden size-4 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:block" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
