import { Link } from "react-router-dom";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import GooglePreferredSourceBtn from "@/components/common/GooglePreferredSourceBtn";
import saaslineupBadge from "@/assets/saaslineup-badge.svg.asset.json";
import twelveToolsBadge from "@/assets/twelve-tools-badge.svg.asset.json";
import shipOrSleepBadge from "@/assets/shiporsleep-badge.svg.asset.json";

const cols = [
  {
    title: "Platform",
    links: [
      { label: "AI Medical Imaging", href: "#solutions" },
      { label: "WhatsApp Automation", href: "#solutions" },
      { label: "AI Voice Agents", href: "#solutions" },
      { label: "EMR Integrations", href: "#solutions" },
      { label: "Case study", href: "#case" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about-us" },
      { label: "Pricing", href: "/pricing" },
      { label: "Contact Us", href: "/#contact" },
      { label: "Careers", href: "#careers" },
    ],
  },
  {
    title: "App",
    links: [
      { label: "Download App", href: "/download" },
      { label: "Help Center", href: "#help" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Service", href: "/terms-of-service" },
      { label: "Delete Account", href: "/delete-account" },
    ],
  },
];

export default function LandingFooter() {
  const handleFooterLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.includes("#")) {
      const [path, hash] = href.split("#");
      const targetPath = path || "/";
      if (window.location.pathname === targetPath) {
        e.preventDefault();
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          window.history.pushState(null, "", href);
        }
      }
    }
  };

  return (
    <footer className="border-t border-white/[0.06]">
      <div className="container py-16">
        <div className="grid md:grid-cols-6 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <img src="/curezy logo.png" alt="Curezy" className="h-8 w-auto object-contain" />
              <span className="font-display font-semibold text-lg text-white">Curezy</span>
            </div>
            <p className="text-sm text-white/50 max-w-xs leading-relaxed">
              The AI Care Operating System for modern clinics. WhatsApp + Voice, automated end-to-end.
            </p>
            <div className="mt-6 flex flex-col gap-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/40 mb-2">Backed by</p>
                <a
                  href="https://elevenlabs.io/startup-grants"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="ElevenLabs Startup Grants"
                  className="opacity-80 hover:opacity-100 transition-opacity inline-block"
                >
                  <img
                    src="/elevenlabs-grants.webp"
                    alt="ElevenLabs Grants"
                    className="w-[170px] h-auto object-contain invert"
                  />
                </a>
              </div>

              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/40 mb-2">Powered by</p>
                <a
                  href="https://www.sarvam.ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Sarvam AI"
                  className="opacity-85 hover:opacity-100 transition-opacity inline-flex items-center"
                >
                  <img
                    src="/wordmark-dark.png"
                    alt="Sarvam AI"
                    className="h-6 w-auto object-contain invert"
                  />
                </a>
              </div>
            </div>
            <div className="mt-6">
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/40 mb-2">Google Preferred Source</p>
              <GooglePreferredSourceBtn theme="light" className="inline-block" />
            </div>
            <div className="flex items-center gap-3 mt-6">
              <a href="mailto:admin@curezy.in" className="w-9 h-9 rounded-full border border-white/[0.1] grid place-items-center text-white/70 hover:text-white hover:border-white/30 transition-colors">
                <Mail className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full border border-white/[0.1] grid place-items-center text-white/70 hover:text-white hover:border-white/30 transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full border border-white/[0.1] grid place-items-center text-white/70 hover:text-white hover:border-white/30 transition-colors">
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <div className="text-xs uppercase tracking-[0.18em] text-white/40 mb-4">{c.title}</div>
              <ul className="space-y-2.5">
                {c.links.map((l) => (
                  <li key={l.label}>
                    {l.href.includes("#") ? (
                      <a
                        href={l.href}
                        onClick={(e) => handleFooterLinkClick(e, l.href)}
                        className="text-sm text-white/70 hover:text-white transition-colors cursor-pointer"
                      >
                        {l.label}
                      </a>
                    ) : (
                      <Link to={l.href} className="text-sm text-white/70 hover:text-white transition-colors">
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 pt-7 border-t border-white/[0.06]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[10px] uppercase tracking-[0.18em] text-white/40">Third-party listings</p>
            <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-end">
              <a
                href="https://saaslineup.com/product/curezy?ref=badge"
                target="_blank"
                rel="dofollow noopener"
                aria-label="Featured on SaaSLineup"
                className="inline-flex h-9 w-[132px] items-center justify-center opacity-80 transition-opacity hover:opacity-100"
              >
                <img src={saaslineupBadge.url} alt="Featured on SaaSLineup" className="max-h-full max-w-full object-contain" loading="lazy" />
              </a>
              <a
                href="https://twelve.tools"
                target="_blank"
                rel="noopener noreferrer"
                title="Featured on Twelve Tools"
                className="inline-flex h-9 w-[132px] items-center justify-center opacity-80 transition-opacity hover:opacity-100"
              >
                <img src={twelveToolsBadge.url} alt="Featured on Twelve Tools" className="max-h-full max-w-full object-contain" loading="lazy" />
              </a>
              <a
                href="https://saascubes.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-9 items-center gap-1.5 rounded border border-white/[0.12] px-3 py-2 text-xs text-white/70 transition-colors hover:border-white/30 hover:text-white"
              >
                Listed on SaaS Cubes <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
              </a>
              <a
                href="https://launchtory.com/projects/curezy-in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-9 items-center gap-1.5 rounded border border-white/[0.12] px-3 py-2 text-xs text-white/70 transition-colors hover:border-white/30 hover:text-white"
              >
                Curezy on Launchtory <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
              </a>
              <a
                href="https://shiporsleep.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Listed on ShipOrSleep"
                className="inline-flex h-9 w-[132px] items-center justify-center opacity-80 transition-opacity hover:opacity-100"
              >
                <img src={shipOrSleepBadge.url} alt="Listed on ShipOrSleep" className="max-h-full max-w-full object-contain" loading="lazy" />
              </a>
            </div>
          </div>
        </div>
        <div className="mt-14 pt-6 border-t border-white/[0.06] flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="text-xs text-white/40">© {new Date().getFullYear()} Curezy LLP. All rights reserved.</div>
          <div className="text-xs text-white/40">Made with care in India.</div>
        </div>
      </div>
    </footer>
  );
}
