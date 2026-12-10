import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

function formatBlogDate(isoDate) {
    const date = new Date(isoDate);
    return date
        .toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
        .toUpperCase();
}

export function BlogCard({
    href,
    categoryLabel,
    title,
    description,
    date,
    image,
    imageAlt,
    index,
    className,
}) {
    const displayIndex = String(index + 1).padStart(2, "0");

    const content = (
        <article
            className={cn(
                "group flex h-full flex-col overflow-hidden border-r border-b border-foreground/10 bg-secondary transition-colors hover:bg-background/50",
                className,
            )}
        >
            <div className="shrink-0 px-6 pt-6 lg:px-8 lg:pt-8">
                <div className="relative aspect-[16/10] overflow-hidden bg-[#ADADAD]">
                    <span
                        className="absolute top-5 right-5 z-10 font-mono text-sm text-background/90"
                        aria-hidden="true"
                    >
                        {displayIndex}
                    </span>
                    {image ? (
                        <Image
                            src={image}
                            alt={imageAlt ?? ""}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                    ) : null}
                </div>
            </div>

            <div className="flex min-h-0 flex-1 flex-col px-6 pb-8 pt-8 lg:px-8 lg:pb-10 lg:pt-10">
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">
                    {categoryLabel.toUpperCase()}
                </p>
                <h3 className="mt-5 line-clamp-2 text-xl font-semibold leading-snug tracking-tight text-foreground lg:text-[1.375rem] lg:leading-[1.25]">
                    {title}
                </h3>
                <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{description}</p>

                <div className="mt-auto pt-8">
                    <div className="border-t border-foreground/10 pt-6">
                        <time dateTime={date} className="font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">
                            {formatBlogDate(date)}
                        </time>
                    </div>
                </div>
            </div>
        </article>
    );

    if (href) {
        return (
            <Link href={href} className="block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                {content}
            </Link>
        );
    }

    return content;
}