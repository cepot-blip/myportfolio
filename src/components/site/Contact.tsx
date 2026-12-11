import { ArrowUpRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedin, FaMedium, FaWhatsapp } from "react-icons/fa6";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { profile } from "@/data";

const channels = [
  { label: "LinkedIn", value: "mohamad-prihartono", href: profile.linkedin, icon: FaLinkedin },
  { label: "GitHub", value: "cepot-blip", href: profile.github, icon: FaGithub },
  { label: "Medium", value: "@prihartonomuhamad", href: profile.medium, icon: FaMedium },
  { label: "WhatsApp", value: "+62 896 4464 1134", href: profile.whatsapp, icon: FaWhatsapp },
];

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-16 border-t border-border/60">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:items-center">
        <div>
          <h2 className="text-4xl font-medium tracking-tight sm:text-5xl">Open to remote full stack roles</h2>
          <p className="mt-4 max-w-md text-muted-foreground">
            I reply to email within a day. LinkedIn, Medium, and WhatsApp work too.
          </p>
          <a href={`mailto:${profile.email}`} className={cn(buttonVariants({ size: "lg" }), "mt-8 h-11 max-w-full px-5")}>
            <Mail className="size-4" /> <span className="truncate">{profile.email}</span>
          </a>
        </div>
        <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border">
          {channels.map((c) => (
            <li key={c.label}>
              <a href={c.href} target="_blank" rel="noreferrer" className="group flex items-center gap-4 p-5 transition-colors hover:bg-muted/50 duration-150">
                <c.icon className="size-4 text-muted-foreground" />
                <div className="min-w-0 flex-1">
                  <p className="font-medium">{c.label}</p>
                  <p className="truncate text-sm text-muted-foreground">{c.value}</p>
                </div>
                <ArrowUpRight className="size-4 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <footer className="border-t border-border/60">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-sm text-muted-foreground sm:flex-row sm:justify-between sm:px-6">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>Built with React, shadcn/ui, and React Bits</span>
        </div>
      </footer>
    </section>
  );
}
