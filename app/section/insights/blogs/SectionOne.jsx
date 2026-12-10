import PageHero from "../../../components/PageHero";

export default function SectionOne() {
    return (
        <PageHero
            eyebrow="KAISPE AI blogs"
            whiteTitle="Ideas For AI That"
            greyTitle="Actually Ships."
            lead={
                <div className="flex flex-col gap-4">
                    <p className="text-[#FFFFFF8C]">
                    Practical perspectives on AI readiness, enterprise agents, Microsoft AI, and the operating models that turn experimentation into measurable value.
                    </p>
                </div>
            }
            noImage={true}
        >
        </PageHero>
    );
}