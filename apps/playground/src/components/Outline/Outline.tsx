import { DocOutline } from "@moyarich/moyaforge-ui/components/DocOutline";
import { useEffect, useMemo } from "react";
import { Link, useLocation } from "react-router-dom";
import type { Toc } from "@stefanprobst/rehype-extract-toc";

export function Outline({ headings }: { headings: Toc }) {
  const { pathname, search } = useLocation();
  const items = useMemo(() => {
    const flatten = (entries: Toc): Toc =>
      entries.flatMap((entry) => [entry, ...flatten(entry.children ?? [])]);
    return flatten(headings).flatMap(({ id, value, depth }) =>
      id && depth >= 2 && depth <= 3 ? [{ id, value, depth }] : [],
    );
  }, [headings]);

  useEffect(() => {
    const id = new URLSearchParams(search).get("heading");
    if (id && items.some((item) => item.id === id)) {
      document.getElementById(id)?.scrollIntoView({ block: "start" });
    }
  }, [pathname, search, items]);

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
