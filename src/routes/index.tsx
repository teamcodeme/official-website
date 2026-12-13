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

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "Team CodeMe — Software Development & Digital Solutions Company in Sri Lanka",
      },
      {
        name: "description",
        content:
          "Team CodeMe is a Sri Lankan software development and digital solutions company building websites, custom web applications, business software, automation, AI tools, e-commerce and digital marketing for startups and SMEs.",
      },
      {
        name: "keywords",
        content:
          "software development company Sri Lanka, website development services, custom web application development, digital marketing services, SEO-friendly websites, AI automation solutions, business automation systems, custom business software, CRM and ERP development, e-commerce development, startup technology solutions, Team CodeMe software company",
      },
      { property: "og:title", content: "Team CodeMe — Software & Digital Solutions" },
      {
        property: "og:description",
        content:
          "Websites, custom software, automation, AI tools and digital growth services for startups and SMEs.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Team CodeMe",
          url: "https://www.teamcodeme.com",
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
