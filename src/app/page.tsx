'use client';

import React from 'react';
import { Bell, Plus, Search } from 'lucide-react';

/* ---------------- TYPES ---------------- */

type StatCardProps = {
  title: string;
  value: string;
  sub: string;
};

type InvoiceRowProps = {
  client: string;
  amount: string;
  due: string;
  status: 'Paid' | 'Overdue' | 'Viewed' | 'Sent';
  channel: string;
  nudge: string;
};

type SidebarItemProps = {
  label: string;
  active?: boolean;
};

type FilterProps = {
  label: string;
};

type NudgeItemProps = {
  client: string;
  amount: string;
  action: string;
};

/* ---------------- PAGE ---------------- */

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* SIDEBAR */}
      <aside className="w-64 bg-white border-r px-6 py-6">
        <h1 className="text-2xl font-bold text-purple-600 mb-10">
          NudgePay
        </h1>

        <nav className="space-y-2 text-sm">
          <SidebarItem label="Dashboard" active />
          <SidebarItem label="Invoices" />
          <SidebarItem label="Clients" />
          <SidebarItem label="Nudges" />
          <SidebarItem label="Analytics" />
          <SidebarItem label="Settings" />
        </nav>

        <div className="mt-10 text-xs text-gray-500">
          <p className="font-medium">WhatsApp connected</p>
          <span className="text-green-600 font-semibold">
            ● Live
          </span>
        </div>
      </aside>

      {/* MAIN */}
      <main className="flex-1 p-8">
        {/* HEADER */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold">
              Today&apos;s payouts, at a glance
            </h2>
            <p className="text-gray-500 text-sm">
              You&apos;re on track. One gentle nudge at a time.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 border px-3 py-2 rounded-md text-sm">
              <Bell size={16} />
              View reminders
            </button>

            <button className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-md text-sm">
              <Plus size={16} />
              Create invoice
            </button>
          </div>
        </div>

        {/* SEARCH */}
        <div className="flex items-center gap-3 mb-6">
          <div className="flex items-center bg-white border rounded-md px-3 py-2 w-96">
            <Search size={16} className="text-gray-400 mr-2" />
            <input
              placeholder="Search by client, invoice, or amount"
              className="outline-none text-sm w-full"
            />
          </div>

          <Filter label="All" />
          <Filter label="Overdue" />
          <Filter label="This month" />
        </div>

        {/* STATS */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total outstanding"
            value="₹1,24,800"
            sub="12 active invoices"
          />
          <StatCard
            title="Paid this month"
            value="₹72,300"
            sub="Avg. 3.2 days to pay"
          />
          <StatCard
            title="Overdue invoices"
            value="5"
            sub="Next nudge in 2 hrs"
          />
          <StatCard
            title="Active clients"
            value="19"
            sub="Top 5 pay within 24h"
          />
        </div>

        {/* CONTENT GRID */}
        <div className="grid grid-cols-3 gap-6">
          {/* INVOICES */}
          <div className="col-span-2 bg-white rounded-xl border p-6">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="font-semibold text-lg">
                  Invoices
                </h3>
                <p className="text-sm text-gray-500">
                  Keep things moving. The calm way.
                </p>
              </div>

              <span className="text-purple-600 text-sm cursor-pointer">
                View all
              </span>
            </div>

            <table className="w-full text-sm">
              <thead className="text-gray-500 border-b">
                <tr>
                  <th className="text-left py-2">Client</th>
                  <th className="text-center">Amount</th>
                  <th className="text-center">Due date</th>
                  <th className="text-center">Status</th>
                  <th className="text-center">Channel</th>
                  <th className="text-center">Last nudge</th>
                </tr>
              </thead>

              <tbody>
                <InvoiceRow
                  client="Prism Media Co."
                  amount="₹32,000"
                  due="Due today"
                  status="Sent"
                  channel="WhatsApp"
                  nudge="Next in 2 hrs"
                />
                <InvoiceRow
                  client="Riverbank Labs"
                  amount="₹18,500"
                  due="3 days overdue"
                  status="Overdue"
                  channel="Share link"
                  nudge="Seen • 7:42 pm"
                />
                <InvoiceRow
                  client="Studio Kyo"
                  amount="₹9,800"
                  due="In 2 days"
                  status="Viewed"
                  channel="WhatsApp"
                  nudge="Tomorrow • 10:00"
                />
                <InvoiceRow
                  client="Lighthouse HR"
                  amount="₹24,400"
                  due="7 days overdue"
                  status="Overdue"
                  channel="WhatsApp"
                  nudge="Paused for 3 days"
                />
                <InvoiceRow
                  client="Mango Tree Cafe"
                  amount="₹15,600"
                  due="Paid"
                  status="Paid"
                  channel="Share link"
                  nudge="Settled • 2 days ago"
                />
              </tbody>
            </table>
          </div>

          {/* RIGHT PANEL */}
          <div className="space-y-6">
            <div className="bg-white border rounded-xl p-5">
              <h4 className="font-semibold mb-3">
                Upcoming & overdue nudges
              </h4>

              <NudgeItem
                client="Riverbank Labs"
                amount="₹18,500"
                action="Send now instead"
              />
              <NudgeItem
                client="Lighthouse HR"
                amount="₹24,400"
                action="Edit message"
              />
              <NudgeItem
                client="Mango Tree Cafe"
                amount="₹15,600"
                action="Send thank-you"
              />
            </div>

            <div className="bg-white border rounded-xl p-5">
              <h4 className="font-semibold mb-2">
                WhatsApp status
              </h4>
              <p className="text-sm text-gray-600 mb-3">
                Connected as +91 • Personal number
              </p>

              <div className="flex justify-between items-center">
                <span className="text-sm">
                  Nudge queue is healthy
                </span>
                <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                  Auto
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* SETUP */}
        <div className="mt-8 bg-purple-600 text-white rounded-xl p-6 flex justify-between items-center">
          <div>
            <h3 className="text-lg font-semibold">
              Get NudgePay fully set up
            </h3>
            <p className="text-sm opacity-90">
              Finish setup in under 2 minutes
            </p>
          </div>

          <button className="bg-white text-purple-600 px-4 py-2 rounded-md font-medium">
            Continue
          </button>
        </div>
      </main>
    </div>
  );
}

