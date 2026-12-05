export const POINTS_STORAGE_KEY = 'shattabha-points';
export const POINTS_EVENT_NAME = 'shattabha-points-changed';
export const POINTS_PER_THOUSAND = 1000;
export const REWARD_THRESHOLD = 100;
export const REWARD_DISCOUNT_EGP = 500;

export interface RewardProgress {
  balance: number;
  pointsNeeded: number;
  discount: number;
  isRedeemable: boolean;
  progressRatio: number;
}

export const getPointsBalance = (): number => {
  try {
    const raw = localStorage.getItem(POINTS_STORAGE_KEY);
    if (!raw) return 0;
    const parsed: unknown = JSON.parse(raw);
    const value = typeof parsed === 'number' ? parsed : Number(parsed);
    if (!Number.isFinite(value) || value <= 0) return 0;
    return Math.floor(value);
  } catch {
    return 0;
  }
};

export const persistPoints = (balance: number): void => {
  try {
    localStorage.setItem(POINTS_STORAGE_KEY, JSON.stringify(Math.floor(balance)));
  } catch {
    // Points storage unavailable: keep in-memory value only.
  }
};

export const awardBookingPoints = (totalPrice: number): number => {
  const earned = Math.max(0, Math.floor(totalPrice / POINTS_PER_THOUSAND));
  const balance = getPointsBalance() + earned;
  persistPoints(balance);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(POINTS_EVENT_NAME));
  }
  return balance;
};

export const getRewardProgress = (balance: number = getPointsBalance()): RewardProgress => {
  const safeBalance = Number.isFinite(balance) && balance > 0 ? Math.floor(balance) : 0;
  const isRedeemable = safeBalance >= REWARD_THRESHOLD;
  const pointsNeeded = Math.max(0, REWARD_THRESHOLD - safeBalance);
  const progressRatio = Math.min(1, safeBalance / REWARD_THRESHOLD);
  return {
    balance: safeBalance,
    pointsNeeded,
    discount: REWARD_DISCOUNT_EGP,
    isRedeemable,
    progressRatio
  };
};
