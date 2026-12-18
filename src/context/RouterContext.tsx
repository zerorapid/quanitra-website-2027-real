import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { canonicalPath, resolveRoute, type MatchedRoute } from "../utils/siteLogic";

interface RouterContextValue {
  pathname: string;
  route: MatchedRoute;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

interface SiteLocation {
  pathname: string;
  hash: string;
  followLink: boolean;
}

export function RouterProvider({ children, initialPathname }: { children: React.ReactNode; initialPathname?: string }) {
  const [location, setLocation] = useState<SiteLocation>(() => ({
    pathname: canonicalPath(initialPathname ?? window.location.pathname),
    hash: "",
    followLink: false,
  }));
  const { pathname } = location;

  useEffect(() => {
    const updatePath = () => {
      setLocation({ pathname: canonicalPath(window.location.pathname), hash: "", followLink: false });
    };
    window.addEventListener("popstate", updatePath);
    return () => window.removeEventListener("popstate", updatePath);
  }, []);

  useEffect(() => {
    if (!location.followLink) return;
    const main = document.getElementById("main-content");
    const fragment = document.getElementById(location.hash);
    (fragment || main)?.focus({ preventScroll: true });
    if (fragment) {
      fragment.scrollIntoView({ block: "start", behavior: "instant" });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [location]);

  const navigate = useCallback((to: string) => {
    const target = new URL(to, window.location.href);
    if (target.origin !== window.location.origin) {
      window.location.assign(target);
      return;
    }

    const targetPath = canonicalPath(target.pathname);
    const fullUrl = encodeURI(targetPath) + target.search + target.hash;
    if (fullUrl !== window.location.pathname + window.location.search + window.location.hash) {
      window.history.pushState({}, "", fullUrl);
    }
    setLocation({ pathname: targetPath, hash: target.hash.slice(1), followLink: true });
  }, []);

  const route = resolveRoute(pathname);

  return (
    <RouterContext.Provider value={{ pathname, route, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error("useRouter must be used inside RouterProvider");
  }
  return ctx;
}

interface AppLinkProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  to: string;
  children: React.ReactNode;
}

export function AppLink({ to, onClick, children, ...rest }: AppLinkProps) {
  const { navigate } = useRouter();
  const isExternal =
    to.startsWith("http://") || to.startsWith("https://") || to.startsWith("mailto:") || to.startsWith("tel:");

  return (
    <a
      href={to}
      target={isExternal && to.startsWith("http") ? "_blank" : undefined}
      rel={isExternal && to.startsWith("http") ? "noopener noreferrer" : undefined}
      onClick={(e) => {
        if (onClick) onClick(e);
        if (!e.defaultPrevented && e.button === 0 && !isExternal && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
          e.preventDefault();
          navigate(to);
        }
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
