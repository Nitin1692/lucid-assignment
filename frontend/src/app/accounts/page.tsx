"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { addAccount, getAccounts } from "@/lib/api";

type Account = {
  _id: string;
  name: string;
  host: string;
  port: number;
  secure: boolean;
  authType: string;
  user?: string;
  createdAt: string;
};

export default function AccountsPage() {
  const [form, setForm] = useState({
    name: "",
    host: "",
    port: 993,
    secure: true,
    authType: "PLAIN",
    user: "",
    pass: "",
  });
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const fetchAccounts = async () => {
    try {
      const res = await getAccounts();
      if (res.ok) setAccounts(res.data);
    } catch (err) {
      console.error("Failed to fetch accounts", err);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async () => {
    if (!form.user || !form.pass) return;
    await addAccount(form);
    setForm({ name: "", host: "", port: 993, secure: true, authType: "PLAIN", user: "", pass: "" });
    await fetchAccounts();
  };

  const goToEmails = (accountId: string) => {
    router.push(`/emails/${accountId}`);
  };

  useEffect(() => {
    fetchAccounts();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">📧 Manage Accounts</h1>

      {/* Add account form */}
      <div className="grid gap-2 mb-6">
        <input
          type="text"
          placeholder="Account name"
          className="border px-3 py-2 rounded"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          type="text"
          placeholder="IMAP host"
          className="border px-3 py-2 rounded"
          value={form.host}
          onChange={(e) => setForm({ ...form, host: e.target.value })}
        />
        <input
          type="number"
          placeholder="Port"
          className="border px-3 py-2 rounded"
          value={form.port}
          onChange={(e) => setForm({ ...form, port: Number(e.target.value) })}
        />
        <input
          type="text"
          placeholder="Auth type (e.g. PLAIN, LOGIN, OAUTH2)"
          className="border px-3 py-2 rounded"
          value={form.authType}
          onChange={(e) => setForm({ ...form, authType: e.target.value })}
        />
        <input
          type="email"
          placeholder="User email"
          className="border px-3 py-2 rounded"
          value={form.user}
          onChange={(e) => setForm({ ...form, user: e.target.value })}
        />
        <input
          type="password"
          placeholder="App password"
          className="border px-3 py-2 rounded"
          value={form.pass}
          onChange={(e) => setForm({ ...form, pass: e.target.value })}
        />

        <button
          onClick={handleAdd}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Add Account
        </button>
      </div>

      {/* List accounts */}
      {loading ? (
        <p>Loading accounts...</p>
      ) : accounts.length === 0 ? (
        <p className="text-gray-500">No accounts yet.</p>
      ) : (
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-4 py-2">Name</th>
              <th className="border px-4 py-2">Host</th>
              <th className="border px-4 py-2">Auth Type</th>
              <th className="border px-4 py-2">User</th>
              <th className="border px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {accounts.map((acc) => (
              <tr key={acc._id}>
                <td className="border px-4 py-2">{acc.name}</td>
                <td className="border px-4 py-2">{acc.host}</td>
                <td className="border px-4 py-2">{acc.authType}</td>
                <td className="border px-4 py-2">{acc.user || "-"}</td>
                <td className="border px-4 py-2 text-center">
                  <button
                    onClick={() => goToEmails(acc._id)}
                    className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                  >
                    View Emails
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
