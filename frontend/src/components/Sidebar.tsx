import Link from 'next/link';

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white shadow h-screen p-4">
      <h2 className="text-xl font-bold mb-6">Lucid Growth</h2>
      <nav className="flex flex-col gap-3">
        <Link href="/">🏠 Dashboard</Link>
        <Link href="/accounts">📧 Accounts</Link>
        <Link href="/search">🔍 Search</Link>
      </nav>
    </aside>
  );
}
