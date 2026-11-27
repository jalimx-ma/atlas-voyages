import Link from "next/link";

export default function Breadcrumbs({ items }) {
  return (
    <nav className="crumbs wrap" aria-label="Fil d'Ariane">
      <ol>
        {items.map(([name, path], i) => (
          <li key={path}>
            {i < items.length - 1 ? <Link href={path}>{name}</Link> : <span aria-current="page">{name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
