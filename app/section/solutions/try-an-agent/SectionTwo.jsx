"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, Suspense, useRef, useEffect } from "react";
import { cn } from "../../../../lib/utils";
import { agents } from "../../../data.json";
import { ArrowUp } from "lucide-react";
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

export function AgentChat({ agent }) {
    return (
        <div className="flex flex-col h-[640px] rounded-2xl border border-foreground/15 bg-background overflow-hidden">
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-foreground/10">
                <div className="flex items-center gap-3 min-w-0">
                    <span className="relative flex w-2.5 h-2.5" aria-hidden="true">
                        <span className="absolute inset-0 rounded-full bg-green-600 animate-ping opacity-50" />
                        <span className="relative w-2.5 h-2.5 rounded-full bg-green-600" />
                    </span>
                    <div className="min-w-0">
                        <p className="font-medium truncate">{agent.name}</p>
                        <p className="text-xs text-[#00000059] truncate">Sandbox · {agent.fullname || agent.worksWith}</p>
                    </div>
                </div>
            </div>

            <div
              data-lenis-prevent
              className="flex-1 overflow-y-auto px-6 py-6 flex flex-col gap-4"
              aria-hidden="true"
            >
                <Bubble role="assistant" className="text-[#00000080]">{agent.demo.greeting}</Bubble>

                <div className="mt-auto flex flex-col gap-2">
                    <p className="text-xs font-mono text-[#00000059]">Try asking</p>
                    <div className="flex flex-wrap gap-2">
                        {agent.demo.starters.map((s) => (
                            <span
                                key={s}
                                className="text-left text-sm rounded-full border border-[#00000006] px-4 py-2 bg-[#0000000D]"
                            >
                                {s}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            <div className="flex items-end gap-2 p-4 border-t border-foreground/10">
                <label htmlFor="agent-input" className="sr-only">
                    {`Message ${agent.name}`}
                </label>
                <textarea
                    id="agent-input"
                    rows={1}
                    readOnly
                    tabIndex={-1}
                    placeholder={`Ask ${agent.name}…`}
                    className="flex-1 resize-none bg-[#0000000D] rounded-xl px-4 py-3 text-sm outline-none max-h-32 cursor-default"
                />
                <button
                    type="button"
                    disabled
                    className="shrink-0 w-11 h-11 rounded-full bg-[#111111] text-[#FFFFFF] flex items-center justify-center opacity-30"
                    aria-label="Send message"
                    tabIndex={-1}
                >
                    <ArrowUp className="w-4 h-4" aria-hidden="true" />
                </button>
            </div>
        </div>
    );
}

function Bubble({ role, children }) {
    const isUser = role === "user";
    return (
        <div
            className={cn(
                "max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap",
                isUser ? "self-end bg-[#111111] text-[#FFFFFF]" : "self-start bg-[#0000000D]",
            )}
        >
            {children}
        </div>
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
                ) : agent.slug === "mydeliverymate" ? (
                    <>
                        <ChatWidget
                            key={agent.slug}
                            variant="embedded"
                            title={agent.name}
                            subtitle={`Sandbox · ${agent.fullname || agent.worksWith}`}
                            greeting={agent.demo.greeting}
                            quickQuestions={agent.demo.starters}
                            showUserAvatar
                            agentIconSrc="/mydeliverymate-chat-icon.svg"
                            maxUserMessages={3}
                        />
                        <p className="mt-4 flex items-start gap-2.5 text-base text-[#00000080]">
                            <Image
                                src="/info-icon.png"
                                alt=""
                                width={20}
                                height={20}
                                className="mt-0.5 size-5 shrink-0"
                                aria-hidden="true"
                            />
                            <span>
                                Demo runs on sample data in a sandboxed environment and is not connected to live customer systems.
                            </span>
                        </p>
                    </>
                ) : (
                    <>
                        <AgentChat key={agent.slug} agent={agent} />
                        <p className="mt-4 flex items-start gap-2.5 text-base text-[#00000080]">
                            <Image
                                src="/info-icon.png"
                                alt=""
                                width={20}
                                height={20}
                                className="mt-0.5 size-5 shrink-0"
                                aria-hidden="true"
                            />
                            <span>
                                Demo runs on sample data in a sandboxed environment and is not connected to live customer systems.
                            </span>
                        </p>
                    </>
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