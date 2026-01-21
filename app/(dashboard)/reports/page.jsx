"use client";

import { useMemo, useState } from "react";
import { Card, CardContent } from "@/app/components/ui/Card";
import {
  Search,
  SlidersHorizontal,
  Download,
  FileDown,
  ArrowDownToLine,
  Funnel
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  LineChart,
  Line,
  Legend, 
} from "recharts";
/* ------------------ Dummy Data (replace with backend later) ------------------ */

const countryAdmissions = [
  { country: "Canada", value: 45 },
  { country: "USA", value: 32 },
  { country: "UK", value: 28 },
  { country: "Australia", value: 24 },
  { country: "Germany", value: 18 },
];

const visaStatuses = [
  { name: "Approved", value: 57, key: "approved" },
  { name: "Pending", value: 33, key: "pending" },
  { name: "Rejected", value: 11, key: "rejected" },
];

/* Colors similar to your Figma */
const PIE_COLORS = {
  approved: "#10B981", // green
  pending: "#F59E0B", // orange
  rejected: "#EF4444", // red
};

const revenueData = [
  { month: "Aug", revenue: 150000 },
  { month: "Sep", revenue: 200000 },
  { month: "Oct", revenue: 175000 },
  { month: "Nov", revenue: 250000 },
  { month: "Dec", revenue: 300000 },
  { month: "Jan", revenue: 280000 },
];

const counselorPerformance = [
  {
    name: "Emily Chen",
    students: 35,
    approved: 28,
    successRate: 80.0,
    revenue: 52000,
  },
  {
    name: "David Wilson",
    students: 32,
    approved: 25,
    successRate: 78.1,
    revenue: 48000,
  },
  {
    name: "Sarah Martinez",
    students: 28,
    approved: 22,
    successRate: 78.6,
    revenue: 42000,
  },
  {
    name: "John Smith",
    students: 24,
    approved: 19,
    successRate: 79.2,
    revenue: 38000,
  },
];

