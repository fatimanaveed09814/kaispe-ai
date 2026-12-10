import { cn, ensureFullStop } from "@/lib/utils";

export default function NumberedList({
    items,
    tone = "default",
}) {
    return (
      <ol className={cn("border-t", tone === "inverse" ? "border-background/15" : "border-[#00000026]")}>
        {items.map((item, i) => (
          <li
            key={item.title}
            className={cn(
              "grid md:grid-cols-12 gap-4 md:gap-8 py-8 border-b",
              tone === "inverse" ? "border-background/15" : "border-foreground/10",
            )}
          >
            <span
              className={cn(
                "md:col-span-1 font-mono text-sm",
                tone === "inverse" ? "text-background/50" : "text-[#00000059]",
              )}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="md:col-span-4 text-2xl font-display leading-tight text-[#111111]">{ensureFullStop(item.title)}</h3>
            <p
              className={cn(
                "md:col-span-7 leading-relaxed",
                tone === "inverse" ? "text-background/70" : "text-[#00000080]",
              )}
            >
              {item.description}
            </p>
          </li>
        ))}
      </ol>
    );
  }