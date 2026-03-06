import Link from "next/link";

interface RelatedItem {
  name: string;
  href: string;
  description: string;
}

export default function RelatedItems({
  items,
  title = "Related Resources",
}: {
  items: RelatedItem[];
  title?: string;
}) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-[var(--color-border)] p-5">
      <h3 className="font-bold text-[var(--color-primary)] mb-3">{title}</h3>
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="block group hover:bg-gray-50 rounded-lg p-2 -mx-2 transition-colors"
            >
              <span className="font-medium text-sm text-[var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors">
                {item.name}
              </span>
              <span className="block text-xs text-[var(--color-text-light)] mt-0.5">
                {item.description}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
