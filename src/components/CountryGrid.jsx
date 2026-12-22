import CountryCard from "./CountryCard";
import { Globe, SearchX } from "lucide-react";

export default function CountryGrid({ countries }) {
  if (!countries.length) {
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-gray-300 bg-white px-6 py-20 text-center dark:border-gray-700 dark:bg-gray-800">
        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
          <SearchX size={30} />
        </div>

        <h3 className="text-xl font-extrabold text-gray-900 dark:text-white">
          No countries found
        </h3>

        <p className="mt-2 max-w-md text-sm leading-6 text-gray-500 dark:text-gray-400">
          We couldn't find any countries matching your search.
          Try another country name or choose a different region.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {countries.map((country) => (
        <CountryCard key={country.cca3} country={country} />
      ))}
    </div>
  );
}