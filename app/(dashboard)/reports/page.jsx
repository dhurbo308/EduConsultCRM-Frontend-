"use client";

import { useEffect, useMemo, useState, useRef } from "react";
import { Card, CardContent } from "@/app/components/ui/Card";
import { Download, FileDown, ArrowDownToLine, Funnel } from "lucide-react";
import { apiFetch } from "@/app/lib/api";
import html2canvas from "html2canvas";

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
  LineChart,
  Line,
  Legend,
} from "recharts";

/* Colors */
const PIE_COLORS = {
  approved: "#10B981",
  pending: "#F59E0B",
  interview: "#3B82F6",
  rejected: "#EF4444",
};

export default function ReportsPage() {
  const [query, setQuery] = useState("");

  // backend state
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  const [countryAdmissions, setCountryAdmissions] = useState([]);
  const [visaStatuses, setVisaStatuses] = useState([]);
  const [revenueData, setRevenueData] = useState([]);
  const [counselorPerformance, setCounselorPerformance] = useState([]);

  const barChartRef = useRef();
  const pieChartRef = useRef();
  

  async function loadSummary() {
    setLoading(true);
    setErr("");
    try {
      //  your express route: router.get("/summary"...)
      // so full URL in frontend should be /api/reports/summary
      const data = await apiFetch("/api/reports/summary");

      setCountryAdmissions(data.countryAdmissions || []);
      setVisaStatuses(data.visaStatuses || []);
      setRevenueData(data.revenueData || []);
      setCounselorPerformance(data.counselorPerformance || []);
    } catch (e) {
      setErr(e.message || "Failed to load reports");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadSummary().catch(console.error);
  }, []);

  const filteredCountryAdmissions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return countryAdmissions;

    return countryAdmissions.filter((c) =>
      (c.country || "").toLowerCase().includes(q)
    );
  }, [query, countryAdmissions]);

//--------------------Download helper--------------------------//
  const handleExportPDF = () => window.print();
  // Download Chart as PNG
  async function downloadChart(ref, filename) {
    if (!ref.current) return;

    const canvas = await html2canvas(ref.current);
    const link = document.createElement("a");

    link.download = filename;
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  // Download Table CSV
  function downloadCounselorCSV() {
    const headers = [
      "Counselor",
      "Total Students",
      "Visa Approved",
      "Success Rate",
      "Revenue",
    ];

    const rows = counselorPerformance.map((c) => [
      c.name,
      c.students,
      c.approved,
      c.successRate + "%",
      c.revenue,
    ]);

    let csvContent =
      "data:text/csv;charset=utf-8," +
      [headers, ...rows].map((e) => e.join(",")).join("\n");

    const link = document.createElement("a");
    link.href = encodeURI(csvContent);
    link.download = "counselor-performance.csv";
    link.click();
  }


  return (
    <main className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-black">Reports & Analytics</h1>
          <p className="text-sm text-gray-500">Track performance and generate insights</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
          <div className="relative w-full sm:w-64">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-4 pr-3 py-1 border border-gray-300 rounded-2xl text-sm text-black bg-white"
              placeholder="Search country..."
            />
          </div>

          {/* <button
            className="border border-gray-300 bg-white text-gray-700 px-4 py-1 rounded-2xl text-sm flex items-center gap-2"
            onClick={() => alert("Advanced Filters UI can be added next ")}
          >
            <Funnel size={16} />
            Advanced Filters
          </button> */}

          <button
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1 rounded-2xl text-sm flex items-center gap-2"
            onClick={handleExportPDF}
          >
            <FileDown size={16} />
            Export PDF
          </button>
        </div>
      </div>

      {/* Loading/Error */}
      {loading && (
        <div className="text-sm text-gray-500">Loading reports...</div>
      )}

      {!loading && err && (
        <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
          {err}
        </div>
      )}
      {/* Counselor Performance */}
          <Card className="bg-white rounded-2xl border mt-6">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-black">Counselor Performance</h2>

                <button className="p-2 rounded-lg hover:bg-gray-50" title="Download" 
                  onClick={downloadCounselorCSV}
                >
                  <Download size={18} className="text-gray-600" />
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="text-gray-500 border-b border-gray-300">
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
                      <tr key={c._id || c.name} className="hover:bg-gray-100 border-b border-gray-300">
                        <td className="py-3">
                          <div className="flex items-center gap-3">
                            <div className="h-9 w-9 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-medium">
                              {(c.name?.[0] || "U").toUpperCase()}
                            </div>
                            <span className="font-medium text-gray-900">{c.name}</span>
                          </div>
                        </td>

                        <td className="py-3 text-gray-900">{c.students}</td>
                        <td className="py-3 text-gray-900">{c.approved}</td>
                        <td className="py-3 text-green-600 font-medium">{c.successRate}%</td>
                        <td className="py-3 text-gray-900">
                          BDT {Number(c.revenue || 0).toLocaleString()}
                        </td>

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

                    {counselorPerformance.length === 0 && (
                      <tr>
                        <td colSpan={6} className="py-6 text-center text-gray-400">
                          No counselor data found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

      {!loading && !err && (
        <>
          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Country-wise Admissions */}
            <Card className="bg-white rounded-2xl border">
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <h2 className="text-lg font-semibold text-black">
                    Country-wise Admissions
                  </h2>

                  <button
                    className="p-2 rounded-lg hover:bg-gray-50"
                    title="Download chart"
                    onClick={()=>downloadChart(barChartRef, "country-admissions.png")}
                  >
                    <ArrowDownToLine size={18} className="text-gray-600" />
                  </button>
                </div>

                <div ref={barChartRef} className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={filteredCountryAdmissions}>
                      <CartesianGrid strokeDasharray="4 4" />
                      <XAxis dataKey="country" tick={{ fontSize: 12 }} />
                      <YAxis tick={{ fontSize: 12 }} />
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
                  <h2 className="text-lg font-semibold text-black">
                    Visa Success Rate
                  </h2>

                  <button
                    className="p-2 rounded-lg hover:bg-gray-50"
                    title="Download chart"
                    onClick={() => downloadChart(pieChartRef, "visa-success.png")}
                  >
                    <ArrowDownToLine size={18} className="text-gray-600" />
                  </button>
                </div>

                <VisaPie data={visaStatuses} chartRef={pieChartRef} />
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
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                    <YAxis
                      tick={{ fontSize: 12 }}
                      tickFormatter={(v) => Number(v || 0).toLocaleString()}
                    />
                    <Tooltip
                      formatter={(value) => [`৳${Number(value || 0).toLocaleString()}`, "Revenue"]}
                    />
                    <Legend verticalAlign="bottom" />
                    <Line type="monotone" dataKey="revenue" stroke="#3B82F6" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          
        </>
      )}
    </main>
  );
}

/* ------------------ Pie Chart Component ------------------ */

function VisaPie({ data , chartRef}) {
  return (
    <div  className="h-72 flex flex-col items-center justify-center gap-2">
      <div ref={chartRef} className="w-full h-60">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={90}
              stroke="#ffffff"
              strokeWidth={2}
            >
              {data.map((entry) => (
                <Cell
                  key={entry.key}
                  fill={PIE_COLORS[entry.key] || "#9CA3AF"}
                />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="w-full flex flex-wrap justify-center gap-3 text-sm">
        {data.map((d) => (
          <span key={d.key} className="text-gray-700">
            {d.name}: {d.value}%
          </span>
        ))}
      </div>
    </div>
  );
}



