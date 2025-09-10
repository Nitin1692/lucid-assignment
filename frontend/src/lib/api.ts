const API_BASE = 'https://lucid-assignment.onrender.com';

export async function getEmails(accountId: string, page: number, limit = 20) {
  const res = await fetch(
    `${API_BASE}/imap/emails/${accountId}?page=${page}&limit=${limit}`
  );
  return res.json();
}

export async function searchEmails(query: string, page = 1, limit = 20) {
  const res = await fetch(
    `${API_BASE}/search?q=${encodeURIComponent(query)}&page=${page}&limit=${limit}`
  );
  const data = await res.json();
  return data.data;
}

export async function getAnalytics(accountId: string, page = 1, limit = 20) {
  const res = await fetch(
    `${API_BASE}/analytics/${accountId}?page=${page}&limit=${limit}`
  );
  const data = await res.json();
  return data.data;
}

export async function addAccount(payload: any) {
  const res = await fetch(`${API_BASE}/imap/accounts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return res.json();
}

export async function getAccounts() {
  const res = await fetch(`${API_BASE}/imap/accounts`);
  return res.json();
}
