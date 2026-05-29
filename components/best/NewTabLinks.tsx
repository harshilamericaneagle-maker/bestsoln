"use client";

import { useEffect } from "react";

export function NewTabLinks() {
  useEffect(() => {
    const isExternal = (url: string) => {
      try {
        const parsed = new URL(url, window.location.origin);
        return parsed.origin !== window.location.origin;
      } catch (e) {
        return false;
      }
    };

    const applyNewTabBehavior = () => {
      document.querySelectorAll<HTMLAnchorElement>("a[href]").forEach((anchor) => {
        const href = anchor.getAttribute("href");
        if (href && isExternal(href)) {
          anchor.target = "_blank";
          anchor.rel = "noopener noreferrer";
        }
      });
    };

    const handleClick = (event: MouseEvent) => {
      const anchor = (event.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href) return;

      if (isExternal(href)) {
        event.preventDefault();
        window.open(anchor.href, "_blank", "noopener,noreferrer");
      }
    };

    applyNewTabBehavior();
    window.setTimeout(applyNewTabBehavior, 250);
    window.setTimeout(applyNewTabBehavior, 1000);
    document.addEventListener("click", handleClick, true);

    const observer = new MutationObserver(applyNewTabBehavior);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      document.removeEventListener("click", handleClick, true);
    };
  }, []);

  return null;
}
