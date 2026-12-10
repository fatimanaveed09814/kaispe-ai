import {ArrowLink} from "./ArrowLink";

export default function TryAgentBanner({ href = "/solutions/try-an-agent" }) {
    return (
      <aside
        aria-label="Try an agent"
        className="w-full flex flex-col md:flex-row md:items-center justify-between gap-6 rounded-2xl border border-[#CFCFCF] bg-secondary px-8 py-8"
      >
        <div>
          <p className="text-2xl font-display text-[#1D1D1D] font-medium">See an Agent in Action</p>
          <p className="text-[#505050] mt-2">
            {"Don't just read about it — talk to it. Launch a live demo of any KAISPE agent below."}
          </p>
        </div>
        <ArrowLink href={href} className="shrink-0 text-white bg-[#1D1D1D] hover:bg-[#1D1D1D]/80">
          Try an Agent
        </ArrowLink>
      </aside>
    );
  }
