const DAY_MS = 1000 * 60 * 60 * 24;

export const getDaysSince = (startIso: string) => {
  const start = new Date(startIso).getTime();
  const now = Date.now();
  return Math.floor((now - start) / DAY_MS);
};

export const isTrialActive = (startIso: string, trialDays = 7) => {
  return getDaysSince(startIso) < trialDays;
};
