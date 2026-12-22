import { ChevronDown, SlidersHorizontal } from "lucide-react";

const regions = [
  "All Regions",
  "Africa",
  "Americas",
  "Asia",
  "Europe",
  "Oceania",
];

export default function RegionFilter({ region, setRegion }) {
  return (
    <div className="relative w-full sm:w-56">
      <SlidersHorizontal
        size={17}
        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
      />

      <select
        value={region}
        onChange={(e) => setRegion(e.target.value)}
        className="w-full appearance-none rounded-2xl border border-gray-200 bg-white py-4 pl-11 pr-10 text-sm font-semibold text-gray-700 shadow-sm outline-none transition focus:border-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
      >
        {regions.map((item) => (
          <option
            key={item}
            value={item === "All Regions" ? "" : item}
          >
            {item}
          </option>
        ))}
      </select>

      <ChevronDown
        size={17}
        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
      />
    </div>
  );
}