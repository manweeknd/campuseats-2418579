import VendorCard from "../Components/VendorCard.jsx";
import RecentlyViewedSection from "../Components/RecentlyViewedSection.jsx";
import { useVendors } from "../hooks/useVendors.js";
import { Loading, ErrorMessage } from "../Components/Status.jsx";

export default function HomePage() {
  const { vendors, loading, error, reload } = useVendors();

  return (
    <div className="home-page container">
      <section
        className="hero-section card"
        style={{ marginBottom: "2rem", padding: "2rem" }}
      >
        <h2>Welcome to CampusEats</h2>
        <p className="muted">
          Discover food stalls, cafes, and campus bookstores right from your
          device.
        </p>
      </section>

      <section className="vendors-section">
        <h3 className="section-title">Campus Vendors</h3>
        {loading && <Loading />}
        {error && <ErrorMessage message={error} onRetry={reload} />}
        {!loading && !error && (
          <div className="grid">
            {vendors.map((vendor) => (
              <VendorCard key={vendor.id} vendor={vendor} />
            ))}
          </div>
        )}
      </section>

      <RecentlyViewedSection />
    </div>
  );
}
