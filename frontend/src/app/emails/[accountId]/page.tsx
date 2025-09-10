"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getEmails } from "@/lib/api";

type Email = {
  _id: string;
  subject: string;
  from: { name?: string; address: string }[];
  to: { name?: string; address: string }[];
  date: string;
};

export default function EmailsPage() {
  const params = useParams();
  const accountId = params?.accountId as string;

  const [emails, setEmails] = useState<Email[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  const fetchEmails = async () => {
    setLoading(true);
    try {
      const res = await getEmails(accountId, page, 20);
      if (res.ok) setEmails(res.data);
    } catch (err) {
      console.error("Failed to fetch emails", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (accountId) fetchEmails();
  }, [accountId, page]);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">📨 Emails (Page {page})</h1>

      {loading ? (
        <p>Loading emails...</p>
      ) : emails.length === 0 ? (
        <p className="text-gray-500">No emails found.</p>
      ) : (
        <ul className="space-y-3 mb-6">
          {emails.map((email) => (
            <li
              key={email._id}
              className="border p-4 rounded shadow-sm hover:bg-gray-50"
            >
              <h2 className="font-semibold">{email.subject || "(No Subject)"}</h2>
              <p className="text-sm text-gray-600">
                From: {email.from?.map((f) => f.address).join(", ")}
              </p>
              <p className="text-sm text-gray-600">
                To: {email.to?.map((t) => t.address).join(", ")}
              </p>
              <p className="text-xs text-gray-500">
                Date: {new Date(email.date).toLocaleString()}
              </p>
            </li>
          ))}
        </ul>
      )}

      {/* Pagination Controls */}
      <div className="flex justify-between">
        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
          className={`px-4 py-2 rounded ${
            page === 1
              ? "bg-gray-300 text-gray-600 cursor-not-allowed"
              : "bg-blue-600 text-white hover:bg-blue-700"
          }`}
        >
          Previous
        </button>

        <button
          onClick={() => setPage((p) => p + 1)}
          disabled={emails.length < 20} // disable if less than limit means no more pages
          className={`px-4 py-2 rounded ${
            emails.length < 20
              ? "bg-gray-300 text-gray-600 cursor-not-allowed"
              : "bg-blue-600 text-white hover:bg-blue-700"
          }`}
        >
          Next
        </button>
      </div>
    </div>
  );
}
