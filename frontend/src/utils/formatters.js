// src/utils/formatters.js

export const formatNumber = (value) => {
    return Number(value ?? 0).toLocaleString("id-ID");
};

export function formatCurrency(value, currency = "IDR") {
  return Number(value ?? 0).toLocaleString("id-ID", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  });
}

export function formatDateID(date) {
  return new Date(date).toLocaleString("en-GB", {
    timeZone: "Asia/Jakarta",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
};

export function formatMovementDate(date) {
  return new Date(date).toLocaleString("en-US", {
    timeZone: "Asia/Jakarta",
    month: "short",
    day: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
};

export function formatPeriod(period) {
    const days = Number.parseInt(period, 10);
    return `${days} ${days === 1 ? "day" : "days"}`;
};