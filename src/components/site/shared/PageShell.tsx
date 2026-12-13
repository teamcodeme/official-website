import type { ReactNode } from "react";
import { AnimatedBackground } from "../AnimatedBackground";
import { Navbar } from "../Navbar";
import { Footer } from "../Footer";

/** Layout for inner pages: same background, navigation and footer as the home page. */
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <main className="relative min-h-screen overflow-x-clip">
      <AnimatedBackground />
      <Navbar />
      <div className="pt-28 sm:pt-32">{children}</div>
      <Footer />
    </main>
  );
}
