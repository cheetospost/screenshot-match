// The fictional release date uses midnight in Brasília (UTC−3).
export const EVENT_RELEASE = "2027-02-20T00:00:00-03:00";

export function getCountdown(now: number) {
  const remaining = Math.max(0, Math.floor((Date.parse(EVENT_RELEASE) - now) / 1000));
  return {
    days: Math.floor(remaining / 86400),
    hours: Math.floor((remaining % 86400) / 3600),
    minutes: Math.floor((remaining % 3600) / 60),
    seconds: remaining % 60,
    released: remaining === 0,
  };
}
