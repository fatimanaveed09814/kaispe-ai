import { Video } from "lucide-react";
import { cn } from "@/lib/utils";
import { ArrowLink } from "./ArrowLink";

export default function EventList({ items, className, showRegister = true, blurred = false }) {
    return (
        <ol className={cn("border-t border-foreground/10", className)}>
            {items.map((item) => (
                <li
                    key={item.id ?? `${item.day}-${item.monthYear}-${item.title}`}
                    className="border-b border-foreground/10 py-10 lg:py-12"
                    aria-hidden={blurred ? true : undefined}
                >
                    <div
                        className={cn(
                            "grid gap-8 lg:items-start lg:gap-x-10",
                            showRegister
                                ? "lg:grid-cols-[5rem_minmax(0,2fr)_auto]"
                                : "lg:grid-cols-[5rem_minmax(0,1fr)]",
                            blurred && "pointer-events-none select-none blur-[6px] opacity-60",
                        )}
                    >
                    <div className="font-display">
                        <p className="text-[clamp(2.75rem,4vw,3.75rem)] font-semibold leading-none tracking-tight">
                            {item.day}
                        </p>
                        <p className="mt-2 font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">
                            {item.monthYear}
                        </p>
                    </div>

                    <div className="min-w-0 w-full lg:pl-10">
                        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 font-mono">
                            <span className="inline-flex rounded-full border border-foreground/20 px-4 py-1.5 text-sm text-foreground">
                                {item.type}
                            </span>
                            <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                                <Video className="h-4 w-4 shrink-0" aria-hidden="true" />
                                {item.location}
                            </span>
                        </div>
                        <h3 className="mt-6 max-w-none text-xl font-display font-semibold leading-[1.12] tracking-tight text-balance lg:text-[clamp(1.5rem,2.1vw,2.125rem)]">
                            {item.title}
                        </h3>
                        <p className="mt-4 max-w-4xl text-base leading-relaxed text-muted-foreground lg:text-lg">
                            {item.description}
                        </p>
                    </div>

                    {showRegister ? (
                        <div className="shrink-0 lg:pt-1">
                            <ArrowLink href={item.href ?? "#"} className="w-full justify-center sm:w-auto">
                                Register
                            </ArrowLink>
                        </div>
                    ) : null}
                    </div>
                </li>
            ))}
        </ol>
    );
}