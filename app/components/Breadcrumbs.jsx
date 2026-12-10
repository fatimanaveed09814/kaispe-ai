import Link from "next/link";

export default function Breadcrumbs({ items }) {
    return (
        <nav aria-label="Breadcrumb" className="mb-10">
            <ol className="flex flex-wrap items-center gap-2 text-sm font-mono text-muted-foreground">
                {items.map((item, i) => (
                    <li key={item.name} className="flex items-center gap-2">
                        {item.href ? (
                            <Link href={item.href} className="hover:text-foreground transition-colors">
                                {item.name}
                            </Link>
                        ) : (
                            <span aria-current="page" className="text-foreground">
                                {item.name}
                            </span>
                        )}
                        {i < items.length - 1 && <span aria-hidden="true">/</span>}
                    </li>
                ))}
            </ol>
        </nav>
    );
}