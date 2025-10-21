import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <section className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold tracking-tight">Welcome to Advanced E‑Commerce</h1>
        <nav className="flex items-center gap-3 text-sm">
          <Link href="/catalog" className="hover:underline">Catalog</Link>
          <Link href="/cart" className="hover:underline">Cart</Link>
          <Link href="/admin" className="hover:underline">Admin</Link>
        </nav>
      </section>

      <section className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[1,2,3,4,5,6].map((i) => (
          <div key={i} className="rounded-lg border p-4">
            <div className="aspect-[4/3] w-full rounded-md bg-gradient-to-br from-gray-100 to-gray-200" />
            <div className="mt-3">
              <div className="font-medium">Product {i}</div>
              <div className="text-sm text-gray-600">Introductory description goes here.</div>
              <button className="mt-3 inline-flex items-center rounded-md bg-gray-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-gray-800">Add to cart</button>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
