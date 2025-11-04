"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { usePathname } from "next/navigation";

type RouteLoadingContextValue = {
  isLoading: boolean;
  startLoading: () => void;
  stopLoading: () => void;
};

const RouteLoadingContext = createContext<RouteLoadingContextValue | null>(
  null
);

export function useRouteLoading() {
  const ctx = useContext(RouteLoadingContext);
  if (!ctx)
    throw new Error("useRouteLoading must be used within RouteLoadingProvider");
  return ctx;
}

export function RouteLoadingProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isLoading, setIsLoading] = useState(false);
  const pathname = usePathname();
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const startLoading = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setIsLoading(true);
  }, []);

  const stopLoading = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    // Small delay to avoid flicker on super-fast transitions
    timerRef.current = setTimeout(() => {
      setIsLoading(false);
      timerRef.current = null;
    }, 150);
  }, []);

  // When the pathname changes, stop loading
  useEffect(() => {
    stopLoading();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  const value = useMemo(
    () => ({ isLoading, startLoading, stopLoading }),
    [isLoading, startLoading, stopLoading]
  );

  return (
    <RouteLoadingContext.Provider value={value}>
      {children}
      {isLoading && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center pointer-events-auto">
          <div className="flex flex-col items-center gap-3 text-white">
            <span className="inline-block h-10 w-10 border-4 border-white/30 border-t-white rounded-full animate-spin" />
            <span className="text-sm opacity-90">Loading...</span>
          </div>
        </div>
      )}
    </RouteLoadingContext.Provider>
  );
}
