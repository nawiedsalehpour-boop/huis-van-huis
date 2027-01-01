/**
 * @file src/lib/router.tsx
 * @description Lightweight History API router supporting clean URLs, navigation state, and AppLink prefetching.
 */

import {
  createContext,
  startTransition,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';
import {prefetchRoute} from './prefetch';

export type AppRoute = '/' | '/about' | '/services' | '/packages' | '/contact';

export interface RouteState {
  preselectedSubjectIndex?: number;
  focusForm?: boolean;
  token?: number;
}

interface NavigateOptions {
  state?: RouteState;
  replace?: boolean;
}

interface RouterContextValue {
  path: string;
  route: AppRoute | null;
  state: RouteState | null;
  navigate: (to: AppRoute, options?: NavigateOptions) => void;
}

const VALID_ROUTES = new Set<string>(['/', '/about', '/services', '/packages', '/contact']);

export function normalizePathname(pathname: string): string {
  if (!pathname) return '/';
  const cleaned = pathname.replace(/\/+$/, '');
  return cleaned === '' ? '/' : cleaned;
}

function toAppRoute(pathname: string): AppRoute | null {
  const normalized = normalizePathname(pathname);
  return VALID_ROUTES.has(normalized) ? (normalized as AppRoute) : null;
}

const RouterContext = createContext<RouterContextValue | null>(null);

export function RouterProvider({children}: {children: ReactNode}) {
  const [path, setPath] = useState<string>(() =>
    typeof window === 'undefined' ? '/' : normalizePathname(window.location.pathname),
  );
  const [state, setState] = useState<RouteState | null>(() => {
    if (typeof window === 'undefined') return null;
    const raw = window.history.state;
    return raw && typeof raw === 'object' ? (raw as RouteState) : null;
  });

  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      const nextPath = normalizePathname(window.location.pathname);
      const raw = event.state;
      const nextState = raw && typeof raw === 'object' ? (raw as RouteState) : null;
      startTransition(() => {
        setPath(nextPath);
        setState(nextState);
      });
      window.scrollTo({top: 0, behavior: 'instant' as ScrollBehavior});
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to: AppRoute, options?: NavigateOptions) => {
    const target = normalizePathname(to) as AppRoute;
    const nextState = options?.state ?? null;

    if (options?.replace) {
      window.history.replaceState(nextState, '', target);
    } else if (normalizePathname(window.location.pathname) !== target) {
      window.history.pushState(nextState, '', target);
    } else if (nextState) {
      window.history.replaceState(nextState, '', target);
    }

    startTransition(() => {
      setPath(target);
      setState(nextState);
    });
    window.scrollTo({top: 0, behavior: 'instant' as ScrollBehavior});
  }, []);

  const value = useMemo<RouterContextValue>(
    () => ({
      path,
      route: toAppRoute(path),
      state,
      navigate,
    }),
    [path, state, navigate],
  );

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used within a RouterProvider');
  }
  return ctx;
}

interface AppLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: AppRoute;
  state?: RouteState;
  replace?: boolean;
}

/**
 * Semantic internal link powered by the History API so clean routes work
 * with left-click SPA transitions, keyboard navigation, open-in-new-tab,
 * and intent-based prefetching of route chunks + WebP hero media.
 */
export function AppLink({
  to,
  state,
  replace,
  onClick,
  onMouseEnter,
  onFocus,
  onTouchStart,
  target,
  ...rest
}: AppLinkProps) {
  const {navigate} = useRouter();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.altKey ||
      event.shiftKey ||
      (target && target !== '_self')
    ) {
      return;
    }
    event.preventDefault();
    navigate(to, {state, replace});
  };

  return (
    <a
      href={to}
      target={target}
      onClick={handleClick}
      onMouseEnter={(e) => {
        prefetchRoute(to);
        onMouseEnter?.(e);
      }}
      onFocus={(e) => {
        prefetchRoute(to);
        onFocus?.(e);
      }}
      onTouchStart={(e) => {
        prefetchRoute(to);
        onTouchStart?.(e);
      }}
      {...rest}
    />
  );
}
