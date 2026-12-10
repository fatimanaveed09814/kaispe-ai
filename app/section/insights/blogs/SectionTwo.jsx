"use client";

import { BlogCard } from "../../../components/BlogCard";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Eyebrow } from "../../../components/Eyebrow";

const BLOGS_PER_PAGE = 6;

const categories = [
    { id: "all", label: "All Blogs" },
    { id: "ai-agents", label: "AI Agents" },
    { id: "ai-strategy", label: "AI Strategy" },
    { id: "microsoft-ai", label: "Microsoft AI" },
    { id: "governance", label: "Governance" },
];

export default function SectionTwo({ blogs = [] }) {
    const [active, setActive] = useState("all");
    const [page, setPage] = useState(1);
    const sectionRef = useRef(null);

    const filteredBlogs = useMemo(() => {
        if (active === "all") return blogs;
        return blogs.filter((post) => post.categoryId === active);
    }, [active, blogs]);

    const totalPages = Math.max(1, Math.ceil(filteredBlogs.length / BLOGS_PER_PAGE));

    const paginatedBlogs = useMemo(() => {
        const start = (page - 1) * BLOGS_PER_PAGE;
        return filteredBlogs.slice(start, start + BLOGS_PER_PAGE);
    }, [filteredBlogs, page]);

    useEffect(() => {
        setPage(1);
    }, [active]);

    useEffect(() => {
        if (page > totalPages) {
            setPage(totalPages);
        }
    }, [page, totalPages]);

    function goToPage(nextPage) {
        setPage(nextPage);
        sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    return (
        <section ref={sectionRef} className="relative py-24 lg:py-32 scroll-mt-24 bg-secondary">
            <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
                <div className="mb-16 lg:mb-20 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                    <div className="min-w-0 max-w-3xl">
                        <div className="mb-6">
                            <Eyebrow>EXPLORE OUR THINKING</Eyebrow>
                        </div>
                        <h1 className="text-3xl lg:text-5xl font-display tracking-tight leading-[1] text-balance">
                            <span className="text-[#1D1D1D] whitespace-nowrap font-semibold">Latest </span>
                            <span className="text-[#B8B8B6] whitespace-nowrap font-semibold">Blogs.</span>
                        </h1>
                    </div>

                    <nav aria-label="Blog categories" className="shrink-0">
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
                    {paginatedBlogs.map((post, index) => (
                        <BlogCard
                            key={post.slug}
                            href={`/insights/blogs/${post.slug}`}
                            categoryLabel={post.categoryLabel}
                            title={post.title}
                            description={post.description}
                            date={post.date}
                            image={post.image}
                            imageAlt={post.imageAlt}
                            index={index}
                        />
                    ))}
                </div>

                {totalPages > 1 && (
                    <nav
                        aria-label="Blog pagination"
                        className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6"
                    >
                        <button
                            type="button"
                            onClick={() => goToPage(page - 1)}
                            disabled={page <= 1}
                            className={cn(
                                "inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-colors",
                                page <= 1
                                    ? "cursor-not-allowed border-foreground/10 text-foreground/35"
                                    : "border-foreground/20 text-foreground/80 hover:border-foreground/35 hover:text-foreground",
                            )}
                        >
                            <ChevronLeft className="size-4" aria-hidden="true" />
                            Previous
                        </button>
                        <p className="font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">
                            Page {page} of {totalPages}
                        </p>
                        <button
                            type="button"
                            onClick={() => goToPage(page + 1)}
                            disabled={page >= totalPages}
                            className={cn(
                                "inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-colors",
                                page >= totalPages
                                    ? "cursor-not-allowed border-foreground/10 text-foreground/35"
                                    : "border-foreground/20 text-foreground/80 hover:border-foreground/35 hover:text-foreground",
                            )}
                        >
                            Next
                            <ChevronRight className="size-4" aria-hidden="true" />
                        </button>
                    </nav>
                )}
            </div>
        </section>
    );
}