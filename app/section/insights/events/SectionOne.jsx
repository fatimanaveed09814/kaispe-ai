import PageHero from "../../../components/PageHero";

export default function SectionOne() {
    return (
        <PageHero
            eyebrow="KAISPE EVENTS"
            whiteTitle="Learn How Enterprises "
            greyTitle="Put AI Agents to Work"
            lead={
                <div className="flex flex-col gap-4">
                    <p className="text-[#FFFFFF8C]">
                    Webinars, workshops, and in-person sessions on agentic AI adoption, governance, and building on the Microsoft AI stack — led by the KAISPE team.
                    </p>
                </div>
            }
            noImage={true}
        >
        </PageHero>
    );
}