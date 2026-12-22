import { useCallback, useEffect, useState } from "react";
import { getAllCountries } from "../services/countryService";

export default function useCountries() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchCountries = useCallback(async (signal) => {
    try {
      setLoading(true);
      setError("");

      const data = await getAllCountries(signal);

      const sortedCountries = [...data].sort((a, b) =>
        a.name.common.localeCompare(b.name.common)
      );

      setCountries(sortedCountries);
    } catch (err) {
      if (err.name !== "AbortError") {
        console.error("FETCH COUNTRIES FAILED:", err);

        setError(
          err.message ||
            "Unable to load countries. Please try again."
        );
      }
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    fetchCountries(controller.signal);

    return () => controller.abort();
  }, [fetchCountries]);

  const retry = () => {
    fetchCountries();
  };

  return {
    countries,
    loading,
    error,
    retry,
  };
}