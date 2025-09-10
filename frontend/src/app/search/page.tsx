'use client';
import { useState, useEffect } from 'react';
import { searchEmails } from '@/lib/api';
import EmailCard from '@/components/EmailCard';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (resetPage = true) => {
    if (!query) return;
    setLoading(true);

    try {
      const res = await searchEmails(query, resetPage ? 1 : page, 20);
      setResults(res || []);
      if (resetPage) setPage(1);
    } catch (err) {
      console.error('Search failed:', err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch results when page changes (but only if query exists)
  useEffect(() => {
    if (query) {
      handleSearch(false);
    }
  }, [page]);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">🔍 Search Emails</h1>
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          className="border px-3 py-2 rounded flex-1"
          placeholder="Search emails..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button
          onClick={() => handleSearch(true)}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Search
        </button>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <>
          <div className="grid gap-4 mb-6">
            {results.map((email) => (
              <EmailCard key={email._id} email={email} />
            ))}
          </div>

          {/* Pagination */}
          {results.length > 0 && (
            <div className="flex justify-between">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className={`px-4 py-2 rounded ${
                  page === 1
                    ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                Previous
              </button>

              <button
                onClick={() => setPage((p) => p + 1)}
                disabled={results.length < 20}
                className={`px-4 py-2 rounded ${
                  results.length < 20
                    ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
