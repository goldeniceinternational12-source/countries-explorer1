
const BASE_URL = "https://countries.dev";

export const getAllCountries = async (signal) => {
  const response = await fetch(`${BASE_URL}/countries?full=true`, {
    headers: {
      Accept: "application/json",
    },
    signal,
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`);
  }

  const data = await response.json();

  if (!Array.isArray(data)) {
    throw new Error("Invalid country data received.");
  }

  return data.map((country) => ({
    ...country,

    name: {
      common:
        typeof country.name === "string"
          ? country.name
          : country.name?.common || "Unknown",
    },

    cca3: country.alpha3Code || country.cca3,

    flags: {
      svg: country.flags?.svg || "",
      png: country.flags?.png || "",
      emoji: country.flag || "",
    },

    capital: country.capital
      ? Array.isArray(country.capital)
        ? country.capital
        : [country.capital]
      : [],

    currencies: country.currencies || {},
    languages: country.languages || {},
  }));
};

export const getCountryByCode = async (code, signal) => {
  const countries = await getAllCountries(signal);

  const country = countries.find(
    (item) => item.cca3?.toLowerCase() === code.toLowerCase()
  );

  if (!country) {
    throw new Error("Country not found.");
  }

  return country;
};
