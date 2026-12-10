import Link from "next/link";
import { ArrowRight, ArrowDown } from "lucide-react";
import { cn } from "@/lib/utils";

export function ArrowLink({
    href,
    children,
    variant = "primary",
    icon = "right",
    className,
  }) {
    const Icon = icon === "down" ? ArrowDown : ArrowRight;
    const isPageNav = typeof href === "string" && !href.startsWith("#");
    return (
      <Link
        href={href}
        scroll={isPageNav ? false : undefined}
        className={cn(
          "group inline-flex items-center gap-2 text-base transition-colors",
          variant === "primary" && "bg-foreground text-background hover:bg-foreground/90 rounded-full h-14 px-8",
          variant === "outline" && "border border-foreground/20 hover:bg-foreground/5 rounded-full h-14 px-8",
          variant === "text" && "text-foreground underline-offset-4 hover:underline",
          className,
        )}
      >
        {children}
        <Icon
          className={cn(
            "w-4 h-4 transition-transform",
            icon === "down" ? "group-hover:translate-y-0.5" : "group-hover:translate-x-1",
          )}
          aria-hidden="true"
        />
      </Link>
    );
  }