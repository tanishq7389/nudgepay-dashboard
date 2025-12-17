export default function SetupCard() {
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm mb-4">
      <h3 className="font-semibold mb-3">
        Complete setup
      </h3>

      <ul className="text-sm text-gray-600 space-y-2">
        <li>✅ Add business details</li>
        <li>✅ Connect bank account</li>
        <li>⬜ Create first invoice</li>
        <li>⬜ Enable reminders</li>
      </ul>
    </div>
  )
}
