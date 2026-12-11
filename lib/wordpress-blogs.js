import {
    WORDPRESS_API_BASE_URL,
    WORDPRESS_BLOG_CATEGORY_ID,
} from "@/app/config";

const CATEGORY_RULES = [
    {
        id: "governance",
        label: "Governance",
        keywords: ["governance", "responsible-ai", "compliance", "risk", "security"],
    },
    {
        id: "microsoft-ai",
        label: "Microsoft AI",
        keywords: ["microsoft", "copilot", "dynamics", "azure", "power-platform", "m365"],
    },
    {
        id: "ai-agents",
        label: "AI Agents",
        keywords: ["ai-agent", "agentic", "agents"],
    },
    {
        id: "ai-strategy",
        label: "AI Strategy",
        keywords: [
            "ai-strategy",
            "ai-readiness",
            "enterprise-ai",
            "ai-adoption",
            "ai-transformation",
            "ai-investment",
            "ai-implementation",
        ],
    },
];

const LIST_FIELDS = ["id", "slug", "date", "title", "excerpt", "yoast_head_json", "class_list"].join(",");

function decodeHtmlEntities(text) {
    if (!text) return "";
    return text
        .replace(/&#(\d+);?/g, (match, code) => {
            const value = Number(code);
            return Number.isFinite(value) ? String.fromCodePoint(value) : match;
        })
        .replace(/&#x([0-9a-f]+);?/gi, (match, hex) => {
            const value = parseInt(hex, 16);
            return Number.isFinite(value) ? String.fromCodePoint(value) : match;
        })
        .replace(/&nbsp;/gi, " ")
        .replace(/&amp;/gi, "&")
        .replace(/&lt;/gi, "<")
        .replace(/&gt;/gi, ">")
        .replace(/&quot;/gi, '"')
        .replace(/&apos;/gi, "'")
        .replace(/&rsquo;/gi, "'")
        .replace(/&lsquo;/gi, "'")
        .replace(/&rdquo;/gi, '"')
        .replace(/&ldquo;/gi, '"')
        .replace(/&mdash;/gi, "—")
        .replace(/&ndash;/gi, "–")
        .replace(/&hellip;/gi, "…");
}

function stripHtml(html) {
    if (!html) return "";
    return decodeHtmlEntities(
        html
            .replace(/<[^>]*>/g, " ")
            .replace(/\s+/g, " ")
            .trim(),
    );
}

function decodePlainText(text) {
    if (!text) return "";
    return decodeHtmlEntities(text).replace(/\s+/g, " ").trim();
}

function getTagSlugsFromClassList(classList) {
    return (classList ?? []).filter((item) => item.startsWith("tag-")).map((item) => item.slice(4));
}

function resolveBlogCategory(tagSlugs) {
    for (const rule of CATEGORY_RULES) {
        if (tagSlugs.some((tag) => rule.keywords.some((keyword) => tag.includes(keyword)))) {
            return { categoryId: rule.id, categoryLabel: rule.label };
        }
    }
    return { categoryId: null, categoryLabel: "AI" };
}

function getCategoryLabel(classList, fallbackLabel) {
    if (classList?.includes("category-ai")) return "AI";
    return fallbackLabel;
}

function getFeaturedImageFromYoast(post, title) {
    const url = post.yoast_head_json?.og_image?.[0]?.url;
    if (!url) return { image: undefined, imageAlt: undefined };
    return { image: url, imageAlt: title };
}

function mapPostToSummary(post) {
    const tagSlugs = getTagSlugsFromClassList(post.class_list);
    const { categoryId, categoryLabel } = resolveBlogCategory(tagSlugs);
    const title = stripHtml(post.title?.rendered);
    const categoryLabelDisplay = getCategoryLabel(post.class_list, categoryLabel);

    const yoastDescription = decodePlainText(post.yoast_head_json?.description);
    const excerpt = stripHtml(post.excerpt?.rendered);
    const description = yoastDescription || excerpt;

    const { image, imageAlt } = getFeaturedImageFromYoast(post, title);

    return {
        slug: post.slug,
        categoryId,
        categoryLabel: categoryLabelDisplay,
        title,
        description,
        date: post.date?.slice(0, 10) ?? "",
        image,
        imageAlt,
    };
}

function mapPostToDetail(post) {
    const summary = mapPostToSummary(post);
    return {
        ...summary,
        contentHtml: post.content?.rendered ?? "",
    };
}

async function fetchWordPressPosts(searchParams, { fields } = {}) {
    const params = new URLSearchParams({
        categories: String(WORDPRESS_BLOG_CATEGORY_ID),
        per_page: "100",
        ...searchParams,
    });
    if (fields) params.set("_fields", fields);

    const response = await fetch(`${WORDPRESS_API_BASE_URL}/posts?${params}`, {
        cache: "force-cache",
    });
    if (!response.ok) {
        throw new Error(`WordPress API error: ${response.status}`);
    }

    return response.json();
}

export async function getAllBlogSlugs() {
    try {
        const slugs = [];
        let page = 1;
        let totalPages = 1;

        while (page <= totalPages) {
            const params = new URLSearchParams({
                categories: String(WORDPRESS_BLOG_CATEGORY_ID),
                per_page: "100",
                page: String(page),
                _fields: "slug",
            });

            const response = await fetch(`${WORDPRESS_API_BASE_URL}/posts?${params}`, {
                cache: "force-cache",
            });

            if (!response.ok) break;

            totalPages = Number(response.headers.get("X-WP-TotalPages") ?? 1);
            const posts = await response.json();
            if (!Array.isArray(posts) || posts.length === 0) break;

            slugs.push(...posts.map((post) => post.slug).filter(Boolean));
            page += 1;
        }

        return slugs;
    } catch {
        return [];
    }
}

export async function getBlogPosts() {
    try {
        const posts = await fetchWordPressPosts({}, { fields: LIST_FIELDS });
        return posts.map(mapPostToSummary);
    } catch {
        return [];
    }
}

export async function getBlogSlugs() {
    const slugs = await getAllBlogSlugs();
    return slugs.map((slug) => ({ slug }));
}

export async function getBlogPostBySlug(slug) {
    try {
        const posts = await fetchWordPressPosts({ slug });
        const post = posts[0];
        if (!post) return null;
        return mapPostToDetail(post);
    } catch {
        return null;
    }
}