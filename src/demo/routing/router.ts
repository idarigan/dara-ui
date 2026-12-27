import { useEffect, useState } from "react";

// ============================================
// LOCATION
// ============================================

const PARAM = "page";
const EVENT = "dara:navigate";

const readPath = () =>
  new URLSearchParams(window.location.search).get(PARAM) ?? "";

export const hrefFor = (path: string, hash = "") => {
  const base = import.meta.env.BASE_URL;
  const page = path ? `${base}?${PARAM}=${path}` : base;
  return hash ? `${page}#${hash}` : page;
};

const scrollToHash = (hash: string) => {
  if (!hash) {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    return;
  }

  window.setTimeout(() => {
    document
      .getElementById(decodeURIComponent(hash.slice(1)))
      ?.scrollIntoView({ block: "start" });
  }, 60);
};

export const navigate = (href: string) => {
  const url = new URL(href, window.location.href);

  if (url.href !== window.location.href) {
    window.history.pushState(null, "", url.href);
    window.dispatchEvent(new Event(EVENT));
  }

  scrollToHash(url.hash);
};

// ============================================
// HOOKS
// ============================================

export const useRoute = () => {
  const [path, setPath] = useState(readPath);

  useEffect(() => {
    const update = () => setPath(readPath());

    window.addEventListener("popstate", update);
    window.addEventListener(EVENT, update);
    return () => {
      window.removeEventListener("popstate", update);
      window.removeEventListener(EVENT, update);
    };
  }, []);

  return path;
};

export const useLinkInterceptor = () => {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const anchor = (event.target as Element | null)?.closest?.("a");
      const raw = anchor?.getAttribute("href");
      if (!anchor || !raw || raw.startsWith("#")) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname !== window.location.pathname) return;
      if (url.search === window.location.search && url.hash) return;

      event.preventDefault();
      navigate(url.href);
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
};
