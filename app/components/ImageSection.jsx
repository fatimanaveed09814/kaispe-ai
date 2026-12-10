import Image from "next/image";
import { Eyebrow } from "./Eyebrow";
import Breadcrumbs from "./Breadcrumbs";
import { cn, ensureFullStop } from "@/lib/utils";
import sectionOneMainImage from "../../public/section-one-main-image-three.webp";

export default function ImageSection({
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
    imageOverflowLeft = false,
    titleClassName,
}) {
    const hasSplitTitle = whiteTitle || greyTitle;
    const showTitle = title || hasSplitTitle;
    const hasImage = !noImage;

    const defaultImage = (
        <div className="relative mx-auto h-[min(340px,66vw)] w-[min(94vw,420px)] overflow-hidden lg:mx-0 lg:h-full lg:w-full lg:max-w-none">
            <Image
                src={sectionOneMainImage}
                alt=""
                fill
                priority
                className="object-cover object-left"
                sizes="(max-width: 1024px) 88vw, 36vw"
            />
        </div>
    );

    const imageContent = image ?? defaultImage;

    const titleContent = showTitle && (
        <h1
            className={cn(
                "text-[clamp(2rem,3.75vw,3.75rem)] font-display font-semibold leading-[1.12] tracking-tight max-w-full text-balance",
                titleClassName,
            )}
        >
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
        <section
            className={cn(
                "bg-[#050505] relative pt-36 lg:pt-44 pb-20 lg:pb-28",
                imageOverflowLeft ? "overflow-x-visible overflow-y-clip" : "overflow-hidden",
            )}
        >
            <div
                className={cn(
                    "relative max-w-[1400px] mx-auto px-6 lg:px-12",
                    imageOverflowLeft && "overflow-visible",
                )}
            >
                {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
                <div
                    className={cn(
                        "lg:grid lg:grid-cols-2 gap-12 lg:gap-12 min-w-0",
                        hasImage && "lg:items-stretch",
                        !hasImage && gridAlign === "center" && "lg:items-center",
                        !hasImage && gridAlign === "start" && "lg:items-start",
                        !hasImage && gridAlign === "end" && "lg:items-end",
                    )}
                >
                    <div className="min-w-0 lg:col-start-2 lg:row-start-1">
                        {eyebrowContent}
                        {titleContent}
                        {leadContent && <div className="mt-10">{leadContent}</div>}
                        {childrenContent}
                    </div>
                    <div
                        className={cn(
                            "lg:col-start-1 lg:row-start-1",
                            !imageOverflowLeft && "min-w-0",
                            hasImage ? "mt-10 lg:mt-0 lg:flex lg:h-full lg:min-h-0" : "hidden lg:block",
                            imageOverflowLeft && "overflow-visible",
                        )}
                        aria-hidden={!hasImage}
                    >
                        {hasImage ? (
                            <div
                                className={cn(
                                    "relative min-h-[min(280px,62vw)] w-full lg:min-h-0 lg:flex lg:h-full lg:w-full lg:items-stretch",
                                    imageOverflowLeft && "overflow-visible",
                                )}
                            >
                                {imageContent}
                            </div>
                        ) : null}
                    </div>
                </div>

                {sectionContent}
            </div>
        </section>
    );
}