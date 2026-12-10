import PageHero from "../../../components/PageHero";

export default function SectionOne() {
    return (
        <PageHero
        eyebrow="SOLUTIONS · LIVE DEMO"
        // breadcrumbs={[{ name: "Home", href: "/" }, { name: "Solutions" }, { name: "Try an Agent" }]}
        whiteTitle={`Try an `}
        greyTitle={`Agent`}
        lead={
          <p className="text-[#FFFFFF8C]">
            {"Pick an agent and give it a real task. Each demo runs on sample records from the system it's built into, so you can see exactly how it handles the job — no setup required."}
          </p>
        }
      />
    );
}