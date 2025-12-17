import SetupCard from "./SetupCard"

export default function RightPanel() {
  return (
    <div className="w-80">
      <SetupCard />

      <div className="bg-white p-4 rounded-xl shadow-sm">
        <h3 className="font-semibold mb-3">
          Recent Activity
        </h3>

        <ul className="text-sm text-gray-600 space-y-2">
          <li>Invoice INV-001 paid</li>
          <li>Reminder sent to Flipkart</li>
          <li>Invoice INV-003 overdue</li>
        </ul>
      </div>
    </div>
  )
}
