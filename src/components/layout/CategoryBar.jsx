import { NavLink } from "react-router-dom";
import { categories } from "../../data/mockData";

export default function CategoryBar() {
  return (
    <div className="border-b border-[var(--border)] bg-[var(--card)] shadow-sm animate-fadeUp">
      <div className="mx-auto flex max-w-7xl items-center gap-3 overflow-x-auto px-4 py-3 scrollbar-hide lg:px-8">
        <button className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] text-[var(--text)] transition hover:-translate-y-0.5 hover:shadow-soft">
          ←
        </button>
        <button className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] text-[var(--text)] transition hover:-translate-y-0.5 hover:shadow-soft">
          ☰
        </button>

        {categories.slice(0, 6).map((item) => (
          <NavLink
            key={item.slug}
            to={item.slug === "all" ? "/products" : `/products?category=${item.slug}`}
            className={({ isActive }) =>
              `whitespace-nowrap rounded-lg px-4 py-2 text-sm font-semibold transition ${
                isActive
                  ? "bg-orange-50 text-orange-600"
                  : "text-[var(--text)] hover:bg-orange-50 hover:text-orange-600"
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}
      </div>
    </div>
  );
}
