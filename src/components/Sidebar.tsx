export function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r p-6">
      <h1 className="text-2xl font-bold text-purple-600 mb-8">
        NudgePay
      </h1>

      <nav className="space-y-4 text-gray-700">
        <div className="font-semibold text-purple-600">
          Dashboard
        </div>
        <div>Invoices</div>
        <div>Clients</div>
        <div>Nudges</div>
        <div>Analytics</div>
        <div>Settings</div>
      </nav>
    </aside>
  )
}
