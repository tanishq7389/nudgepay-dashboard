import { invoices } from "../data/invoices"

export default function InvoiceTable() {
  return (
    <div className="bg-white rounded-xl shadow-sm">
      <div className="p-4 border-b font-semibold">
        Invoices
      </div>

      <table className="w-full text-sm">
        <thead className="bg-gray-50 text-gray-500">
          <tr>
            <th className="p-3 text-left">Invoice</th>
            <th className="p-3 text-left">Client</th>
            <th className="p-3 text-left">Amount</th>
            <th className="p-3 text-left">Status</th>
            <th className="p-3 text-left">Due</th>
          </tr>
        </thead>

        <tbody>
          {invoices.map((inv) => (
            <tr key={inv.id} className="border-t">
              <td className="p-3 font-medium">
                {inv.id}
              </td>
              <td className="p-3">{inv.client}</td>
              <td className="p-3">{inv.amount}</td>
              <td className="p-3">
                <span
                  className={`px-3 py-1 rounded-full text-xs ${
                    inv.status === "Paid"
                      ? "bg-green-100 text-green-700"
                      : inv.status === "Pending"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {inv.status}
                </span>
              </td>
              <td className="p-3">{inv.due}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
