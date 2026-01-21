"use client";

import { Search, Eye, ChevronDown, Calendar } from "lucide-react";

export default function VisaProcessingPage() {
  return (
    <div className="space-y-6">

      {/* ================= HEADER ================= */}
      <div>
        <h1 className="text-3xl font-semibold text-gray-900">
          Visa Processing
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Track visa applications and interview schedules
        </p>
      </div>

      {/* ================= FILTER BAR ================= */}
      <div className="flex flex-col lg:flex-row gap-4">

        {/* Search */}
        <div className="relative w-full lg:max-w-sm">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            placeholder="Search by name, phone, or email"
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 text-sm text-black"
          />
        </div>

        <FilterSelect label="All Stages" />
        <FilterSelect label="All Countries" />
      </div>

      {/* ================= TABLE ================= */}
      <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">

        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-500">
            <tr>
              <th className="text-left px-4 py-3">Student</th>
              <th className="text-left px-4 py-3">Embassy</th>
              <th className="text-left px-4 py-3">Biometrics Date</th>
              <th className="text-left px-4 py-3">Interview Date</th>
              <th className="text-left px-4 py-3">Status</th>
              <th className="text-left px-4 py-3">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {visaApplications.map((v) => (
              <tr key={v.email} className="hover:bg-gray-50">

                {/* Student */}
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-medium">
                      {v.name[0]}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">
                        {v.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {v.email}
                      </p>
                    </div>
                  </div>
                </td>

                {/* Embassy */}
                <td className="px-4 py-3 text-gray-900">
                  {v.embassy}
                </td>

                {/* Biometrics */}
                <td className="px-4 py-3 text-gray-900">
                  <div className="flex items-center gap-2">
                    <Calendar size={14} className="text-gray-400" />
                    {v.biometrics}
                  </div>
                </td>

                {/* Interview */}
                <td className="px-4 py-3 text-gray-900">
                  <div className="flex items-center gap-2">
                    <Calendar size={14} className="text-gray-400" />
                    {v.interview}
                  </div>
                </td>

                {/* Status */}
                <td className="px-4 py-3">
                  <StatusBadge status={v.status} />
                </td>

                {/* Actions */}
                <td className="px-4 py-3">
                  <Eye
                    size={16}
                    className="cursor-pointer text-gray-500 hover:text-blue-600"
                  />
                </td>

              </tr>
            ))}
          </tbody>
        </table>

        {/* ================= FOOTER ================= */}
        <div className="flex items-center justify-between px-4 py-3 text-sm text-gray-500">
          <span>
            Showing 1 to 2 of 2 visa applications
          </span>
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

function FilterSelect({ label }) {
  return (
    <button className="flex items-center justify-between gap-2 px-4 py-2 rounded-lg border border-gray-200 text-sm text-gray-600 bg-white w-full lg:w-48">
      {label}
      <ChevronDown size={16} />
    </button>
  );
}

function StatusBadge({ status }) {
  const styles = {
    interview: "bg-yellow-100 text-yellow-700",
    approved: "bg-green-100 text-green-700",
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

const visaApplications = [
  {
    name: "Sarah Johnson",
    email: "sarah.j@email.com",
    embassy: "Canadian Embassy - New York",
    biometrics: "12/5/2024",
    interview: "12/22/2024",
    status: "interview",
  },
  {
    name: "Michael Chen",
    email: "michael.c@email.com",
    embassy: "Canadian High Commission - Delhi",
    biometrics: "11/10/2024",
    interview: "11/25/2024",
    status: "approved",
  },
];
