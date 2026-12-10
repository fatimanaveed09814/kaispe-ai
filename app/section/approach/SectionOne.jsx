import Image from "next/image";
import { ArrowLink } from "../../components/ArrowLink";
import ImageSection from "../../components/ImageSection";
import approachImage from "../../../public/approach-main-image.png";

export default function SectionOne() {
    return (
        <ImageSection
            eyebrow="OUR APPROACH"
            whiteTitle={"A Deliberate Approach to AI Adoption — "}
            greyTitle={"Not Just AI Deployment"}
            image={
                <div className="relative mx-auto h-[min(340px,66vw)] w-[min(94vw,420px)] overflow-hidden -translate-x-2 lg:mx-0 lg:h-full lg:w-full lg:max-w-none lg:-translate-x-8">
                    <Image
                        src={approachImage}
                        alt=""
                        fill
                        priority
                        className="object-cover object-[12%_center]"
                        sizes="(max-width: 1024px) 88vw, 36vw"
                    />
                </div>
            }
            lead={
                <p>
                    {"Most AI initiatives don't fail because the technology isn't ready. They fail because the organization isn't. At KAISPE, our approach to AI adoption starts before a single agent is built — with a clear strategy, a single trusted technology foundation, and a structured path from assessment to governed, production-grade AI. This is how we help enterprises move from AI experimentation to AI that runs the business."}
                </p>
            }
        >
            <ArrowLink href="/solutions/ai-agents" className="text-[#111111] bg-[#FFFFFF] hover:bg-[#FFFFFF]/80">
                Explore AI Agents
            </ArrowLink>
            <ArrowLink href="/contact-us" className="text-white hover:bg-[#FFFFFF0F]/80 border border-[#FFFFFF26]">
                Contact us
            </ArrowLink>
        </ImageSection>
    );
}