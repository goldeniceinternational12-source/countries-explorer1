
import { Link } from "react-router-dom";
import {
  MapPin,
  Users,
  Globe2,
  ArrowUpRight,
} from "lucide-react";
import { formatNumber } from "../utils/formatNumber";

export default function CountryCard({ country }) {
  const countryName =
    typeof country.name === "string"
      ? country.name
      : country.name?.common || "Unknown Country";

  const countryCode = country.cca3 || country.alpha3Code;

  const flagImage =
    country.flags?.svg || country.flags?.png || "";

  const flagEmoji =
    country.flags?.emoji || country.flag || "🌍";

  const capital = Array.isArray(country.capital)
    ? country.capital.join(", ")
    : country.capital || "N/A";

  const population = formatNumber(country.population);

  const region = country.region || "Unknown";

  return (
    <Link
      to={`/country/${countryCode}`}
      className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-900/10 dark:border-gray-700 dark:bg-gray-800"
    >
      {/* Country Flag */}
      <div className="relative flex h-48 items-center justify-center overflow-hidden bg-gray-100 dark:bg-gray-700">
        {flagImage ? (
          <img
            src={flagImage}
            alt={`Flag of ${countryName}`}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gray-50 text-8xl transition duration-500 group-hover:scale-105 dark:bg-gray-700">
            {flagEmoji}
          </div>
        )}

        <div className="absolute right-4 top-4 rounded-full bg-white/90 p-2 text-gray-700 opacity-0 shadow-sm transition group-hover:opacity-100">
          <ArrowUpRight size={18} />
        </div>
      </div>

      {/* Country Information */}
      <div className="p-6">
        <div className="mb-5 flex items-start justify-between gap-3">
          <h3 className="text-lg font-extrabold text-gray-900 transition group-hover:text-blue-600 dark:text-white">
            {countryName}
          </h3>

          <span className="shrink-0 rounded-lg bg-blue-50 px-3 py-1 text-xs font-bold text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
            {region}
          </span>
        </div>

        {/* Country Details */}
        <div className="space-y-3 text-sm text-gray-500 dark:text-gray-400">
          <div className="flex items-center gap-3">
            <Users
              size={17}
              className="shrink-0 text-blue-500"
            />

            <span>
              <strong className="font-bold text-gray-700 dark:text-gray-200">
                Population:
              </strong>{" "}
              {population}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <MapPin
              size={17}
              className="shrink-0 text-blue-500"
            />

            <span>
              <strong className="font-bold text-gray-700 dark:text-gray-200">
                Capital:
              </strong>{" "}
              {capital}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Globe2
              size={17}
              className="shrink-0 text-blue-500"
            />

            <span>
              <strong className="font-bold text-gray-700 dark:text-gray-200">
                Region:
              </strong>{" "}
              {region}
            </span>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-4 dark:border-gray-700">
          <span className="text-xs font-semibold tracking-wide text-gray-400">
            COUNTRY CODE: {countryCode || "N/A"}
          </span>

          <span className="flex items-center gap-1 text-sm font-bold text-blue-600 transition group-hover:translate-x-1 dark:text-blue-400">
            Explore
            <ArrowUpRight size={16} />
          </span>
        </div>
      </div>
    </Link>
  );
}