export default function ReportsPage() {
  const [query, setQuery] = useState("");

  const filteredCountryAdmissions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return countryAdmissions;

    return countryAdmissions.filter((c) =>
      c.country.toLowerCase().includes(q)
    );
  }, [query]);

  const handleExportPDF = () => {
    // Simple placeholder (works without extra libraries)
    // You can replace later with real export using html2canvas + jsPDF
    window.print();
  };

  return (
    <main className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-black">Reports & Analytics</h1>
          <p className="text-sm text-gray-500">
            Track performance and generate insights
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
          {/* Search */}
          <div className="relative w-full sm:w-64">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-10 pr-3 py-1 border border-gray-300 rounded-2xl text-sm text-black bg-white"
              placeholder=""
            />
          </div>

          {/* Advanced Filters */}
          <button
            className="border border-gray-300 bg-white text-gray-700 px-4 py-1 rounded-2xl text-sm flex items-center gap-2"
            onClick={() => alert("Advanced Filters UI can be added next ✅")}
          >
            <Funnel size={16} />
            Advanced Filters
          </button>

          {/* Export PDF */}
          <button
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1 rounded-2xl text-sm flex items-center gap-2"
            onClick={handleExportPDF}
          >
            <FileDown size={16} />
            Export PDF
          </button>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Country-wise Admissions */}
        <Card className="bg-white rounded-2xl border">
          <CardContent className="p-5">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h2 className="text-lg font-semibold text-black">
                  Country-wise Admissions
                </h2>
              </div>

              <button
                className="p-2 rounded-lg hover:bg-gray-50"
                title="Download chart"
                onClick={() => alert("Chart download can be added next ✅")}
              >
                <ArrowDownToLine size={18} className="text-gray-600" />
              </button>
            </div>

            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={filteredCountryAdmissions}>
                  <CartesianGrid strokeDasharray="4 4" />
                  <XAxis dataKey="country" tick={{ fill: "#6B7280", fontSize: 12 }} />
                  <YAxis tick={{ fill: "#6B7280", fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="value" fill="#3B82F6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Visa Success Rate */}
        <Card className="bg-white rounded-2xl border">
          <CardContent className="p-5">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h2 className="text-lg font-semibold text-black">
                  Visa Success Rate
                </h2>
              </div>

              <button
                className="p-2 rounded-lg hover:bg-gray-50"
                title="Download chart"
                onClick={() => alert("Chart download can be added next ✅")}
              >
                <ArrowDownToLine size={18} className="text-gray-600" />
              </button>
            </div>

            <VisaPie data={visaStatuses} />
          </CardContent>
        </Card>
      </div>

      {/* Revenue Trend */}
          <Card className="rounded-2xl mt-5 bg-white">
          <CardContent className="p-6">
              <h2 className="font-semibold text-black mb-4">
              Revenue Trend (Last 6 Months)
              </h2>
              <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={revenueData}>
                  {/* Grid */}
                  <CartesianGrid strokeDasharray="3 3" />
      
                  {/* X Axis */}
                  <XAxis
                      dataKey="month"
                      tick={{ fontSize: 12 }}
                      axisLine={{ stroke: "#9CA3AF" }}
                  />
      
                  {/* Y Axis */}
                  <YAxis
                      tick={{ fontSize: 12 }}
                      tickFormatter={(v) => v.toLocaleString()}
                      axisLine={{ stroke: "#9CA3AF" }}
                  />
      
                  {/* Tooltip */}
                  <Tooltip
                      formatter={(value) => [`৳${value.toLocaleString()}`, "Revenue"]}
                  />
      
                  {/* Legend */}
                  <Legend verticalAlign="bottom" />
      
                  {/* Line */}
                  <Line
                      type="monotone"
                      dataKey="revenue"
                      stroke="#3B82F6"
                      strokeWidth={2}
                      dot={{
                      r: 4,
                      stroke: "#3B82F6",
                      strokeWidth: 2,
                      fill: "#ffffff",
                      }}
                      activeDot={{ r: 6 }}
                      name="Revenue (BDT)"
                  />
                  </LineChart>
              </ResponsiveContainer>
              </div>
          </CardContent>
          </Card>
          
        <Card className="bg-white rounded-2xl border mt-6">
        <CardContent className="p-6">

            {/* Header */}
            <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-black">
                Counselor Performance
            </h2>

            <button
                className="p-2 rounded-lg hover:bg-gray-50"
                title="Download"
            >
                <Download size={18} className="text-gray-600" />
            </button>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
            <table className="w-full text-sm">
                <thead className="text-gray-500 border-b">
                <tr>
                    <th className="text-left py-3">Counselor</th>
                    <th className="text-left py-3">Total Students</th>
                    <th className="text-left py-3">Visa Approved</th>
                    <th className="text-left py-3">Success Rate</th>
                    <th className="text-left py-3">Revenue</th>
                    <th className="text-left py-3">Performance</th>
                </tr>
                </thead>

                <tbody className="divide-y">
                {counselorPerformance.map((c) => (
                    <tr key={c.name} className="hover:bg-gray-50">

                    {/* Counselor */}
                    <td className="py-3">
                        <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-medium">
                            {c.name[0]}
                        </div>
                        <span className="font-medium text-gray-900">
                            {c.name}
                        </span>
                        </div>
                    </td>

                    <td className="py-3 text-gray-900">
                        {c.students}
                    </td>

                    <td className="py-3 text-gray-900">
                        {c.approved}
                    </td>

                    <td className="py-3 text-green-600 font-medium">
                        {c.successRate}%
                    </td>

                    <td className="py-3 text-gray-900">
                        ${c.revenue.toLocaleString()}
                    </td>

                    {/* Performance Bar */}
                    <td className="py-3 w-48">
                        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-blue-600 rounded-full"
                            style={{ width: `${c.successRate}%` }}
                        />
                        </div>
                    </td>

                    </tr>
                ))}
                </tbody>
            </table>
            </div>

        </CardContent>
        </Card>

    </main>
  );
}

/* ------------------ Pie Chart Component ------------------ */

function VisaPie({ data }) {
  return (
    <div className="h-72 flex flex-col items-center justify-center gap-2">
      {/* Labels like Figma */}
      <div className="w-full flex justify-center">
        <span className="text-sm font-medium text-emerald-500">
          Approved {data.find((d) => d.key === "approved")?.value ?? 0}%
        </span>
      </div>

      <div className="w-full h-60">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={90}
              innerRadius={0}
              stroke="#ffffff"
              strokeWidth={2}
            >
              {data.map((entry) => (
                <Cell key={entry.key} fill={PIE_COLORS[entry.key]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Bottom labels like your screenshot */}
      <div className="w-full flex justify-between px-4 text-sm">
        <span className="text-red-500">
          Rejected {data.find((d) => d.key === "rejected")?.value ?? 0}%
        </span>
        <span className="text-amber-500">
          Pending {data.find((d) => d.key === "pending")?.value ?? 0}%
        </span>
      </div>
    </div>
  );
}
