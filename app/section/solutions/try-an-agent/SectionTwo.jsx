"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, Suspense, useRef, useEffect } from "react";
import { cn } from "../../../../lib/utils";
import { agents } from "../../../site-data";
import { getProcureReply, getQueryLimitReply, getReply } from "@/lib/getReply";
import ChatWidget from "../../../../components/ChatWidget";

const demoAgents = (() => {
    const list = agents.map(({ slug, name, function: fn, worksWith, fullname, demo, icon }) => ({
        slug,
        name,
        function: fn,
        fullname,
        worksWith,
        demo,
        icon,
    }));
    if (list.length < 3) return list;
    const reordered = [...list];
    const first = reordered[0];
    reordered[0] = reordered[2];
    reordered[2] = first;
    return reordered;
})();

function agentChatIcon(agent) {
    if (agent.slug === "mydeliverymate") return "/mydeliverymate-chat-icon.svg";
    return agent.icon;
}

function previewAgentReply(agent) {
    return () =>
        `This sandbox preview shows how ${agent.name} works on sample data. For a full interactive demo of this agent, contact KAISPE or explore the agent details page.`;
}

function resolveInteractiveReply(slug) {
    if (slug === "mydeliverymate") return getReply;
    if (slug === "myprocurebot") return getProcureReply;
    return null;
}

export function AgentVideo({ src }) {
    const videoRef = useRef(null);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        const playWhenVisible = () => {
            const playPromise = video.play();
            if (playPromise !== undefined) {
                playPromise.catch(() => {
                    // Autoplay can be blocked on some tunnel/mobile browsers until interaction.
                });
            }
        };

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    playWhenVisible();
                } else {
                    video.pause();
                }
            },
            { threshold: 0.35 },
        );

        observer.observe(video);
        video.addEventListener("loadeddata", playWhenVisible);

        return () => {
            observer.disconnect();
            video.removeEventListener("loadeddata", playWhenVisible);
        };
    }, [src]);

    return (
        <video
            ref={videoRef}
            key={src}
            className="h-[640px] w-full rounded-3xl bg-[#F5F5F2E5] object-contain"
            src={src}
            muted
            playsInline
            autoPlay
            loop
            preload="metadata"
            aria-label="Agent demo video"
        />
    );
}

function resolveSlugFromParam(agentParam, agents) {
    if (agentParam && agents.some((a) => a.slug === agentParam)) return agentParam;
    return agents[0].slug;
}

export function AgentDemo({ agents }) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const agentParam = searchParams.get("agent");
    const [slug, setSlug] = useState(() => resolveSlugFromParam(agentParam, agents));

    useEffect(() => {
        setSlug(resolveSlugFromParam(agentParam, agents));
    }, [agentParam, agents]);

    const agent = agents.find((a) => a.slug === slug) ?? agents[0];
    const demoVideo = agent.demo?.video;
    const interactiveReply = resolveInteractiveReply(agent.slug);

    const select = (next) => {
        setSlug(next);
        router.replace(`/solutions/try-an-agent?agent=${next}`, { scroll: false });
    };

    return (
        <div className="grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4">
                <h2 className="font-mono text-xs text-[#00000059] uppercase mb-4" id="agent-picker-label">
                    Choose an agent
                </h2>
                <div role="radiogroup" aria-labelledby="agent-picker-label" className="grid sm:grid-cols-2 lg:grid-cols-1 gap-2">
                    {agents.map((a) => {
                        const active = a.slug === agent.slug;
                        return (
                            <button
                                key={a.slug}
                                type="button"
                                role="radio"
                                aria-checked={active}
                                onClick={() => select(a.slug)}
                                className={cn(
                                    "flex items-center justify-between gap-4 rounded-xl border px-5 py-4 text-left transition-colors",
                                    active ? "border-[#00000026] bg-[#111111] text-[#FFFFFF]" : "border-[#00000026] hover:border-[#00000033]",
                                )}
                            >
                                <span className="font-medium">{a.name}</span>
                                <span className={cn("text-xs font-mono", active ? "text-background/60" : "text-muted-foreground")}>{a.function}</span>
                            </button>
                        );
                    })}
                </div>
                <Link href={`/solutions/ai-agents/${agent.slug}`} className="inline-block mt-6 text-sm underline underline-offset-4 text-[#00000080]">
                    {`Learn more about ${agent.name}`}
                </Link>
            </div>
            <div className="lg:col-span-8">
                {demoVideo ? (
                    <AgentVideo key={demoVideo} src={demoVideo} />
                ) : (
                    <ChatWidget
                        key={agent.slug}
                        variant="embedded"
                        className="cw-root--transparent"
                        title={agent.name}
                        subtitle={agent.fullname || agent.worksWith}
                        greeting={agent.demo.greeting}
                        quickQuestions={agent.demo.starters}
                        showUserAvatar
                        agentIconSrc={agentChatIcon(agent)}
                        maxUserMessages={interactiveReply ? 3 : undefined}
                        queryLimitReply={getQueryLimitReply(agent.slug)}
                        resolveReply={interactiveReply ?? previewAgentReply(agent)}
                    />
                )}
            </div>
        </div>
    );
}

function AgentDemoFromUrl() {
    const searchParams = useSearchParams();
    const agentKey = searchParams.get("agent") ?? "default";
    return <AgentDemo key={agentKey} agents={demoAgents} />;
}

export default function SectionTwo() {
    return (
        <section id="try-agent-demo" className="w-full pt-16 lg:pt-24 pb-24 lg:pb-32 scroll-mt-32">
            <div className="w-full max-w-[1400px] mx-auto px-6 lg:px-12">
                <Suspense fallback={null}>
                    <AgentDemoFromUrl />
                </Suspense>
            </div>
        </section>
    );
}