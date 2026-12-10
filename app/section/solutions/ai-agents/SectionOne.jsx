import PageHero from "../../../components/PageHero";
import { ArrowLink } from "../../../components/ArrowLink";

export default function SectionOne() {
    return (
        <PageHero
            eyebrow="SOLUTIONS · AI AGENTS"
            // breadcrumbs={[{ name: "Home", href: "/" }, { name: "Solutions" }, { name: "AI Agents" }]}
            whiteTitle={"AI Agents Built to Run "}
            greyTitle={"Real Business Processes"}
            lead={
                <div className="flex flex-col gap-4">
                    <p className="text-[#FFFFFF8C]">
                        {"An AI agent isn't a chatbot with a new name. Each KAISPE agent is task-specific — built to work inside an existing system your team already uses, and designed to automate one defined business process end to end. No open-ended conversations, no generic Q&A. Just an agent doing a real job, embedded directly into your KAISPE SaaS application or your Microsoft Dynamics 365 environment."}
                    </p>
                    <p className="text-[#FFFFFF8C]">Below is the current KAISPE agent portfolio. Explore each one or jump straight into a live demo.</p>
                </div>
            }
        >
            <ArrowLink href="#agents" icon="down" className="text-[#111111] bg-[#FFFFFF] hover:bg-[#FFFFFF]/80">
                Jump to Agents
            </ArrowLink>
            <ArrowLink href="/solutions/try-an-agent" variant="outline" className="text-white hover:bg-[#FFFFFF0F]/80 border border-[#FFFFFF26]">
                Try an Agent Now
            </ArrowLink>
        </PageHero>
    );
}