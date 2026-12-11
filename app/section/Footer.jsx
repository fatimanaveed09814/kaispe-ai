import Image from "next/image";
import Link from "next/link";
import { AnimatedWave } from "../animation/AnimatedWave";

const columns = [
  {
    key: "resources",
    sections: [
      {
        title: "Resources",
        links: [
          { name: "Blogs", href: "/insights/blogs" },
          { name: "Videos", href: "/insights/videos" },
          { name: "Events", href: "/insights/events" },
        ],
      },
      {
        title: "Our Ecosystem",
        links: [
          { name: "Explore KAISPE", href: "https://www.kaispe.com/" },
          { name: "KAISPE Academy", href: "https://www.kaispe.academy/" },
        ],
      },
    ],
  },
  {
    key: "solutions",
    sections: [
      {
        title: "Solutions",
        links: [
          { name: "AI Agents", href: "/solutions/ai-agents" },
          { name: "Try an Agent", href: "/solutions/try-an-agent" },
          { name: "MyDeliveryMate", href: "/solutions/ai-agents/mydeliverymate" },
          { name: "MyAPAgent", href: "/solutions/ai-agents/myapagent" },
          { name: "MyProcureBot", href: "/solutions/ai-agents/myprocurebot" },
          { name: "Hayan", href: "/solutions/ai-agents/hayan" },
        ],
      },
    ],
  },
];

const contactLinkClass =
  "text-[14.5px] text-[#505050] hover:text-foreground transition-colors";

const contactStaticClass = "text-[14.5px] text-[#505050]";

const contactPhoneClass = `${contactStaticClass} no-underline hover:text-[#505050]`;

const socialLinks = [
  { href: "https://www.kaispe.com/", icon: "/social-icon-one.svg", label: "KAISPE website" },
  { href: "https://www.linkedin.com/company/kaispe", icon: "/social-icon-two.svg", label: "LinkedIn" },
  { href: "https://www.youtube.com/@kaispe", icon: "/social-icon-three.svg", label: "YouTube" },
  { href: "https://www.facebook.com/kaispe", icon: "/social-icon-four.svg", label: "Facebook" },
];

const socialLinkClass =
  "inline-flex size-8 shrink-0 items-center justify-center rounded-full p-1 transition-colors hover:bg-[#111111]/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]";

export default function Footer() {
  return (
    <footer className="relative border-t border-foreground/10 overflow-hidden">
      <div className="absolute inset-0 h-64 opacity-20 pointer-events-none" aria-hidden="true">
        <AnimatedWave />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="pt-16 pb-8 lg:pt-24 lg:pb-10 grid grid-cols-2 md:grid-cols-6 gap-y-12 gap-x-10 md:gap-x-12 lg:gap-x-20">
          <div className="col-span-2">
            <Link href="/" className="inline-flex mb-4" aria-label="KAISPE.ai home">
              <Image
                src="/footer-logo.png"
                alt="KAISPE.ai"
                width={439}
                height={101}
                className="h-8 w-auto lg:h-12"
              />
            </Link>
            <p className="text-[#505050] leading-relaxed max-w-sm font-semibold text-base mb-2">
              Innovate. Integrate. Elevate.
            </p>
            <p className="text-[#505050] leading-relaxed max-w-sm">
              Agentic AI for the enterprise, built exclusively on Microsoft AI. From readiness to governed, production-grade agents.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 lg:gap-4">
              <Image
                src="/microsoft-partner-icon.svg"
                alt="Microsoft Partner"
                width={160}
                height={160}
                className="h-10 w-auto shrink-0 lg:h-12"
              />
              <Image
                src="/microsoft-icon-one.svg"
                alt="Microsoft Copilot Studio"
                width={56}
                height={56}
                className="h-7 w-auto shrink-0 lg:h-14"
              />
              <Image
                src="/microsoft-icon-two.svg"
                alt="Microsoft Azure"
                width={56}
                height={56}
                className="h-7 w-auto shrink-0 lg:h-14"
              />
              <Image
                src="/microsoft-icon-three.svg"
                alt="Microsoft Dynamics"
                width={56}
                height={56}
                className="h-7 w-auto shrink-0 lg:h-14"
              />
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.key}>
              {col.sections.map((section, sectionIndex) => (
                <div key={section.title} className={sectionIndex > 0 ? "mt-10" : undefined}>
                  <h2 className="text-[15px] font-semibold mb-6 text-[#111111]">{section.title}</h2>
                  <ul className="flex flex-col gap-4">
                    {section.links.map((link) => {
                      const isExternal = link.href.startsWith("http");
                      return (
                        <li key={link.href}>
                          <Link
                            href={link.href}
                            className={contactLinkClass}
                            {...(isExternal
                              ? { target: "_blank", rel: "noopener noreferrer" }
                              : {})}
                          >
                            {link.name}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          ))}

          <div className="col-span-2 min-w-0 md:max-w-none lg:pr-4">
            <div className="flex flex-col gap-6">
              <div>
                <h2 className="text-[15px] font-semibold text-[#111111]">Email</h2>
                <a
                  href="mailto:info@kaispe.com"
                  className={`mt-2 inline-block ${contactStaticClass} no-underline hover:text-[#505050]`}
                >
                  info@kaispe.com
                </a>
              </div>
              <div>
                <h2 className="text-[15px] font-semibold text-[#111111]">Contact Number</h2>
                <div className={`mt-2 flex flex-col gap-2 ${contactStaticClass}`}>
                  <p>
                    <span className="text-[#111111] font-medium">USA:</span>{" "}
                    <a href="tel:+13157914472" className={contactPhoneClass}>
                      +1 315 791 4472
                    </a>
                    <span className="mx-2 text-[#505050]/60" aria-hidden="true">
                      |
                    </span>
                    <a href="tel:+13128008664" className={contactPhoneClass}>
                      +1 312 800 8664
                    </a>
                  </p>
                  <p>
                    <span className="text-[#111111] font-medium">UAE:</span>{" "}
                    <a href="tel:+971557515069" className={contactPhoneClass}>
                      +971 557 51 5069
                    </a>
                  </p>
                  
                </div>
              </div>
              <div>
                <h2 className="text-[15px] font-semibold text-[#111111]">Address</h2>
                <div className={`mt-2 flex flex-col gap-3 max-w-md text-pretty lg:max-w-none ${contactStaticClass}`}>
                  <p>
                    <span className="text-[#111111] font-medium">USA: </span>
                    415 W. Golf Rd Suite 55-K Arlington Heights, IL 60005.
                  </p>
                  <p>
                    <span className="text-[#111111] font-medium">UAE: </span>
                    Meydan Grandstand 6th Floor, Meydan Road, Nada Al Sheba Dubai, UAE.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-5 pb-8 border-t border-foreground/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p className="text-[14.5px] text-[#9E9E9E] font-medium">
            © 2026{" "}
            <a
              href="https://www.kaispe.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#9E9E9E] underline underline-offset-2 hover:text-foreground transition-colors"
            >
              KAISPE
            </a>
            . All rights reserved.
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-6 md:items-center">
            <p className="text-center text-[14.5px] text-[#9E9E9E] sm:text-left">
              Built on Copilot Studio · Azure AI Foundry · Azure DevOps · Dynamics 365
            </p>
            <div className="flex flex-wrap items-center justify-center gap-1 sm:justify-end">
              {socialLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={socialLinkClass}
                  aria-label={item.label}
                >
                  <Image src={item.icon} alt="" width={18} height={18} className="size-[18px]" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
