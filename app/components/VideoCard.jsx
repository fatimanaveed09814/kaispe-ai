import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function VideoCard({
    href,
    onOpen,
    categoryLabel,
    title,
    description,
    duration,
    image,
    imageAlt,
    className,
}) {
    const content = (
        <article
            className={cn(
                "group flex h-full flex-col overflow-hidden border-r border-b border-foreground/10 bg-secondary transition-colors hover:bg-background/50",
                className,
            )}
        >
            <div className="shrink-0 px-6 pt-6 lg:px-8 lg:pt-8">
                <div className="relative aspect-[16/10] overflow-hidden bg-[#ADADAD]">
                    {image ? (
                        <Image
                            src={image}
                            alt={imageAlt ?? ""}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                    ) : null}
                    <span
                        className="absolute bottom-4 left-4 z-10 flex size-10 items-center justify-center rounded-full bg-[#D9D9D9] transition-colors"
                        aria-hidden="true"
                    >
                        <Image
                            src="/video-play-button-icon.svg"
                            alt=""
                            width={16}
                            height={16}
                            className="size-4"
                        />
                    </span>
                    {duration ? (
                        <span className="absolute bottom-4 right-4 z-10 rounded-md bg-black/65 px-2 py-1 font-mono text-sm text-white backdrop-blur-sm">
                            {duration}
                        </span>
                    ) : null}
                </div>
            </div>

            <div className="flex min-h-0 flex-1 flex-col px-6 pb-8 pt-8 lg:px-8 lg:pb-10 lg:pt-10">
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">
                    {categoryLabel.toUpperCase()}
                </p>
                <h3 className="mt-5 text-xl font-semibold leading-snug tracking-tight text-foreground lg:text-[1.375rem] lg:leading-[1.25]">
                    {title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{description}</p>
            </div>
        </article>
    );

    const focusRing =
        "block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

    if (onOpen) {
        return (
            <button type="button" onClick={onOpen} className={cn(focusRing, "w-full cursor-pointer text-left")}>
                {content}
            </button>
        );
    }

    if (href) {
        return (
            <Link href={href} className={focusRing}>
                {content}
            </Link>
        );
    }

    return content;
}