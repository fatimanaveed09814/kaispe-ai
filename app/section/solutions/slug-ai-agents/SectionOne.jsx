import Image from "next/image";
import ImageSection from "../../../components/ImageSection";
import { ArrowLink } from "../../../components/ArrowLink";
import agentsMainImage from "../../../../public/agents-main-image.png";

const compactHeroTitleClass =
    "text-[clamp(1.65rem,2.85vw,2.875rem)] leading-[1.14] lg:text-[clamp(1.85rem,3vw,3rem)]";

export default function SectionOne({ agent, service, tryHref }) {
    return (
        <ImageSection
            eyebrow={`SOLUTIONS · AI AGENTS · ${agent.function.toUpperCase()}`}
            whiteTitle={`${agent.name} — `}
            greyTitle={agent.headline}
            titleClassName={agent.slug === "airesearchpubguard" ? compactHeroTitleClass : undefined}
            lead={<p>{agent.summary}</p>}
            image={
                <div className="relative h-[min(380px,68vh)] w-full pl-4 lg:h-full lg:min-h-[min(480px,72vh)] lg:pl-10">
                    <Image
                        src={agentsMainImage}
                        alt=""
                        priority
                        fill
                        className="object-contain object-left"
                        sizes="(max-width: 1024px) 92vw, 50vw"
                    />
                </div>
            }
        >
            <ArrowLink href={tryHref} className="text-[#111111] bg-[#FFFFFF] hover:bg-[#FFFFFF]/80">
                {`Try ${agent.name}`}
            </ArrowLink>
            <ArrowLink
                href={`/services/${service.slug}`}
                variant="outline"
                className="text-white hover:bg-[#FFFFFF0F]/80 border border-[#FFFFFF26]"
            >
                {service.name}
            </ArrowLink>
        </ImageSection>
    );
}