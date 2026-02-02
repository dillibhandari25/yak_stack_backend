const parseDuration = (value, fallbackMs = 1000 * 60 * 60 * 24 * 7) => {
  if (!value) return fallbackMs;
  const match = String(value).match(/^(\d+)([smhd])?$/i);
  if (!match) return fallbackMs;
  const amount = Number(match[1]);
  const unit = match[2]?.toLowerCase() || "s";
  const multipliers = {
    s: 1000,
    m: 60 * 1000,
    h: 60 * 60 * 1000,
    d: 24 * 60 * 60 * 1000,
  };
  return amount * (multipliers[unit] || 1000);
};

export { parseDuration };
