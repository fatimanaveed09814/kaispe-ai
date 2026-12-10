import PageHero from "../../components/PageHero";
import ContactLeadForm from "./ContactLeadForm";

function ContactChannels() {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 rounded-4xl border border-[#2D2D2D] overflow-hidden">
            <nav className="flex flex-col gap-3 px-6 py-6 sm:px-10 sm:py-8 sm:border-r border-[#2D2D2D]">
                <p className="text-xs uppercase tracking-[0.12em] text-[#FFFFFF6B]">Email us</p>
                <a
                    href="mailto:info@kaispe.com"
                    className="text-base font-display font-semibold tracking-tight text-white hover:text-white/80 transition-colors"
                >
                    info@kaispe.com
                </a>
            </nav>
            <nav className="flex flex-col gap-3 px-6 py-6 sm:px-10 sm:py-8 border-t sm:border-t-0 border-[#2D2D2D]">
                <p className="text-xs uppercase tracking-[0.12em] text-[#FFFFFF6B]">Phone number</p>
                <a
                    href="tel:+13157914472"
                    className="text-base font-display font-semibold tracking-tight text-white hover:text-white/80 transition-colors"
                >
                    (+1) 315 791 4472
                </a>
            </nav>
        </div>
    );
}

export default function SectionOne() {
    return (
        <PageHero
            gridAlign="center"
            eyebrow="CONTACT KAISPE"
            whiteTitle="Let’s build AI that "
            greyTitle="gets to work."
            children={
                <div className="flex flex-col gap-10">
                    <p className="text-lg lg:text-xl text-[#FFFFFF8C] leading-relaxed">
                        Tell us where you are in your AI journey. We&apos;ll help you identify the right starting point—from readiness assessment to a governed, production-grade agent.
                    </p>
                    <ContactChannels />
                </div>
            }
            lead={<ContactLeadForm />}
            leadClassName="max-w-none w-full text-base leading-normal"
            noImage={true}
        />
    );
}