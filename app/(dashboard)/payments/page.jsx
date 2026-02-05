"use client";

import { useEffect, useMemo, useState } from "react";
import { Download, DollarSign, TrendingUp, AlertCircle, Banknote } from "lucide-react";
import { apiFetch } from "@/app/lib/api";

export default function PaymentsPage() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [limit] = useState(10);

  const [pagination, setPagination] = useState({
    page: 1,
    totalPages: 1,
    total: 0,
    limit: 10,
  });

  const [mobileLoadingMore, setMobileLoadingMore] = useState(false);


  async function load(pageToLoad = page) {
  setLoading(true);
  try {
    const qs = new URLSearchParams();
    qs.set("page", String(pageToLoad));
    qs.set("limit", String(limit));

    const data = await apiFetch(`/api/payments?${qs.toString()}`);
    setPayments(data.payments || []);
    setPagination(
      data.pagination || { page: pageToLoad, totalPages: 1, total: 0, limit }
    );
  } finally {
    setLoading(false);
  }
  }

  async function loadMoreMobile() {
  if (page >= pagination.totalPages) return;

  setMobileLoadingMore(true);

  try {
    const nextPage = page + 1;

    const qs = new URLSearchParams();
    qs.set("page", String(nextPage));
    qs.set("limit", String(limit));

    const data = await apiFetch(`/api/payments?${qs.toString()}`);

    setPayments((prev) => [...prev, ...(data.payments || [])]);
    setPagination(data.pagination);
    setPage(nextPage);
  } finally {
    setMobileLoadingMore(false);
  }
  }



  // useEffect(() => {
  //   load(page).catch(console.error);
  // }, [page]);
  useEffect(() => {
  if (page === 1) {
    load(1).catch(console.error);
  }
  }, [page]);


  async function markPaid(paymentId) {
    try {
      const data = await apiFetch(`/api/payments/${paymentId}/mark-paid`, {
        method: "PATCH",
      });

      const updated = data.payment;
      setPayments((prev) => prev.map((p) => (p._id === updated._id ? updated : p)));
    } catch (e) {
      alert(e.message || "Failed to mark paid");
    }
  }

  async function handleDownloadReceipt(paymentId) {
  const url = `http://localhost:5000/api/payments/${paymentId}/receipt`;

  const link = document.createElement("a");
  link.href = url;
  link.download = `receipt-${paymentId}.pdf`;

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  }

  // --- summary cards from backend data ---
  const summary = useMemo(() => {
    const totalRevenue = payments
      .filter((p) => p.status === "paid")
      .reduce((sum, p) => sum + (Number(p.amount) || 0), 0);

    const pendingDues = payments
      .filter((p) => p.status !== "paid")
      .reduce((sum, p) => sum + (Number(p.amount) || 0), 0);

    const overdue = payments
      .filter((p) => p.status === "overdue")
      .reduce((sum, p) => sum + (Number(p.amount) || 0), 0);

    return { totalRevenue, pendingDues, overdue };
  }, [payments]);

  return (
    <div className="space-y-6">
      {/* ================= HEADER ================= */}
      <div>
        <h1 className="text-3xl font-semibold text-gray-900">Payments</h1>
        <p className="text-sm text-gray-500 mt-1">
          Manage invoices, payments, and receipts
        </p>
      </div>

      {/* ================= SUMMARY CARDS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <SummaryCard
          title="Total Revenue"
          value={`BDT ${summary.totalRevenue.toLocaleString()}`}
          color="text-green-600"
          icon={<Banknote className="text-green-600" size={18} />}
          bg="bg-green-100"
        />
        <SummaryCard
          title="Pending Dues"
          value={`BDT ${summary.pendingDues.toLocaleString()}`}
          color="text-gray-900"
          icon={<TrendingUp className="text-amber-600" size={18} />}
          bg="bg-yellow-100"
        />
        <SummaryCard
          title="Overdue"
          value={`BDT ${summary.overdue.toLocaleString()}`}
          color="text-red-600"
          icon={<AlertCircle className="text-red-600" size={18} />}
          bg="bg-red-100"
        />
      </div>

      {/* ================= MOBILE CARDS ================= */}
      <div className="space-y-3 md:hidden">
        {loading && (
          <div className="py-10 text-center text-gray-400">
            Loading payments...
          </div>
        )}

        {!loading &&
          payments.map((p) => (
            <div
              key={p._id}
              className="bg-white border border-gray-200 rounded-xl p-4 space-y-3"
            >
              {/* Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-medium">
                    {(p.studentId?.name?.[0] || "S").toUpperCase()}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">
                      {p.studentId?.name || "-"}
                    </p>
                    <p className="text-xs text-gray-500">
                      {p.studentId?.email || "-"}
                    </p>
                  </div>
                </div>

                <StatusBadge status={p.status} />
              </div>

              {/* Details */}
              <div className="text-sm text-gray-700 space-y-1">
                <p>
                  <span className="font-medium">Type:</span> {p.type || "-"}
                </p>

                <p>
                  <span className="font-medium">Amount:</span>{" "}
                  BDT {Number(p.amount || 0).toLocaleString()}
                </p>

                <p>
                  <span className="font-medium">Method:</span> {p.method || "-"}
                </p>

                <p>
                  <span className="font-medium">Due:</span>{" "}
                  {p.dueDate ? new Date(p.dueDate).toLocaleDateString() : "-"}
                </p>

                {p.paidDate && (
                  <p>
                    <span className="font-medium">Paid:</span>{" "}
                    {new Date(p.paidDate).toLocaleDateString()}
                  </p>
                )}
              </div>

              {/* Actions */}
              <div className="flex justify-end gap-3 pt-2">
                {p.status === "paid" ? (
                  <button onClick={() => handleDownloadReceipt(p._id)}>
                    <Download size={18} className="text-gray-500 hover:text-blue-600" />
                  </button>
                ) : (
                  <button
                    onClick={() => markPaid(p._id)}
                    className="px-4 py-1 text-xs rounded-full bg-blue-600 text-white"
                  >
                    Mark Paid
                  </button>
                )}
              </div>
            </div>
          ))}

        {!loading && payments.length === 0 && (
          <div className="py-10 text-center text-gray-400">
            No payments found
          </div>
        )}

        {/* Mobile Load More */}
        {page < pagination.totalPages && (
          <div className="flex justify-end pt-4">
            <button
              onClick={loadMoreMobile}
              disabled={mobileLoadingMore}
              className="px-6 py-2 rounded-lg border text-sm bg-white text-gray-700 disabled:opacity-50"
            >
              {mobileLoadingMore ? "Loading..." : "Load more"}
            </button>
          </div>
        )}
      </div>


      {/* ================= TABLE ================= */}
      <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden hidden md:block">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-500">
            <tr>
              <th className="text-left px-4 py-3">Student</th>
              <th className="text-left px-4 py-3">Type</th>
              <th className="text-left px-4 py-3">Amount</th>
              <th className="text-left px-4 py-3">Method</th>
              <th className="text-left px-4 py-3">Status</th>
              <th className="text-left px-4 py-3">Due Date</th>
              <th className="text-left px-4 py-3">Paid Date</th>
              <th className="text-left px-4 py-3">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {loading && (
              <tr>
                <td colSpan={7} className="px-4 py-10 text-center text-gray-400">
                  Loading payments...
                </td>
              </tr>
            )}

            {!loading &&
              payments.map((p) => (
                <tr key={p._id} className="hover:bg-gray-100 border-b border-gray-300">
                  {/* Student */}
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-medium">
                        {(p.studentId?.name?.[0] || "S").toUpperCase()}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">
                          {p.studentId?.name || "-"}
                        </p>
                        <p className="text-xs text-gray-500">
                          {p.studentId?.email || "-"}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-3 text-gray-900">{p.type || "-"}</td>

                  <td className="px-4 py-3 font-medium text-gray-900">
                    BDT {Number(p.amount || 0).toLocaleString()}
                  </td>

                  <td className="px-4 py-3 text-gray-900">{p.method || "-"}</td>

                  <td className="px-4 py-3">
                    <StatusBadge status={p.status} />
                  </td>

                  <td className="px-4 py-3 text-gray-900">
                    {p.dueDate ? new Date(p.dueDate).toLocaleDateString() : "-"}
                  </td>

                  <td className="px-4 py-3 text-gray-900">
                    {p.paidDate ? new Date(p.paidDate).toLocaleDateString() : "-"}
                  </td>

                  <td className="px-4 py-3">
                    {p.status === "paid" ? (
                      <Download
                        size={18}
                        className="cursor-pointer text-gray-500 hover:text-blue-600"
                        title="Receipt (coming soon)"
                        onClick={() => handleDownloadReceipt(p._id)}
                      />
                    ) : (
                      <button
                        onClick={() => markPaid(p._id)}
                        className="bg-blue-600 text-white text-xs px-3 py-1 rounded-full hover:bg-blue-700"
                      >
                        Mark Paid
                      </button>
                    )}
                  </td>
                </tr>
              ))}

            {!loading && payments.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-10 text-center text-gray-400">
                  No payments found
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* ================= FOOTER ================= */}
        <div className="hidden md:flex items-center justify-between px-4 py-3 text-sm text-gray-500">
        <span>
          Page {pagination.page} of {pagination.totalPages} • Total {pagination.total} payments
        </span>

        <div className="flex gap-2">
          <button
            className="px-3 py-1 border rounded-lg disabled:opacity-50"
            onClick={() => setPage((p) => Math.max(p - 1, 1))}
            disabled={page <= 1}
          >
            Previous
          </button>

          <button
            className="px-3 py-1 border rounded-lg disabled:opacity-50"
            onClick={() => setPage((p) => Math.min(p + 1, pagination.totalPages))}
            disabled={page >= pagination.totalPages}
          >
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
    <div className="bg-white border border-gray-300 rounded-2xl p-4 flex justify-between">
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <p className={`text-xl font-semibold mt-1 ${color}`}>{value}</p>
        {sub && <p className="text-xs text-green-600 mt-1">↑ {sub}</p>}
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
    <span className={`px-3 py-1 rounded-full text-xs font-medium ${styles[status] || "bg-gray-100 text-gray-700"}`}>
      {status || "-"}
    </span>
  );
}
