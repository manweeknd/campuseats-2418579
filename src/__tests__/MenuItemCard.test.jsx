import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import MenuItemCard from "../Components/MenuItemCard.jsx";
import { useAuth } from "../hooks/useAuth.js";

vi.mock("../hooks/useAuth.js", () => ({ useAuth: vi.fn() }));

const item = {
  id: "x1",
  name: "Nasi Lemak Ayam",
  description: "Coconut rice",
  price: 7.5,
  category: "Rice",
  available: true,
};

describe("MenuItemCard", () => {
  beforeEach(() => {
    useAuth.mockReturnValue({ user: { uid: "u1" }, loading: false });
  });

  it("shows the name and the price with two decimals", () => {
    render(<MenuItemCard item={item} onAdd={() => {}} />);
    expect(screen.getByText("Nasi Lemak Ayam")).toBeInTheDocument();
    expect(screen.getByText("RM 7.50")).toBeInTheDocument();
  });

  it("calls onAdd with the item when Add to cart is clicked", async () => {
    const onAdd = vi.fn();
    render(<MenuItemCard item={item} vendorId="v1" onAdd={onAdd} />);
    await userEvent.click(screen.getByRole("button", { name: "Add to cart" }));

    await waitFor(() => {
      expect(onAdd).toHaveBeenCalledWith(item);
    });
  });

  it("disables the button when the item is sold out", () => {
    render(
      <MenuItemCard item={{ ...item, available: false }} onAdd={() => {}} />,
    );
    expect(screen.getByRole("button", { name: "Sold out" })).toBeDisabled();
  });
});
