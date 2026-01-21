"use client";

import { Download,DollarSign, TrendingUp, AlertCircle, } from "lucide-react";

export default function PaymentsPage() {
  return (
    <div className=" space-y-6">

      {/* ================= HEADER ================= */}
      <div>
        <h1 className="text-3xl font-semibold text-gray-900">
          Payments
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Manage invoices, payments, and receipts
        </p>
      </div>

      {/* ================= SUMMARY CARDS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <SummaryCard
          title="Total Revenue"
          value="$4,500"
          sub="+12.5% from last month"
          color="text-green-600"
          icon={<DollarSign className="text-green-600" size={18} />}
          bg="bg-green-100"
        />
        <SummaryCard
          title="Pending Dues"
          value="$2,000"
          color="text-gray-900"
          icon={<TrendingUp className="text-amber-600" size={18} />}
          bg="bg-yellow-100"
        />
        <SummaryCard
          title="Overdue"
          value="$750"
          color="text-red-600"
          icon={<AlertCircle className="text-red-600" size={18} />}
          bg="bg-red-100"
        />
      </div>

      {/* ================= TABLE ================= */}
      <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">

        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-500">
            <tr>
              <th className="text-left px-4 py-3">Student</th>
              <th className="text-left px-4 py-3">Type</th>
              <th className="text-left px-4 py-3">Amount</th>
              <th className="text-left px-4 py-3">Status</th>
              <th className="text-left px-4 py-3">Due Date</th>
              <th className="text-left px-4 py-3">Paid Date</th>
              <th className="text-left px-4 py-3">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {payments.map((p) => (
              <tr key={p.email} className="hover:bg-gray-50">

                {/* Student */}
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-medium">
                      {p.name[0]}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">
                        {p.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {p.email}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="px-4 py-3 text-gray-900">
                  {p.type}
                </td>

                <td className="px-4 py-3 font-medium text-gray-900">
                  {p.amount}
                </td>

                <td className="px-4 py-3">
                  <StatusBadge status={p.status} />
                </td>

                <td className="px-4 py-3 text-gray-900">
                  {p.dueDate}
                </td>

                <td className="px-4 py-3 text-gray-900">
                  {p.paidDate}
                </td>

                <td className="px-4 py-3">
                  {p.status === "paid" ? (
                    <Download
                      size={18}
                      className="cursor-pointer text-gray-500 hover:text-blue-600"
                    />
                  ) : (
                    <button className="bg-blue-600 text-white text-xs px-3 py-1 rounded-full hover:bg-blue-700">
                      Mark Paid
                    </button>
                  )}
                </td>

              </tr>
            ))}
          </tbody>
        </table>

        {/* ================= FOOTER ================= */}
        <div className="flex items-center justify-between px-4 py-3 text-sm text-gray-500">
          <span>Showing 5 of 5 payments</span>
          <div className="flex gap-2">
            <button className="px-3 py-1 border rounded-lg">
              Previous
            </button>
            <button className="px-3 py-1 border rounded-lg">
              Next
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}

/* ================= SMALL COMPONENTS ================= */

function SummaryCard({ title, value, sub, color, bg, icon }) {
  return (
    <div className="bg-white border rounded-2xl p-4 flex justify-between">
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <p className={`text-xl font-semibold mt-1 ${color}`}>
          {value}
        </p>
        {sub && (
          <p className="text-xs text-green-600 mt-1">
            ↑ {sub}
          </p>
        )}
      </div>
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${bg || "bg-gray-50"}`}>
          {icon}
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    pending: "bg-blue-100 text-blue-700",
    partial: "bg-yellow-100 text-yellow-700",
    overdue: "bg-red-100 text-red-600",
    paid: "bg-green-100 text-green-700",
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-medium ${styles[status]}`}
    >
      {status}
    </span>
  );
}

/* ================= DATA ================= */

const payments = [
  {
    name: "Sarah Johnson",
    email: "sarah.j@email.com",
    type: "Service Fee",
    amount: "$1,500",
    status: "pending",
    dueDate: "12/30/2024",
    paidDate: "-",
  },
  {
    name: "Michael Chen",
    email: "michael.c@email.com",
    type: "Service Fee",
    amount: "$500",
    status: "partial",
    dueDate: "12/25/2024",
    paidDate: "-",
  },
  {
    name: "Priya Sharma",
    email: "priya.s@email.com",
    type: "Application Fee",
    amount: "$750",
    status: "overdue",
    dueDate: "12/15/2024",
    paidDate: "-",
  },
  {
    name: "James Anderson",
    email: "james.a@email.com",
    type: "Service Fee",
    amount: "$2,000",
    status: "paid",
    dueDate: "-",
    paidDate: "11/10/2024",
  },
  {
    name: "Emma Wilson",
    email: "emma.w@email.com",
    type: "Service Fee",
    amount: "$2,500",
    status: "paid",
    dueDate: "-",
    paidDate: "10/15/2024",
  },
];
