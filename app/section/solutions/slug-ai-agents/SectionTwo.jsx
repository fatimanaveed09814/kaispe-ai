import { ArrowRight } from "lucide-react";
import Section from "../../../components/Section";

const visitWebsiteBtnClass =
    "group inline-flex h-12 items-center gap-2.5 rounded-full bg-[#111111] px-8 text-sm text-white transition-colors hover:bg-[#111111]/90";

export default function SectionTwo({ agent }) {
    return (
        <Section
            eyebrow="OVERVIEW"
            whiteTitle={`What `}
            greyTitle={`${agent.name} Does`}
            headerClassName="mb-10 lg:mb-12"
        >
            <div className="lg:max-w-[85%] flex flex-col gap-6 text-lg leading-relaxed text-muted-foreground">
                {agent.whatItDoes.map((p) => (
                    <p key={p.slice(0, 24)} className="text-[#00000080]">
                        {p}
                    </p>
                ))}
                {agent.websitelink ? (
                    <a
                        href={agent.websitelink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${visitWebsiteBtnClass} w-fit`}
                    >
                        Visit {agent.buttonName}
                        <ArrowRight
                            className="h-4 w-4 transition-transform group-hover:translate-x-1"
                            aria-hidden="true"
                        />
                    </a>
                ) : null}
            </div>
        </Section>
    );
}