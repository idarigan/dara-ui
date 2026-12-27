import React from "react";
import { useI18n } from "../../index";
import { hrefFor } from "../routing/router";
import { pageGroups, pages, pageText } from "../routing/routes";

// ============================================
// DOCS NAV
// ============================================

interface DocsNavProps {
  activePath: string;
  className?: string;
}

export const DocsNav: React.FC<DocsNavProps> = ({
  activePath,
  className = "",
}) => {
  const { t } = useI18n();

  return (
    <div className={`sticky top-[calc(7rem+var(--dara-banner-offset,0px))] ${className}`}>
      <nav
        className="glass flex max-h-[calc(100vh-9rem)] flex-col gap-5 overflow-y-auto p-2 text-sm"
        aria-label={t("demo.navLabel")}
      >
        {pageGroups.map((group) => (
          <div key={group} className="flex flex-col gap-1">
            <p className="px-4 pt-2 pb-1 font-heading text-[10px] uppercase tracking-wider text-[var(--color-text-tertiary)]">
              {t(`demo.site.groups.${group}`)}
            </p>
            {pages
              .filter((page) => page.group === group)
              .map((page) => {
                const isActive = page.path === activePath;

                return (
                  <a
                    key={page.path}
                    href={hrefFor(page.path)}
                    aria-current={isActive ? "page" : undefined}
                    className={`
                      relative rounded-[var(--radius-md)] px-4 py-2
                      transition-colors duration-180
                      ${
                        isActive
                          ? "bg-[var(--color-primary-light)] font-medium !text-[var(--color-primary)]"
                          : "!text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-elevated)]/40 hover:!text-[var(--color-text-primary)]"
                      }
                    `}
                  >
                    {isActive && (
                      <span
                        className="absolute start-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-full bg-[var(--color-primary)] shadow-[var(--shadow-glow-primary)]"
                        aria-hidden="true"
                      />
                    )}
                    {pageText(t, page).title}
                  </a>
                );
              })}
          </div>
        ))}
      </nav>
    </div>
  );
};

DocsNav.displayName = "DocsNav";
export default DocsNav;
