"use client";

import { useEffect, useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_PORTFOLIO_API_URL ?? "http://localhost:5000/api";

interface PortfolioDataState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

export function usePortfolioData<T>(endpoint: string): PortfolioDataState<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const loadData = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(`${API_URL}${endpoint}`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(
            response.status === 404
              ? "Portfolio data not found."
              : "Unable to load portfolio data.",
          );
        }

        const result = (await response.json()) as T;
        setData(result);
      } catch (caughtError) {
        if (caughtError instanceof DOMException && caughtError.name === "AbortError") {
          return;
        }
        setError(caughtError instanceof Error ? caughtError.message : "Unable to load portfolio data.");
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    void loadData();
    return () => controller.abort();
  }, [endpoint]);

  return { data, loading, error };
}
