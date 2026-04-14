import Navbar from "../components/layout/Navbar";
import CategoryBar from "../components/layout/CategoryBar";
import Footer from "../components/layout/Footer";

export default function Account() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <Navbar />
      <CategoryBar />
      <main className="mx-auto max-w-5xl px-4 py-8 lg:px-8">
        <div className="grid gap-6 md:grid-cols-[280px_1fr]">
          <aside className="rounded-[2rem] border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-orange-100 text-2xl font-bold text-orange-600">
              A
            </div>
            <h2 className="mt-4 text-center text-2xl font-extrabold">Amani User</h2>
            <p className="mt-1 text-center text-[var(--muted)]">amani@example.com</p>
          </aside>

          <section className="rounded-[2rem] border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm">
            <h1 className="text-3xl font-extrabold">Account Settings</h1>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <input className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 outline-none" defaultValue="Amani" />
              <input className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 outline-none" defaultValue="User" />
              <input className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 outline-none md:col-span-2" defaultValue="amani@example.com" />
              <input className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 outline-none md:col-span-2" defaultValue="+970 59 000 0000" />
            </div>
            <button className="mt-6 rounded-2xl bg-orange-500 px-6 py-3 font-semibold text-white">Save Changes</button>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
