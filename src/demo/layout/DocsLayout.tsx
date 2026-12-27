import React, { Suspense, useEffect, useState } from "react";
import {
  Breadcrumbs,
  Dropdown,
  PostNav,
  TableOfContents,
  useI18n,
} from "../../index";
import type { TocItem } from "../../index";
import { DocsNav } from "./DocsNav";
import { PageSkeleton } from "./PageSkeleton";
import { hrefFor, navigate } from "../routing/router";
import { firstPage, pages, pageText } from "../routing/routes";
import type { PageEntry } from "../routing/routes";

// ============================================
// TABLE OF CONTENTS
// ============================================

const useTocItems = (path: string) => {
  const [items, setItems] = useState<TocItem[]>([]);

  useEffect(() => {
    const root = document.getElementById("doc-content");
    if (!root) return;

    let raf = 0;

    const read = () => {
      raf = 0;
      const found = Array.from(
        root.querySelectorAll<HTMLElement>("[data-toc-heading]"),
      )
        .filter((el) => el.id)
        .map((el) => ({
          id: el.id,
          label: (el.textContent || "").trim(),
          level: 2,
        }));

      setItems((prev) =>
        prev.length === found.length &&
        prev.every(
          (item, i) => item.id === found[i].id && item.label === found[i].label,
        )
          ? prev
          : found,
      );
    };

    const request = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };

    read();
    const observer = new MutationObserver(request);
    observer.observe(root, {
      childList: true,
      subtree: true,
      characterData: true,
    });

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, [path]);

  return items;
};

// ============================================
// DOCS LAYOUT
// ============================================

interface DocsLayoutProps {
  page: PageEntry;
}

export const DocsLayout: React.FC<DocsLayoutProps> = ({ page }) => {
  const { t } = useI18n();
  const items = useTocItems(page.path);
  const index = pages.indexOf(page);
  const text = pageText(t, page);

  const toLink = (entry?: PageEntry) => {
    if (!entry) return undefined;
    const entryText = pageText(t, entry);
    return {
      title: entryText.title,
      excerpt: entryText.description,
      href: hrefFor(entry.path),
    };
  };

  const options = pages.map((entry) => ({
    value: entry.path,
    label: `${t(`demo.site.groups.${entry.group}`)} · ${pageText(t, entry).title}`,
  }));

  return (
    <div className="mx-auto max-w-7xl px-4 pt-28 pb-24 lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[13rem_minmax(0,1fr)_12rem]">
      <aside className="hidden lg:block">
        <DocsNav activePath={page.path} />
      </aside>

      <div className="min-w-0">
        <div className="mb-6 lg:hidden">
          <Dropdown
            fullWidth
            label={t("demo.site.jumpTo")}
            options={options}
            value={page.path}
            onChange={(value) => navigate(hrefFor(value))}
          />
        </div>

        <Breadcrumbs
          className="mb-6"
          items={[
            { label: t("demo.site.nav.home"), href: hrefFor("") },
            {
              label: t(`demo.site.groups.${page.group}`),
              href: hrefFor(firstPage(page.group).path),
            },
            { label: text.title },
          ]}
        />

        <article id="doc-content" key={page.path}>
          <Suspense fallback={<PageSkeleton />}>{page.render()}</Suspense>
        </article>

        <PostNav
          className="mt-16"
          previous={toLink(pages[index - 1])}
          next={toLink(pages[index + 1])}
        />
      </div>

      <aside className="hidden xl:block">
        <TableOfContents key={page.path} items={items} />
      </aside>
    </div>
  );
};

DocsLayout.displayName = "DocsLayout";
export default DocsLayout;