/* ---------------- SMALL COMPONENTS ---------------- */

function SidebarItem({
  label,
  active = false,
}: SidebarItemProps) {
  return (
    <div
      className={`px-3 py-2 rounded-md cursor-pointer ${
        active
          ? 'bg-purple-100 text-purple-700 font-medium'
          : 'text-gray-600 hover:bg-gray-100'
      }`}
    >
      {label}
    </div>
  );
}

function Filter({ label }: FilterProps) {
  return (
    <span className="px-3 py-1 border rounded-full text-sm cursor-pointer">
      {label}
    </span>
  );
}

function StatCard({
  title,
  value,
  sub,
}: StatCardProps) {
  return (
    <div className="bg-white rounded-xl border p-5">
      <p className="text-sm text-gray-500">{title}</p>
      <h3 className="text-2xl font-bold mt-1">
        {value}
      </h3>
      <p className="text-xs text-gray-400 mt-1">
        {sub}
      </p>
    </div>
  );
}

function InvoiceRow({
  client,
  amount,
  due,
  status,
  channel,
  nudge,
}: InvoiceRowProps) {
  const statusColor =
    status === 'Paid'
      ? 'bg-green-100 text-green-700'
      : status === 'Overdue'
      ? 'bg-red-100 text-red-600'
      : status === 'Viewed'
      ? 'bg-purple-100 text-purple-600'
      : 'bg-blue-100 text-blue-600';

  return (
    <tr className="border-b last:border-none">
      <td className="py-3">{client}</td>
      <td className="text-center">{amount}</td>
      <td className="text-center">{due}</td>
      <td className="text-center">
        <span
          className={`px-2 py-1 rounded-full text-xs ${statusColor}`}
        >
          {status}
        </span>
      </td>
      <td className="text-center text-gray-500">
        {channel}
      </td>
      <td className="text-center text-xs text-gray-500">
        {nudge}
      </td>
    </tr>
  );
}

function NudgeItem({
  client,
  amount,
  action,
}: NudgeItemProps) {
  return (
    <div className="flex justify-between items-center py-2 border-b last:border-none">
      <div>
        <p className="text-sm font-medium">{client}</p>
        <p className="text-xs text-gray-500">{amount}</p>
      </div>
      <span className="text-purple-600 text-xs cursor-pointer">
        {action}
      </span>
    </div>
  );
}
