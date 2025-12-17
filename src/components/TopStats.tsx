export default function TopStats() {
  return (
    <div className="grid grid-cols-4 gap-4 mb-6">
      <Stat title="Total Revenue" value="₹1,67,500" />
      <Stat title="Paid" value="₹91,800" />
      <Stat title="Pending" value="₹33,700" />
      <Stat title="Overdue" value="₹42,000" />
    </div>
  )
}

function Stat({
  title,
  value,
}: {
  title: string
  value: string
}) {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-2xl font-semibold mt-2">
        {value}
      </p>
    </div>
  )
}
