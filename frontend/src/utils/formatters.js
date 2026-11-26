// src/utils/formatters.js

export function formatPrice(value) {
  const numbers = String(value ?? "").replace(/\D/g, "");

  if (!numbers) {
    return "";
  }

  return numbers.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export function formatCurrency(value, currency = "IDR") {
  return Number(value || 0).toLocaleString("id-ID", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  });
}