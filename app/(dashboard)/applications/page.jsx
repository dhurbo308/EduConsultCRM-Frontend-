"use client";

import { Search, Eye, ChevronDown } from "lucide-react";

export default function ApplicationsPage() {
  return (
    <div className=" space-y-6">

      {/* ================= HEADER ================= */}
      <div>
        <h1 className="text-3xl font-semibold text-gray-900">
          Applications
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Manage all student records and applications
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
              <th className="text-left px-4 py-3">Country</th>
              <th className="text-left px-4 py-3">University</th>
              <th className="text-left px-4 py-3">Course</th>
              <th className="text-left px-4 py-3">Status</th>
              <th className="text-left px-4 py-3">Submitted</th>
              <th className="text-left px-4 py-3">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {applications.map((app) => (
              <tr key={app.email} className="hover:bg-gray-50">

                {/* Student */}
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-medium">
                      {app.name[0]}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">
                        {app.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {app.email}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="px-4 py-3 text-gray-900">
                  {app.country}
                </td>

                <td className="px-4 py-3 text-gray-900">
                  {app.university}
                </td>

                <td className="px-4 py-3 text-gray-900">
                  {app.course}
                </td>

                <td className="px-4 py-3">
                  <StatusBadge status={app.status} />
                </td>

                <td className="px-4 py-3 text-gray-900">
                  {app.submitted}
                </td>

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
            Showing 1 to 4 of 4 applications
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
    "offer accepted": "bg-green-100 text-green-700",
    "offer received": "bg-yellow-100 text-yellow-700",
    applied: "bg-blue-100 text-blue-600",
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

const applications = [
  {
    name: "Sarah Johnson",
    email: "sarah.j@email.com",
    country: "Canada",
    university: "University of Toronto",
    course: "MSc Computer Science",
    status: "offer accepted",
    submitted: "12/10/2024",
  },
  {
    name: "Michael Chen",
    email: "michael.c@email.com",
    country: "UK",
    university: "Imperial College London",
    course: "MBA",
    status: "offer received",
    submitted: "12/18/2024",
  },
  {
    name: "Priya Sharma",
    email: "priya.s@email.com",
    country: "Australia",
    university: "MIT",
    course: "MS Data Science",
    status: "applied",
    submitted: "12/15/2024",
  },
  {
    name: "James Anderson",
    email: "james.a@email.com",
    country: "USA",
    university: "McGill University",
    course: "MEng Software Engineering",
    status: "offer accepted",
    submitted: "12/12/2024",
  },
];
