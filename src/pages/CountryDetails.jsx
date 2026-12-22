import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import {
  ArrowLeft,
  MapPin,
  Users,
  Globe2,
  Languages,
  Coins,
  Clock,
  Map,
  ExternalLink,
} from "lucide-react";

import { getCountryByCode } from "../services/countryService";
import { formatNumber } from "../utils/formatNumber";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

export default function CountryDetails() {
  const { code } = useParams();

  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchCountry = async () => {
      try {
        setLoading(true);
        setError("");
        setCountry(null);

        const data = await getCountryByCode(
          code,
          controller.signal
        );

        setCountry(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(
            "We couldn't retrieve this country's information. Please try again."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchCountry();

    return () => controller.abort();
  }, [code]);

  if (loading) {
    return (
      <main className="mx-auto min-h-screen max-w-7xl px-5 py-16 md:px-8">
        <Loading />
      </main>
    );
  }

  if (error || !country) {
    return (
      <main className="mx-auto min-h-screen max-w-7xl px-5 py-16 md:px-8">
        <Link
          to="/"
          className="mb-10 inline-flex items-center gap-2 text-sm font-bold text-blue-600"
        >
          <ArrowLeft size={18} />
          Back to countries
        </Link>

        <ErrorMessage
          message={error || "Country information not found."}
          onRetry={() => window.location.reload()}
        />
      </main>
    );
  }

  const currencies = Object.values(
    country.currencies || {}
  );

  const languages = Object.values(
    country.languages || {}
  );

  const nativeNames = Object.values(
    country.name.nativeName || {}
  );

  const nativeName =
    nativeNames[0]?.common || country.name.common;

  const timezones = country.timezones || [];

  const information = [
    {
      label: "Population",
      value: formatNumber(country.population),
      icon: Users,
    },
    {
      label: "Region",
      value: country.region || "N/A",
      icon: Globe2,
    },
    {
      label: "Subregion",
      value: country.subregion || "N/A",
      icon: Map,
    },
    {
      label: "Capital",
      value: country.capital?.join(", ") || "N/A",
      icon: MapPin,
    },
    {
      label: "Area",
      value: country.area
        ? `${formatNumber(country.area)} km²`
        : "N/A",
      icon: Globe2,
    },
    {
      label: "Timezones",
      value: timezones.join(", ") || "N/A",
      icon: Clock,
    },
  ];

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-5 py-12 md:px-8 md:py-16">

      {/* Back Button */}
      <Link
        to="/"
        className="mb-12 inline-flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-bold text-gray-700 shadow-sm transition hover:-translate-x-1 hover:border-blue-500 hover:text-blue-600 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200"
      >
        <ArrowLeft size={18} />
        Back to Countries
      </Link>

      {/* Country Heading */}
      <div className="mb-10">
        <div className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
          <Globe2 size={17} />
          Country Overview
        </div>

        <h1 className="text-4xl font-black tracking-tight text-gray-900 dark:text-white md:text-5xl">
          {country.name.common}
        </h1>

        <p className="mt-3 text-base text-gray-500 dark:text-gray-400">
          {country.name.official}
        </p>
      </div>

      {/* Main Country Information */}
      <div className="grid gap-10 lg:grid-cols-2">

        {/* Flag */}
        <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white p-3 shadow-xl shadow-gray-200/40 dark:border-gray-700 dark:bg-gray-800 dark:shadow-none">
          <div className="flex min-h-72 items-center justify-center overflow-hidden rounded-2xl bg-gray-100 dark:bg-gray-700">
            <img
              src={
                country.flags?.svg ||
                country.flags?.png
              }
              alt={`Flag of ${country.name.common}`}
              className="max-h-[430px] w-full object-contain"
            />
          </div>

          <div className="flex items-center justify-between gap-3 px-3 py-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                Official Country Code
              </p>

              <p className="mt-1 text-xl font-black text-gray-900 dark:text-white">
                {country.cca3}
              </p>
            </div>

            <a
              href={country.maps?.googleMaps}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-xs font-bold text-white transition hover:bg-blue-700"
            >
              View Map
              <ExternalLink size={15} />
            </a>
          </div>
        </div>

        {/* Information Cards */}
        <div className="grid content-start gap-4 sm:grid-cols-2">
          {information.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                  <Icon size={21} />
                </div>

                <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                  {item.label}
                </p>

                <p className="mt-2 break-words text-lg font-extrabold text-gray-900 dark:text-white">
                  {item.value}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Additional Information */}
      <section className="mt-14">
        <h2 className="mb-7 text-2xl font-black text-gray-900 dark:text-white">
          More About {country.name.common}
        </h2>

        <div className="grid gap-6 md:grid-cols-2">

          {/* General Information */}
          <div className="rounded-2xl border border-gray-100 bg-white p-7 shadow-sm dark:border-gray-700 dark:bg-gray-800">
            <h3 className="mb-6 text-lg font-extrabold text-gray-900 dark:text-white">
              General Information
            </h3>

            <div className="space-y-5">
              <div>
                <p className="text-xs font-bold uppercase text-gray-400">
                  Native Name
                </p>

                <p className="mt-1 font-bold text-gray-800 dark:text-gray-200">
                  {nativeName}
                </p>
              </div>

              <div>
                <p className="text-xs font-bold uppercase text-gray-400">
                  Top-Level Domain
                </p>

                <p className="mt-1 font-bold text-gray-800 dark:text-gray-200">
                  {country.tld?.join(", ") || "N/A"}
                </p>
              </div>

              <div>
                <p className="text-xs font-bold uppercase text-gray-400">
                  Driving Side
                </p>

                <p className="mt-1 font-bold capitalize text-gray-800 dark:text-gray-200">
                  {country.car?.side || "N/A"}
                </p>
              </div>

              <div>
                <p className="text-xs font-bold uppercase text-gray-400">
                  Independent
                </p>

                <p className="mt-1 font-bold text-gray-800 dark:text-gray-200">
                  {country.independent === undefined
                    ? "N/A"
                    : country.independent
                      ? "Yes"
                      : "No"}
                </p>
              </div>
            </div>
          </div>

          {/* Languages and Currency */}
          <div className="rounded-2xl border border-gray-100 bg-white p-7 shadow-sm dark:border-gray-700 dark:bg-gray-800">
            <h3 className="mb-6 text-lg font-extrabold text-gray-900 dark:text-white">
              Languages & Currency
            </h3>

            <div className="mb-7">
              <div className="mb-3 flex items-center gap-2 text-sm font-bold text-gray-700 dark:text-gray-200">
                <Languages size={18} className="text-blue-500" />
                Official Languages
              </div>

              <div className="flex flex-wrap gap-2">
                {languages.length ? (
                  languages.map((language) => (
                    <span
                      key={language}
                      className="rounded-lg bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-700 dark:bg-blue-500/10 dark:text-blue-300"
                    >
                      {language}
                    </span>
                  ))
                ) : (
                  <span className="text-sm text-gray-500">
                    Not available
                  </span>
                )}
              </div>
            </div>

            <div>
              <div className="mb-3 flex items-center gap-2 text-sm font-bold text-gray-700 dark:text-gray-200">
                <Coins size={18} className="text-blue-500" />
                Currencies
              </div>

              <div className="space-y-2">
                {currencies.length ? (
                  currencies.map((currency, index) => (
                    <div
                      key={`${currency.code || currency.name}-${index}`}
                      className="rounded-lg bg-gray-50 px-4 py-3 text-sm dark:bg-gray-700/50"
                    >
                      <p className="font-bold text-gray-800 dark:text-white">
                        {currency.name}
                      </p>

                      <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                        {currency.symbol || "No symbol available"}
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-gray-500">
                    Not available
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Border Countries */}
      <section className="mt-12 rounded-2xl border border-gray-100 bg-white p-7 shadow-sm dark:border-gray-700 dark:bg-gray-800">
        <h2 className="mb-5 text-xl font-extrabold text-gray-900 dark:text-white">
          Border Countries
        </h2>

        {country.borders?.length ? (
          <div className="flex flex-wrap gap-3">
            {country.borders.map((border) => (
              <Link
                key={border}
                to={`/country/${border}`}
                className="rounded-xl border border-gray-200 bg-gray-50 px-5 py-3 text-sm font-bold text-gray-700 transition hover:border-blue-500 hover:bg-blue-50 hover:text-blue-600 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:hover:border-blue-400 dark:hover:text-blue-300"
              >
                {border}
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-sm text-gray-500 dark:text-gray-400">
            This country has no land border countries listed.
          </p>
        )}
      </section>

    </main>
  );
}