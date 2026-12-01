import { useEffect, useState } from "react";
import { subscribeToRecent } from "../services/recent.js";
import { useAuth } from "./useAuth.js";

export function useRecent() {
  const { user } = useAuth();
  const [recentItems, setRecentItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!user?.uid) {
      setRecentItems([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    const unsubscribe = subscribeToRecent(
      user.uid,
      (items) => {
        setRecentItems(items);
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      },
    );

    return unsubscribe;
  }, [user?.uid]);

  return { recentItems, loading, error };
}
