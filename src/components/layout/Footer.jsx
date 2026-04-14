export default function Footer() {
  return (
    <footer className="mt-16 border-t border-[var(--border)] bg-[var(--card)]">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 lg:grid-cols-4 lg:px-8">
        <div>
          <h3 className="text-xl font-extrabold">ShopHub</h3>
          <p className="mt-3 text-sm text-[var(--muted)]">
            Modern multi-vendor marketplace UI built with React and Tailwind CSS.
          </p>
        </div>
        <div>
          <h4 className="font-bold">Marketplace</h4>
          <ul className="mt-4 space-y-2 text-sm text-[var(--muted)]">
            <li>Products</li>
            <li>Stores</li>
            <li>Deals</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold">Support</h4>
          <ul className="mt-4 space-y-2 text-sm text-[var(--muted)]">
            <li>Contact</li>
            <li>Shipping</li>
            <li>Returns</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold">For Vendors</h4>
          <p className="mt-4 text-sm text-[var(--muted)]">
            Join the platform and manage your store from a dedicated dashboard.
          </p>
        </div>
      </div>
    </footer>
  );
}
