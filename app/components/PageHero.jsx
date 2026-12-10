import { Eyebrow } from "./Eyebrow";
import Breadcrumbs from "./Breadcrumbs";
import { cn, ensureFullStop } from "@/lib/utils";

export default function PageHero({
    eyebrow,
    title,
    whiteTitle,
    greyTitle,
    lead,
    leadClassName,
    breadcrumbs = [],
    image,
    noImage,
    children,
    sectionContent,
    gridAlign = "end",
}) {
    const hasSplitTitle = whiteTitle || greyTitle;
    const showTitle = title || hasSplitTitle;
    const hasImage = Boolean(image) && !noImage;

    const titleContent = showTitle && (
        <h1 className="text-[clamp(2.25rem,4.875vw,4.75rem)] font-display font-semibold leading-[1.1] tracking-tight max-w-full text-balance">
            {title ? (
                ensureFullStop(title)
            ) : (
                <>
                    {whiteTitle && (
                        <span className="text-white">{greyTitle ? whiteTitle : ensureFullStop(whiteTitle)}</span>
                    )}
                    {whiteTitle && greyTitle && " "}
                    {greyTitle && <span className="text-[#404040]">{ensureFullStop(greyTitle)}</span>}
                </>
            )}
        </h1>
    );

    const eyebrowContent = eyebrow && (
        <div className="mb-8">
            <Eyebrow titleClassName="text-[#FFFFFF6B]" eyebrowClassName="bg-[#FFFFFF6B]">
                {eyebrow}
            </Eyebrow>
        </div>
    );

    const leadContent = lead && (
        <div
            className={cn(
                "text-lg lg:text-xl text-[#FFFFFF8C] leading-relaxed max-w-3xl",
                leadClassName,
            )}
        >
            {lead}
        </div>
    );

    const childrenContent = children && (
        <div className="mt-12 flex flex-col sm:flex-row flex-wrap gap-4">{children}</div>
    );

    return (
        <section className="bg-[#050505] relative pt-36 lg:pt-44 pb-20 lg:pb-28 overflow-hidden">
            <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12">
                {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
                {hasImage ? (
                    <div className="mt-0 lg:grid lg:grid-cols-2 gap-12 lg:gap-24 lg:items-center min-w-0">
                        <div className="min-w-0">
                            {eyebrowContent}
                            {titleContent}
                            {leadContent && <div className="mt-10">{leadContent}</div>}
                            {childrenContent}
                        </div>
                        <div className="mt-10 lg:mt-0 min-w-0">{image}</div>
                    </div>
                ) : (
                    <div
                        className={cn(
                            "lg:grid lg:grid-cols-2 gap-12 lg:gap-24 min-w-0",
                            gridAlign === "center" && "lg:items-center",
                            gridAlign === "start" && "lg:items-start",
                            gridAlign === "end" && "lg:items-end",
                        )}
                    >
                        <div className="min-w-0">
                            {eyebrowContent}
                            {titleContent}
                            {childrenContent}
                        </div>
                        {leadContent && <div className="mt-10 lg:mt-0 min-w-0">{leadContent}</div>}
                    </div>
                )}

                {sectionContent}
            </div>
        </section>
    );
}