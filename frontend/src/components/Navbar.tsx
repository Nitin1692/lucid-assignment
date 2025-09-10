export default function Navbar() {
  return (
    <header className="bg-white shadow p-4 flex justify-between items-center">
      <h1 className="text-lg font-bold">Lucid Growth Dashboard</h1>
      <button className="bg-red-500 text-white px-3 py-1 rounded">
        Logout
      </button>
    </header>
  );
}
