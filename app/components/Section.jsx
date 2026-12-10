import { cn, ensureFullStop } from "@/lib/utils";
import { Eyebrow } from "./Eyebrow";

export default function Section({
    id,
    eyebrow,
    title,
    whiteTitle,
    greyTitle,
    intro,
    children,
    className,
    headerClassName,
    splitTitleClassName,
    headerTitleColClassName = "lg:col-span-6",
    headerIntroColClassName = "lg:col-span-6 lg:col-start-7",
    introPlacement = "below",
    headerGridAlign = "end",
    tone = "default"
  }) {
    const hasSplitTitle = whiteTitle && greyTitle;
    const hasRightIntroLayout =
      introPlacement === "right" && intro && (title || hasSplitTitle);
    const titleBlock = (
      <>
        {title && (
          <h2 className="text-3xl lg:text-6xl font-display tracking-tight leading-[1] text-balance">{ensureFullStop(title)}</h2>
        )}
        {hasSplitTitle && (
          <h1
            className={cn(
              "text-3xl lg:text-6xl font-display tracking-tight leading-[1.05] text-balance",
              splitTitleClassName,
            )}
          >
            <span className={cn(tone === "inverse" ? "text-white" : "text-[#1D1D1D]", "font-semibold")}>
              {greyTitle ? whiteTitle : ensureFullStop(whiteTitle)}
            </span>
            <span className={cn(tone === "inverse" ? "text-[#FFFFFF40]" : "text-[#B8B8B6]", "font-semibold")}>
              {ensureFullStop(greyTitle)}
            </span>
          </h1>
        )}
      </>
    );
    const introClassName = cn(
      "text-lg leading-relaxed flex flex-col gap-4",
      introPlacement === "right" ? "mt-8 lg:mt-0 " : "mt-8",
      tone === "inverse" ? "text-background/70" : "text-muted-foreground",
    );
    return (
      <section
        id={id}
        className={cn(
          "relative py-24 lg:py-32 scroll-mt-24",
          tone === "muted" && "bg-secondary",
          tone === "inverse" && "bg-foreground text-background",
          className,
        )}
      >
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          {(eyebrow || title || intro) && (
            <div
              className={cn(
                "mb-16 lg:mb-20",
                hasRightIntroLayout ? null : "max-w-3xl",
                headerClassName,
                hasRightIntroLayout && "w-full max-w-none",
              )}
            >
              {eyebrow && !hasRightIntroLayout && (
                <div className={cn("mb-6", tone === "inverse" && "[&_span]:text-background/60 [&_span>span]:bg-background/30")}>
                  <Eyebrow>{eyebrow}</Eyebrow>
                </div>
              )}
              {hasRightIntroLayout ? (
                <div
                  className={cn(
                    "grid w-full gap-8 lg:grid-cols-12 lg:gap-x-16 xl:gap-x-24",
                    headerGridAlign === "start" ? "lg:items-start" : "lg:items-end",
                  )}
                >
                  <div className={cn("min-w-0 flex flex-col gap-6", headerTitleColClassName)}>
                    {eyebrow && (
                      <div
                        className={cn(
                          tone === "inverse" && "[&_span]:text-background/60 [&_span>span]:bg-background/30",
                        )}
                      >
                        <Eyebrow>{eyebrow}</Eyebrow>
                      </div>
                    )}
                    {titleBlock}
                  </div>
                  <div
                    className={cn(
                      introClassName,
                      "min-w-0",
                      headerIntroColClassName,
                      "-mr-6 lg:-mr-12",
                    )}
                  >
                    {intro}
                  </div>
                </div>
              ) : (
                <>
                  {titleBlock}
                  {intro && <div className={introClassName}>{intro}</div>}
                </>
              )}
            </div>
          )}
          {children}
        </div>
      </section>
    );
  }