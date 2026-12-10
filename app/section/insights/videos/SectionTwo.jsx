"use client";

import { VideoCard } from "../../../components/VideoCard";
import { VideoPlayerModal } from "../../../components/VideoPlayerModal";
import { cn } from "@/lib/utils";
import { useMemo, useState } from "react";
import { Eyebrow } from "../../../components/Eyebrow";

const categories = [
    { id: "all", label: "All Videos" },
    { id: "ai-agents", label: "AI Agents" },
    { id: "ai-strategy", label: "AI Strategy" },
    { id: "microsoft-ai", label: "Microsoft AI" },
    { id: "governance", label: "Governance" },
];

const videos = [
    {
        slug: "choosing-the-right-ai-approach-for-your-business",
        coverImage: "/video-cover-img-one.png",
        categoryId: "ai-strategy",
        categoryLabel: "AI Strategy",
        title: "Choosing the Right AI Approach for Your Business",
        description:
            "Understand when to use Copilot, custom AI agents, or workflow automation to solve business challenges and...",
        duration: "10:33",
        videoHref: "/video-one.mp4",
    },
    {
        slug: "agent-readiness-before-rollout",
        coverImage: "/video-cover-img-two.png",
        categoryId: "ai-strategy",
        categoryLabel: "AI Strategy",
        title: "How AI is Transforming the Microsoft Power Platform - KAST - Podcast by...",
        description:
            "We dive into how artificial intelligence is transforming industries, reshaping innovation, and becoming an...",
        duration: "8:42",
        videoHref: "https://www.youtube.com/watch?v=bH4Ptvlz6HE&list=PLheI3NXEJBIOqWnQOl6KKRgLvBqPMsoDM&index=2",
    },
    {
        slug: "task-specific-agents-in-erp",
        coverImage: "/video-cover-img-three.png",
        categoryId: "ai-agents",
        categoryLabel: "KAISPE AI",
        title: "Transform Business Operations with KAISPE's AI Center of Excellence",
        description:
            "Discover how AI is revolutionizing business operations in this exclusive KAISPE webinar! Our AI Center of Excellen...",
        duration: "12:15",
        videoHref: "https://www.youtube.com/watch?v=gRIj8FYjgcA&list=PLheI3NXEJBIOqWnQOl6KKRgLvBqPMsoDM&index=1",
    },
];

export default function SectionTwo() {
    const [active, setActive] = useState("all");
    const [selectedVideo, setSelectedVideo] = useState(null);

    const filteredVideos = useMemo(() => {
        if (active === "all") return videos;
        return videos.filter((video) => video.categoryId === active);
    }, [active]);

    return (
        <section className="relative py-24 lg:py-32 scroll-mt-24 bg-secondary">
            <VideoPlayerModal
                open={Boolean(selectedVideo)}
                title={selectedVideo?.title}
                videoHref={selectedVideo?.videoHref}
                onClose={() => setSelectedVideo(null)}
            />
            <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
                <div className="mb-16 lg:mb-20 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                    <div className="min-w-0 max-w-3xl">
                        <div className="mb-6">
                            <Eyebrow>EXPLORE OUR THINKING</Eyebrow>
                        </div>
                        <h1 className="text-3xl lg:text-5xl font-display tracking-tight leading-[1] text-balance">
                            <span className="text-[#1D1D1D] whitespace-nowrap font-semibold">Latest </span>
                            <span className="text-[#B8B8B6] whitespace-nowrap font-semibold">Videos.</span>
                        </h1>
                    </div>

                    <nav aria-label="Video categories" className="shrink-0">
                        <ul className="flex flex-wrap gap-2 lg:justify-end">
                            {categories.map(({ id, label }) => {
                                const isActive = active === id;
                                return (
                                    <li key={id}>
                                        <button
                                            type="button"
                                            onClick={() => setActive(id)}
                                            aria-current={isActive ? "true" : undefined}
                                            className={cn(
                                                "inline-flex items-center rounded-full border px-5 py-2.5 text-sm font-medium transition-colors",
                                                isActive
                                                    ? "border-foreground bg-foreground text-background"
                                                    : "border-foreground/20 bg-transparent text-foreground/80 hover:border-foreground/35 hover:text-foreground",
                                            )}
                                        >
                                            {label}
                                        </button>
                                    </li>
                                );
                            })}
                        </ul>
                    </nav>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-l border-t border-foreground/10">
                    {filteredVideos.map((video) => (
                        <VideoCard
                            key={video.slug}
                            onOpen={() => setSelectedVideo(video)}
                            image={video.coverImage}
                            imageAlt={video.title}
                            categoryLabel={video.categoryLabel}
                            title={video.title}
                            description={video.description}
                            duration={video.duration}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}