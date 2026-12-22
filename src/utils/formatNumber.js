export const formatNumber = (number) => {
  if (number === undefined || number === null) {
    return "N/A";
  }

  return new Intl.NumberFormat("en-US").format(number);
};