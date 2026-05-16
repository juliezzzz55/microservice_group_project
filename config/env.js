import "dotenv/config";

function hasValue(value) {
  return value !== undefined && value !== null && String(value).trim() !== "";
}

export function getEnv(name, fallback) {
  const value = process.env[name];

  if (hasValue(value)) {
    return String(value);
  }

  if (fallback !== undefined) {
    return String(fallback);
  }

  throw new Error(`Missing required environment variable: ${name}`);
}

export function getIntEnv(name, fallback) {
  const rawValue = hasValue(process.env[name]) ? process.env[name] : fallback;

  if (!hasValue(rawValue)) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  const parsedValue = Number(rawValue);

  if (!Number.isFinite(parsedValue)) {
    throw new Error(`Invalid numeric environment variable: ${name}`);
  }

  return parsedValue;
}

export function getBoolEnv(name, fallback = false) {
  const rawValue = hasValue(process.env[name]) ? process.env[name] : fallback;

  if (typeof rawValue === "boolean") {
    return rawValue;
  }

  return String(rawValue).trim().toLowerCase() === "true";
}

export function getListEnv(name, fallback = []) {
  const value = process.env[name];

  if (!hasValue(value)) {
    return Array.isArray(fallback) ? fallback : [fallback];
  }

  return String(value)
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean);
}
