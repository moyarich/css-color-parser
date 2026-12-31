import "./Outline.css";
import { useEffect, useMemo } from "react";
import { Link, useLocation } from "react-router-dom";
import type { Toc } from "@stefanprobst/rehype-extract-toc";
import { DocOutline, type DocHeading } from "../ui/DocOutline";

export function Outline({ headings }: { headings: Toc }) {
  const { pathname, search } = useLocation();
  const items = useMemo(() => {
    const flatten = (entries: Toc): DocHeading[] =>
      entries.flatMap((entry) => [
        ...(entry.id && entry.depth >= 2 && entry.depth <= 3
          ? [{ id: entry.id, value: entry.value, depth: entry.depth }]
          : []),
        ...flatten(entry.children ?? []),
      ]);
    return flatten(headings);
  }, [headings]);

  useEffect(() => {
    const id = new URLSearchParams(search).get("heading");
    if (id && items.some((item) => item.id === id)) {
      document.getElementById(id)?.scrollIntoView({ block: "start" });
    }
  }, [search, pathname, items]);

  return (
    <DocOutline
      className="page-outline"
      headings={items}
      renderLink={(item, active) => (
        <Link
          to={`${pathname}?heading=${encodeURIComponent(item.id)}`}
          aria-current={active ? "location" : undefined}
          onClick={() =>
            document.getElementById(item.id)?.scrollIntoView({ block: "start" })
          }
        >
          {item.label}
        </Link>
      )}
    />
  );
}
