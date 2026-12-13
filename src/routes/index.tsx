import { createFileRoute } from "@tanstack/react-router";
import { AnimatedBackground } from "@/components/site/AnimatedBackground";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Services } from "@/components/site/Services";
import { DigitalSolutionPackages } from "@/components/site/DigitalSolutionPackages";
import { WhatWeBuild } from "@/components/site/WhatWeBuild";
import { WhyChooseUs } from "@/components/site/WhyChooseUs";
import { Process } from "@/components/site/Process";
import { Projects } from "@/components/site/Projects";
import { About } from "@/components/site/About";
import { TeamSection } from "@/components/site/TeamSection";
import { CTABanner } from "@/components/site/CTABanner";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL, socialMeta } from "@/data/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: SITE_TITLE },
      { name: "description", content: SITE_DESCRIPTION },
      {
        name: "keywords",
        content:
          "software development company Sri Lanka, website development services, custom web application development, digital marketing services, SEO-friendly websites, AI automation solutions, business automation systems, custom business software, CRM and ERP development, e-commerce development, startup technology solutions, Team CodeMe software company",
      },
      ...socialMeta(),
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Team CodeMe",
          url: SITE_URL,
          logo: `${SITE_URL}/icon-512.png`,
          email: "teamcodeme.lk@gmail.com",
          founder: [
            { "@type": "Person", name: "Mahdiya S" },
            { "@type": "Person", name: "Abdulla" },
          ],
          description:
            "Sri Lankan software development and digital solutions company delivering websites, custom web applications, business automation, AI tools, e-commerce, branding, SEO and digital marketing.",
          areaServed: "Worldwide",
          address: { "@type": "PostalAddress", addressCountry: "LK" },
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative min-h-screen overflow-x-clip">
      <AnimatedBackground />
      <Navbar />
      <Hero />
      <Services />
      <DigitalSolutionPackages />
      <WhatWeBuild />
      <WhyChooseUs />
      <Process />
      <Projects />
      <About />
      <TeamSection />
      <CTABanner />
      <Contact />
      <Footer />
    </main>
  );
}
