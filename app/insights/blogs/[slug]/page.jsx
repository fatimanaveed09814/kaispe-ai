import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "../../../section/Header";
import Footer from "../../../section/Footer";
import { Eyebrow } from "../../../components/Eyebrow";
import { ArrowLink } from "../../../components/ArrowLink";
import { getAllBlogSlugs, getBlogPostBySlug } from "@/lib/wordpress-blogs";

export async function generateStaticParams() {
    const slugs = await getAllBlogSlugs();
    return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
    try {
        const { slug } = await params;
        const post = await getBlogPostBySlug(slug);
        if (!post) return {};
        return {
            title: `${post.title} | KAISPE`,
            description: post.description,
        };
    } catch {
        return {};
    }
}

function formatDate(isoDate) {
    return new Date(`${isoDate}T12:00:00`).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
    });
}

export default async function BlogPostPage({ params }) {
    const { slug } = await params;
    const post = await getBlogPostBySlug(slug);
    if (!post) notFound();

    return (
        <>
            <Header />
            <article className="bg-secondary">
                <div className="max-w-[1040px] mx-auto px-6 lg:px-12 py-24 lg:py-32">
                    <p className="mb-8">
                        <Link
                            href="/insights/blogs"
                            className="text-sm text-foreground/70 hover:text-foreground transition-colors"
                        >
                            ← Back to blogs
                        </Link>
                    </p>
                    <Eyebrow>{post.categoryLabel}</Eyebrow>
                    <h1 className="mt-6 text-3xl lg:text-5xl font-display tracking-tight text-balance text-[#1D1D1D]">
                        {post.title}
                    </h1>
                    <time dateTime={post.date} className="mt-6 block font-mono text-sm text-foreground/60">
                        {formatDate(post.date)}
                    </time>
                    {post.image ? (
                        <div className="relative mt-10 aspect-[16/10] overflow-hidden rounded-2xl bg-[#ADADAD]">
                            <Image
                                src={post.image}
                                alt={post.imageAlt ?? post.title}
                                fill
                                priority
                                className="object-cover"
                                sizes="(max-width: 1024px) 92vw, 1040px"
                            />
                        </div>
                    ) : null}
                    <p className="mt-10 text-lg leading-relaxed text-foreground/80">{post.description}</p>
                    <div
                        className="blog-content mt-12"
                        dangerouslySetInnerHTML={{ __html: post.contentHtml }}
                    />
                    <div className="mt-16 pt-10 border-t border-foreground/10">
                        <ArrowLink href="/contact-us" variant="text">
                            Talk to an AI specialist
                        </ArrowLink>
                    </div>
                </div>
            </article>
            <Footer />
        </>
    );
}