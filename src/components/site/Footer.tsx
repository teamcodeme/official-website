import { Link } from "@tanstack/react-router";
import { AtSign, Music2, MessageCircle, Share2 } from "lucide-react";
import logo from "@/assets/logo-teamcodeme.png";
import { contactDetails, socialLinks } from "@/data/contact";
import { services } from "@/data/services";
import { products } from "@/data/products";
import { GitHubIcon, LinkedInIcon } from "./shared/BrandIcons";

const footerSocials = [
  { icon: LinkedInIcon, label: "LinkedIn", href: socialLinks.linkedin },
  { icon: GitHubIcon, label: "GitHub", href: socialLinks.github },
  { icon: AtSign, label: "Instagram", href: socialLinks.instagram },
  { icon: MessageCircle, label: "WhatsApp", href: socialLinks.whatsapp },
  { icon: Share2, label: "Facebook", href: socialLinks.facebook },
  { icon: Music2, label: "TikTok", href: socialLinks.tiktok },
];

export function Footer() {
  return (
    <footer className="relative border-t border-border pt-16">
      <div className="mx-auto max-w-7xl px-4 pb-10 sm:px-6">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="sm:col-span-2">
            <div className="flex items-center gap-2">
              <img src={logo} alt="Team CodeMe" className="h-9 w-9 rounded-lg object-cover" />
              <span className="font-display text-lg font-bold">
                Team<span className="text-gradient-brand">CodeMe</span>
              </span>
            </div>
            <p className="mt-4 max-w-md text-sm text-muted-foreground">
              Team CodeMe is a Sri Lankan software development and digital solutions company helping
              startups, SMEs and growing organisations modernise, automate and grow.
            </p>
            <div className="mt-6 flex gap-2">
              {footerSocials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open Team CodeMe ${label}`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface/60 text-muted-foreground transition-colors hover:border-brand-cyan/40 hover:text-brand-cyan"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold">Services</h4>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {services.map((sv) => (
                <li key={sv.slug}>
                  <Link
                    to="/services/$slug"
                    params={{ slug: sv.slug }}
                    className="hover:text-foreground"
                  >
                    {sv.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold">Products</h4>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {products.map((pr) => (
                <li key={pr.slug}>
                  <Link
                    to="/products/$slug"
                    params={{ slug: pr.slug }}
                    className="hover:text-foreground"
                  >
                    {pr.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold">Quick links</h4>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {[
                ["Home", "/#home"],
                ["Services", "/#services"],
                ["Packages", "/#packages"],
                ["Products", "/#projects"],
                ["Team", "/#team"],
                ["Process", "/#process"],
                ["About", "/#about"],
                ["Contact", "/#contact"],
              ].map(([l, h]) => (
                <li key={l}>
                  <a href={h} className="hover:text-foreground">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-6 text-xs text-muted-foreground">
              <div className="break-words">{contactDetails.email}</div>
              {contactDetails.phones.map((phone) => (
                <div key={phone}>{phone}</div>
              ))}
              <div className="mt-2">{contactDetails.location}</div>
              <div>{contactDetails.locationNote}</div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <div>© {new Date().getFullYear()} Team CodeMe. All rights reserved.</div>
          <div>Built with passion for businesses that want to grow.</div>
        </div>
      </div>
    </footer>
  );
}
