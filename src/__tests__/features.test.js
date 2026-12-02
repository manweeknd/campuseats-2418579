import { describe, it, expect, beforeEach } from "vitest";
import {
  getRecentlyViewed,
  recordRecentlyViewed,
  clearRecentlyViewed,
} from "../features.js";

describe("features: recently viewed", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("stores items most-recent-first without duplicates", () => {
    recordRecentlyViewed("u1", { id: "m1", name: "Nasi Lemak Ayam" });
    recordRecentlyViewed("u1", { id: "m2", name: "Teh Tarik" });
    recordRecentlyViewed("u1", { id: "m1", name: "Nasi Lemak Ayam" });

    const items = getRecentlyViewed("u1");
    expect(items.map((item) => item.id)).toEqual(["m1", "m2"]);
  });

  it("caps the list at maxItems", () => {
    recordRecentlyViewed("u1", { id: "1", name: "Item 1" }, 2);
    recordRecentlyViewed("u1", { id: "2", name: "Item 2" }, 2);
    recordRecentlyViewed("u1", { id: "3", name: "Item 3" }, 2);

    const items = getRecentlyViewed("u1");
    expect(items).toHaveLength(2);
    expect(items.map((item) => item.id)).toEqual(["3", "2"]);
  });

  it("clears items for a user", () => {
    recordRecentlyViewed("u1", { id: "m1", name: "Nasi Lemak Ayam" });
    clearRecentlyViewed("u1");

    expect(getRecentlyViewed("u1")).toEqual([]);
  });
});
