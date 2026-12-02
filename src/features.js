const RECENT_KEY_PREFIX = "campuseats_recent_";
const MAX_RECENT_ITEMS = 8;

function getStorageKey(userId) {
  return `${RECENT_KEY_PREFIX}${userId || "guest"}`;
}

export function getRecentlyViewed(userId) {
  try {
    const raw = localStorage.getItem(getStorageKey(userId));
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function recordRecentlyViewed(
  userId,
  item,
  maxItems = MAX_RECENT_ITEMS,
) {
  if (!item?.id) return getRecentlyViewed(userId);

  const current = getRecentlyViewed(userId);
  const filtered = current.filter((entry) => entry.id !== item.id);
  const updated = [item, ...filtered].slice(0, maxItems);

  localStorage.setItem(getStorageKey(userId), JSON.stringify(updated));
  return updated;
}

export function clearRecentlyViewed(userId) {
  localStorage.removeItem(getStorageKey(userId));
}
