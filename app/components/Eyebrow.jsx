import { cn } from "../../lib/utils";

export function Eyebrow({ children, titleClassName, eyebrowClassName }) {
    return (
      <span className={cn("inline-flex items-center gap-3 text-sm font-mono text-muted-foreground", titleClassName)}>
        <span className={cn("w-8 h-px bg-foreground/30", eyebrowClassName)} aria-hidden="true" />
        {children}
      </span>
    );
  }