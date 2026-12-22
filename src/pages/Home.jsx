import { useMemo, useState } from "react";
import {
  Globe2,
  Compass,
  ArrowRight,
  Sparkles,
} from "lucide-react";

import SearchBar from "../components/SearchBar";
import RegionFilter from "../components/RegionFilter";
import CountryGrid from "../components/CountryGrid";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import useCountries from "../hooks/useCountries";

export default function Home() {
  const { countries, loading, error, retry } = useCountries();

  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("");

  const filteredCountries = useMemo(() => {
    return countries.filter((country) => {
      const matchesSearch = country.name.common
        .toLowerCase()
        .includes(search.trim().toLowerCase());

      const matchesRegion =
        !region || country.region === region;

      return matchesSearch && matchesRegion;
    });
  }, [countries, search, region]);

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 px-5 py-20 text-white md:px-8 md:py-28">

        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/10" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-3xl">

            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold tracking-wide backdrop-blur-md">
              <Sparkles size={15} />
              YOUR WINDOW TO THE WORLD
            </div>

            <h1 className="text-4xl font-black leading-tight tracking-tight md:text-6xl lg:text-7xl">
              Explore the world,
              <span className="block text-blue-200">
                one country at a time.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-blue-100 md:text-lg">
              Discover fascinating countries, explore their cultures,
              learn about their populations and uncover the beauty
              of our diverse world.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <a
                href="#countries"
                className="inline-flex items-center gap-3 rounded-xl bg-white px-6 py-4 text-sm font-extrabold text-blue-700 shadow-xl transition hover:-translate-y-1 hover:bg-blue-50"
              >
                Start Exploring
                <ArrowRight size={18} />
              </a>

              <div className="flex items-center gap-2 text-sm font-semibold text-blue-100">
                <Globe2 size={20} />
                Discover countries worldwide
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Country Explorer Section */}
      <section
        id="countries"
        className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20"
      >
        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
              <Compass size={17} />
              Explore destinations
            </div>

            <h2 className="text-3xl font-black tracking-tight text-gray-900 dark:text-white md:text-4xl">
              Discover Countries
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-gray-500 dark:text-gray-400">
              Browse countries from every corner of the world.
              Find the information you need and explore further.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-5 py-3 shadow-sm dark:border-gray-700 dark:bg-gray-800">
            <Globe2 size={20} className="text-blue-600" />

            <div>
              <p className="text-xs font-semibold text-gray-400">
                COUNTRIES AVAILABLE
              </p>

              <p className="text-lg font-extrabold text-gray-900 dark:text-white">
                {loading ? "Loading..." : countries.length}
              </p>
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <SearchBar
            search={search}
            setSearch={setSearch}
          />

          <RegionFilter
            region={region}
            setRegion={setRegion}
          />
        </div>

        {/* Results Information */}
        {!loading && !error && (
          <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-semibold text-gray-500 dark:text-gray-400">
              Showing{" "}
              <span className="font-extrabold text-gray-900 dark:text-white">
                {filteredCountries.length}
              </span>{" "}
              countries
            </p>

            {(search || region) && (
              <button
                onClick={() => {
                  setSearch("");
                  setRegion("");
                }}
                className="text-sm font-bold text-blue-600 hover:text-blue-700 dark:text-blue-400"
              >
                Clear all filters
              </button>
            )}
          </div>
        )}

        {/* Country Results */}
        {loading ? (
          <Loading />
        ) : error ? (
          <ErrorMessage
            message={error}
            onRetry={retry}
          />
        ) : (
          <CountryGrid countries={filteredCountries} />
        )}
      </section>

      {/* Bottom Banner */}
      <section className="mx-5 mb-16 overflow-hidden rounded-3xl bg-gray-900 px-7 py-12 text-center text-white md:mx-8 md:px-12">
        <div className="mx-auto max-w-2xl">
          <Globe2
            size={35}
            className="mx-auto mb-5 text-blue-400"
          />

          <h2 className="text-2xl font-black md:text-3xl">
            The world is waiting to be explored.
          </h2>

          <p className="mt-4 text-sm leading-7 text-gray-400">
            Every country has a story. Discover the people,
            places and cultures that make our world unique.
          </p>

          <a
            href="#countries"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold transition hover:bg-blue-500"
          >
            Explore Countries
            <ArrowRight size={17} />
          </a>
        </div>
      </section>

    </main>
  );
}