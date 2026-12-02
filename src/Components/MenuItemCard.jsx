import { useAuth } from "../hooks/useAuth.js";
import { useRecent } from "../hooks/useRecent.js";
import { recordRecentlyViewed } from "../services/recent.js";
import { memo } from "react";

function MenuItemCard({ item, vendorId, onAdd }) {
  const { user } = useAuth();
  const { recentItems } = useRecent();

  const handleAddClick = async () => {
    if (user?.uid) {
      try {
        await recordRecentlyViewed(user.uid, recentItems, {
          ...item,
          vendorId,
        });
      } catch (err) {
        console.error("Could not update recently viewed items:", err);
      }
    }

    onAdd(item);
  };

  return (
    <article className="card menu-card">
      <div className="thumb" aria-hidden="true">
        {item.name.charAt(0)}
      </div>
      <p className="tag">{item.category}</p>
      <h3>{item.name}</h3>
      <p className="muted">{item.description}</p>
      <p className="price">RM {Number(item.price ?? 0).toFixed(2)}</p>

      <button
        className="btn"
        disabled={!item.available}
        onClick={handleAddClick}
      >
        {item.available ? "Add to cart" : "Sold out"}
      </button>
    </article>
  );
}

export default memo(MenuItemCard);
