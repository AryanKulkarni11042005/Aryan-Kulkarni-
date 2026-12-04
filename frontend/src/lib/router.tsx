import { useEffect, useState, type AnchorHTMLAttributes, type MouseEvent } from "react";

/**
 * A ~50-line pushState router. The site has two routes, so this keeps the
 * bundle free of a routing dependency. Direct loads and refreshes of
 * /projects are handled by nginx's SPA fallback (nginx/frontend.conf).
 */
export type Route = "/" | "/projects";

const NAV_EVENT = "app:navigate";

function toRoute(pathname: string): Route {
  return pathname.replace(/\/+$/, "") === "/projects" ? "/projects" : "/";
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => toRoute(window.location.pathname));
  useEffect(() => {
    const sync = () => setRoute(toRoute(window.location.pathname));
    window.addEventListener("popstate", sync);
    window.addEventListener(NAV_EVENT, sync);
    return () => {
      window.removeEventListener("popstate", sync);
      window.removeEventListener(NAV_EVENT, sync);
    };
  }, []);
  return route;
}

export function navigate(href: string) {
  const url = new URL(href, window.location.origin);
  const samePage = toRoute(url.pathname) === toRoute(window.location.pathname);
  window.history.pushState(null, "", url.pathname + url.hash);
  if (samePage) {
    scrollToHash(url.hash);
  } else {
    window.dispatchEvent(new Event(NAV_EVENT));
  }
}

/** Scroll to #id (or the top when there's no hash). */
export function scrollToHash(hash: string, behavior: ScrollBehavior = "smooth") {
  const el = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
  if (el) el.scrollIntoView({ behavior });
  else window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
}

/** In-app link: client-side navigation for internal paths, normal behaviour otherwise. */
export function Link({ href, onClick, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      !href.startsWith("/")
    ) {
      return;
    }
    e.preventDefault();
    navigate(href);
  };
  return <a href={href} onClick={handle} {...rest} />;
}

const SITE = "https://aryankulkarni.me";

/** Per-route <title>, description and canonical URL. */
export function usePageMeta(title: string, description: string, path: Route) {
  useEffect(() => {
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", SITE + (path === "/" ? "/" : path));
  }, [title, description, path]);
}
