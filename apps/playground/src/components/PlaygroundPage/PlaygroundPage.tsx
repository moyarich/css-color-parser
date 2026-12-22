import "./PlaygroundPage.css";
import { isInNavigation } from "../../content/navigationVisibility";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { Outline } from "../Outline/Outline";
import { EditPageLink } from "../ui/EditPageLink";
import type { PlaygroundEntry } from "../../content/pages-config";

interface NavNode {
  label: string;
  entry?: PlaygroundEntry;
  children: NavNode[];
}

function buildNavTree(entries: readonly PlaygroundEntry[]) {
  const roots: NavNode[] = [];

  for (const entry of entries) {
    let level = roots;

    entry.navPath.forEach((label, index) => {
      let node = level.find((candidate) => candidate.label === label);

      if (!node) {
        node = { label, children: [] };
        level.push(node);
      }

      if (index === entry.navPath.length - 1) {
        node.entry = entry;
      }

      level = node.children;
    });
  }

  return roots;
}

function NavItems({
  nodes,
  selectedId,
  onSelect,
}: {
  nodes: readonly NavNode[];
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <>
      {nodes.map((node) => (
        <div className="nav-node" key={node.label}>
          {node.entry ? (
            <button
              className={node.children.length ? "nav-node-parent" : undefined}
              type="button"
              aria-pressed={node.entry.id === selectedId}
              onClick={() => onSelect(node.entry!.id)}
            >
              <span>{node.label}</span>
              <span className="nav-arrow" aria-hidden="true">
                ↗
              </span>
            </button>
          ) : (
            <div className="nav-node-label">{node.label}</div>
          )}

          {node.children.length > 0 && (
            <div className="nav-children">
              <NavItems
                nodes={node.children}
                selectedId={selectedId}
                onSelect={onSelect}
              />
            </div>
          )}
        </div>
      ))}
    </>
  );
}

function GitHubIcon() {
  return (
    <svg className="github-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 .7a11.5 11.5 0 0 0-3.64 22.41c.58.11.79-.25.79-.56v-2.2c-3.22.7-3.9-1.37-3.9-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.04 1.78 2.72 1.27 3.39.97.1-.75.4-1.27.74-1.56-2.57-.29-5.27-1.28-5.27-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.16 1.18a10.95 10.95 0 0 1 5.75 0c2.19-1.49 3.16-1.18 3.16-1.18.63 1.59.23 2.77.11 3.06.74.81 1.19 1.84 1.19 3.1 0 4.42-2.71 5.39-5.29 5.68.42.36.79 1.06.79 2.14v3.24c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .7Z"
      />
    </svg>
  );
}

export function PlaygroundPage({
  examples,
}: {
  examples: readonly PlaygroundEntry[];
}) {
  const [query, setQuery] = useState("");
  const { exampleId } = useParams();
  const navigate = useNavigate();
  const selected = examples.find((example) => example.id === exampleId);
  const selectExample = (id: string) => navigate(`/examples/${id}`);

  if (!selected) {
    return (
      <p>
        Example not found. <a href="#/">Browse examples</a>
      </p>
    );
  }

  const normalizedQuery = query.trim().toLowerCase();
  const filtered = examples.filter(
    (example) =>
      isInNavigation(example.navigation) &&
      [example.label, example.group, ...example.navPath]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery),
  );
  const groups = [...new Set(filtered.map((example) => example.group))];
  const SelectedPage = selected.Component;

  return (
    <main className="page-shell">
      <header className="hero">
        <div className="hero-bar">
          <a className="brand" href="#main-content">
            <span className="brand-mark" aria-hidden="true" />
            <span>
              css-color-parser<span className="brand-tag">PLAYGROUND</span>
            </span>
          </a>
          <a
            className="github-link"
            href="https://github.com/moyarich/css-color-parser"
            target="_blank"
            rel="noreferrer"
            aria-label="View css-color-parser on GitHub"
          >
            <GitHubIcon />
            <span>GitHub</span>
          </a>
        </div>
        <div className="hero-intro">
          <div>
            <p className="eyebrow">A little clarity for every color</p>
            <h1>CSS colors, explained by example.</h1>
            <p>
              Choose an example, try different inputs, and inspect the result.
              Every preview includes the source code.
            </p>
          </div>
          <div className="spectrum" aria-hidden="true">
            {[
              "#c9b9ff",
              "#a498ed",
              "#818bdc",
              "#78b9c4",
              "#bddab7",
              "#efcf88",
              "#eaa48a",
            ].map((color) => (
              <span key={color} style={{ background: color }} />
            ))}
          </div>
        </div>
      </header>

      <section className="playground-shell">
        <aside className="example-sidebar" aria-label="Playground examples">
          <label className="search-label" htmlFor="example-search">
            Find an example
          </label>
          <input
            id="example-search"
            className="example-search"
            type="search"
            placeholder="Search examples…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />

          {groups.map((group) => {
            const groupExamples = filtered.filter(
              (example) => example.group === group,
            );

            return (
              <div className="example-group" key={group}>
                <div className="sidebar-heading">
                  {group}{" "}
                  <span className="group-count">{groupExamples.length}</span>
                </div>
                <nav className="example-list">
                  <NavItems
                    nodes={buildNavTree(groupExamples)}
                    selectedId={selected.id}
                    onSelect={selectExample}
                  />
                </nav>
              </div>
            );
          })}

          {filtered.length === 0 && (
            <p className="nav-empty" role="status">
              No examples found. Try another search.
            </p>
          )}
        </aside>

        <div className="playground-main" id="main-content" tabIndex={-1}>
          <div className="example-context">
            {selected.group} <span aria-hidden="true">/</span>{" "}
            {selected.navPath.join(" / ")}
          </div>
          <div id="selected-example-page">
            <SelectedPage key={selected.id} />
          </div>
          <EditPageLink
            className="example-edit-link"
            repository="moyarich/css-color-parser"
            path={selected.path.replace(/^\.\//, "")}
          />
        </div>
        {selected.tableOfContents.length > 0 && (
          <Outline headings={selected.tableOfContents} />
        )}
      </section>

      <footer className="page-footer">
        <span>@Moyarich</span>
      </footer>
    </main>
  );
}
