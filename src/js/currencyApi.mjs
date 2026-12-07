import { loadHeaderFooter } from "./headerFooter.mjs";

loadHeaderFooter();

const exchangeRateCacheKey = "1599ExchangeRateBobUsd";
const fallbackUsdPerBob = 1 / 6.96;

export async function getBobToUsdRate() {
  try {
    const cached = JSON.parse(localStorage.getItem(exchangeRateCacheKey));
    const oneDayMs = 24 * 60 * 60 * 1000;
    if (cached && cached.rate && Date.now() - cached.timestamp < oneDayMs) {
      return cached.rate;
    }
  } catch {}

  try {
    const response = await fetch("https://open.er-api.com/v6/latest/BOB");
    if (!response.ok) throw new Error("Error al consultar ExchangeRate-API");

    const data = await response.json();
    const rate = Number(data?.rates?.USD);

    if (Number.isFinite(rate) && rate > 0) {
      localStorage.setItem(
        exchangeRateCacheKey,
        JSON.stringify({ rate, timestamp: Date.now() }),
      );
      return rate;
    }
  } catch {}

  return fallbackUsdPerBob;
}

export async function convertBobToUsd(amountBob) {
  const numericBob = Number(amountBob) || 0;
  const rate = await getBobToUsdRate();
  return numericBob * rate;
}
