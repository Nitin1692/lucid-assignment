export default function EmailCard({ email }: { email: any }) {
  return (
    <div className="bg-white shadow rounded p-4">
      <h3 className="font-semibold">{email.subject}</h3>
      <p className="text-sm text-gray-600">{email.from?.[0]?.address}</p>
      <p className="text-xs text-gray-400">
        {new Date(email.date).toLocaleString()}
      </p>
    </div>
  );
}
