import { Contact } from "@/components/site/Contact";
import { Experience } from "@/components/site/Experience";
import { Hero } from "@/components/site/Hero";
import { Navbar } from "@/components/site/Navbar";
import { Stack } from "@/components/site/Stack";
import { Writing } from "@/components/site/Writing";
import { Work } from "@/components/site/Work";
import { useTheme } from "@/hooks/use-theme";

export default function App() {
  const { theme, toggle } = useTheme();
  return (
    <div className="min-h-svh bg-background text-foreground antialiased">
      <Navbar theme={theme} onToggleTheme={toggle} />
      <main>
        <Hero theme={theme} />
        <Work />
        <Experience />
        <Stack />
        <Writing />
        <Contact />
      </main>
    </div>
  );
}
