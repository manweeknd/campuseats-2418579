import { doc, onSnapshot, setDoc } from "firebase/firestore";
import { db } from "../firebase.js";

const MAX_RECENT = 5;

export function subscribeToRecent(uid, onData, onError) {
  if (!uid) {
    onData([]);
    return () => {};
  }

  return onSnapshot(
    doc(db, "recent", uid),
    (snap) => {
      const items = snap.exists() ? (snap.data()?.items ?? []) : [];
      onData(Array.isArray(items) ? items.slice(0, MAX_RECENT) : []);
    },
    onError,
  );
}

export async function recordRecentlyViewed(uid, currentItems, newItem) {
  if (!uid || !newItem?.id) return;

  const entry = {
    id: newItem.id,
    name: newItem.name ?? "",
    description: newItem.description ?? "",
    price: Number(newItem.price ?? 0),
    category: newItem.category ?? "",
    vendorId: newItem.vendorId ?? newItem.vendor_id ?? "",
    vendorName: newItem.vendorName ?? "",
    viewedAt: Date.now(),
  };

  const withoutDuplicate = (currentItems ?? []).filter(
    (item) => item.id !== entry.id,
  );
  const updated = [entry, ...withoutDuplicate].slice(0, MAX_RECENT);

  await setDoc(doc(db, "recent", uid), { items: updated }, { merge: true });
}
