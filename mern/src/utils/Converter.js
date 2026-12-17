// Currency Conversion Logic

export function convertConverter(amount, rate) {
  const convertedAmount = amount * rate;
  return Number(convertedAmount.toFixed(2));
}

// Validate the amount entered by the user
export function validateAmount(amount) {
  if (amount === "" || amount === null || amount === undefined) {
    return "Please enter an amount";
  }

  const value = Number(amount);

  if (!Number.isFinite(value) || value < 0) {
    return "Please enter a valid amount";
  }

  return null;
}

// Format the converted amount
export function formatCurrency(amount) {
  return Number(amount).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}