"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Search,
  Eye,
  Calendar,
  Plus,
  X,
  Pencil,
  MoreVertical,
  Trash2,
} from "lucide-react";
import { apiFetch } from "@/app/lib/api";

export default function VisaProcessingPage() {
  const [visas, setVisas] = useState([]);
  const [loading, setLoading] = useState(true);

  // filters
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");

  // add modal
  const [openAdd, setOpenAdd] = useState(false);

  // edit modal
  const [editVisa, setEditVisa] = useState(null);

  // menu state (for delete dropdown)
  const [menuOpenId, setMenuOpenId] = useState(null);

  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [pagination, setPagination] = useState({
    page: 1,
    totalPages: 1,
    total: 0,
    limit: 10,
  });
  const [mobileLoadingMore, setMobileLoadingMore] = useState(false);
  async function loadMoreMobile() {
    if (page >= pagination.totalPages) return;

    setMobileLoadingMore(true);
    try {
      const nextPage = page + 1;
      const qs = new URLSearchParams();
      qs.set("page", String(nextPage));
      qs.set("limit", String(limit));

      const data = await apiFetch(`/api/visa?${qs.toString()}`);

      setVisas((prev) => [...prev, ...(data.visaApplications || [])]);
      setPagination(data.pagination);
      setPage(nextPage);
    } finally {
      setMobileLoadingMore(false);
    }
  }


  async function loadVisas(pageToLoad = page) {
  setLoading(true);
  try {
    const qs = new URLSearchParams();
    qs.set("page", String(pageToLoad));
    qs.set("limit", String(limit));

    const data = await apiFetch(`/api/visa?${qs.toString()}`);
    setVisas(data.visaApplications || []);
    setPagination(
      data.pagination || { page: pageToLoad, totalPages: 1, total: 0, limit }
    );
  } finally {
    setLoading(false);
  }
  }

  useEffect(() => {
    loadVisas(1).catch(console.error);
  }, []);

  useEffect(() => {
  loadVisas(page).catch(console.error);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);


  const filtered = useMemo(() => {
    const s = search.trim().toLowerCase();

    return visas.filter((v) => {
      const studentName = (v.studentId?.name || "").toLowerCase();
      const studentEmail = (v.studentId?.email || "").toLowerCase();
      const embassy = (v.embassy || "").toLowerCase();

      const matchesSearch =
        !s || studentName.includes(s) || studentEmail.includes(s) || embassy.includes(s);

      const matchesStatus = !status || v.status === status;


      return matchesSearch && matchesStatus;
    });
  }, [visas, search, status]);

  async function handleDelete(visaId) {
    const ok = window.confirm("Are you sure you want to delete this visa record?");
    if (!ok) return;

    try {
      await apiFetch(`/api/visa/${visaId}`, { method: "DELETE" });

      setVisas((prev) => prev.filter((x) => x._id !== visaId));
      setMenuOpenId(null);
    } catch (e) {
      alert(e.message || "Delete failed");
    }
  }

  return (
    <div className="space-y-6">
      {/* ================= HEADER ================= */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-gray-900">Visa Processing</h1>
          <p className="text-sm text-gray-500 mt-1">
            Track visa applications and interview schedules
          </p>
        </div>

        <button
          onClick={() => setOpenAdd(true)}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700"
        >
          <Plus size={16} />
          Add Visa
        </button>
      </div>

      {/* ================= FILTER BAR ================= */}
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="relative w-full lg:max-w-sm">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by student name, email, or embassy"
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 text-sm text-black"
          />
        </div>

        <FilterSelect
          label={status ? `Status: ${status}` : "All Status"}
          value={status}
          onChange={setStatus}
          options={[
            { label: "All", value: "" },
            { label: "pending", value: "pending" },
            { label: "interview", value: "interview" },
            { label: "approved", value: "approved" },
            { label: "rejected", value: "rejected" },
          ]}
        />

        
      </div>

      {/* ================= MOBILE CARDS ================= */}
      <div className="space-y-3 md:hidden">
        {loading && (
          <div className="py-10 text-center text-gray-400">
            Loading visa applications...
          </div>
        )}

        {!loading &&
          filtered.map((v) => (
            <div
              key={v._id}
              className="bg-white border border-gray-200 rounded-xl p-4 space-y-3"
            >
              {/* Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-medium">
                    {(v.studentId?.name?.[0] || "S").toUpperCase()}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">
                      {v.studentId?.name || "-"}
                    </p>
                    <p className="text-xs text-gray-500">
                      {v.studentId?.email || "-"}
                    </p>
                  </div>
                </div>

                <StatusBadge status={v.status} />
              </div>

              {/* Details */}
              <div className="text-sm text-gray-700 space-y-1">
                <p>
                  <span className="font-medium">Embassy:</span>{" "}
                  {v.embassy || "-"}
                </p>

                <p className="flex items-center gap-2">
                  <Calendar size={14} className="text-gray-400" />
                  Biometrics:{" "}
                  {v.biometricsDate ? formatDate(v.biometricsDate) : "—"}
                </p>

                <p className="flex items-center gap-2">
                  <Calendar size={14} className="text-gray-400" />
                  Interview:{" "}
                  {v.interviewDate ? formatDate(v.interviewDate) : "—"}
                </p>
              </div>

              {/* Actions */}
              <div className="flex justify-end gap-4 pt-2">
                <Link href={`/visa-processing/${v._id}`}>
                  <Eye size={18} className="text-gray-500 hover:text-blue-600" />
                </Link>

                <button
                  onClick={() => setEditVisa(v)}
                >
                  <Pencil size={18} className="text-gray-500 hover:text-blue-600" />
                </button>

                <button
                  onClick={() => handleDelete(v._id)}
                >
                  <Trash2 size={18} className="text-red-500 hover:text-red-600" />
                </button>
              </div>
            </div>
          ))}
          {/* Mobile pagination */}
          {page < pagination.totalPages && (
            <div className="flex justify-end pt-4 md:hidden">
              <button
                onClick={loadMoreMobile}
                disabled={mobileLoadingMore}
                className="px-6 py-2 rounded-lg border text-sm text-gray-700 bg-white disabled:opacity-50"
              >
                {mobileLoadingMore ? "Loading..." : "Load more"}
              </button>
            </div>
          )}


        {!loading && filtered.length === 0 && (
          <div className="py-10 text-center text-gray-400">
            No visa applications found
          </div>
        )}
      </div>


      {/* ================= TABLE ================= */}
      <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden hidden md:block">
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
            {loading && (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-gray-400">
                  Loading visa applications...
                </td>
              </tr>
            )}

            {!loading &&
              filtered.map((v) => (
                <VisaRow
                  key={v._id}
                  v={v}
                  menuOpenId={menuOpenId}
                  setMenuOpenId={setMenuOpenId}
                  onEdit={() => {
                    setMenuOpenId(null);
                    setEditVisa(v);
                  }}
                  onDelete={() => handleDelete(v._id)}
                />
              ))}

            {!loading && filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-gray-400">
                  No visa applications found
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <div className="flex items-center justify-between px-4 py-3 text-sm text-gray-500">
          <span>
            Page {pagination.page} of {pagination.totalPages} • Total {pagination.total} visas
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

      {/* Add Modal */}
      {openAdd && (
        <AddVisaModal
          onClose={() => setOpenAdd(false)}
          onCreated={async () => {
            setOpenAdd(false);
            await loadVisas();
          }}
        />
      )}

      {/* Edit Modal */}
      {editVisa && (
        <EditVisaModal
          visa={editVisa}
          onClose={() => setEditVisa(null)}
          onSaved={(updatedVisa) => {
            setVisas((prev) =>
              prev.map((x) => (x._id === updatedVisa._id ? updatedVisa : x))
            );
            setEditVisa(null);
          }}
        />
      )}
    </div>
  );
}

function VisaRow({ v, menuOpenId, setMenuOpenId, onEdit, onDelete }) {
  const open = menuOpenId === v._id;
  const menuRef = useRef(null);

  // close on outside click
  useEffect(() => {
    function onDocClick(e) {
      if (!open) return;
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpenId(null);
      }
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, [open, setMenuOpenId]);

  return (
    <tr className="hover:bg-gray-100 border-b border-gray-300">
      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-medium">
            {(v.studentId?.name?.[0] || "S").toUpperCase()}
          </div>
          <div>
            <p className="font-medium text-gray-900">{v.studentId?.name || "-"}</p>
            <p className="text-xs text-gray-500">{v.studentId?.email || "-"}</p>
          </div>
        </div>
      </td>

      <td className="px-4 py-3 text-gray-900">{v.embassy || "-"}</td>

      <td className="px-4 py-3 text-gray-900">
        <div className="flex items-center gap-2">
          <Calendar size={14} className="text-gray-400" />
          {v.biometricsDate ? formatDate(v.biometricsDate) : "—"}
        </div>
      </td>

      <td className="px-4 py-3 text-gray-900">
        <div className="flex items-center gap-2">
          <Calendar size={14} className="text-gray-400" />
          {v.interviewDate ? formatDate(v.interviewDate) : "—"}
        </div>
      </td>

      <td className="px-4 py-3">
        <StatusBadge status={v.status} />
      </td>

      <td className="px-4 py-3">
        <div className="flex items-center gap-3 text-gray-500 relative">
          <Link href={`/visa-processing/${v._id}`} title="View Details">
            <Eye size={18} className="cursor-pointer hover:text-blue-600" />
          </Link>

          <button onClick={onEdit} title="Edit">
            <Pencil size={18} className="cursor-pointer hover:text-blue-600" />
          </button>

          <div ref={menuRef} className="relative">
            <button
              onClick={() => setMenuOpenId(open ? null : v._id)}
              className="p-1 rounded-md hover:bg-gray-200"
              title="More"
            >
              <MoreVertical size={16} className="cursor-pointer hover:text-blue-600" />
            </button>

            {open && (
              <div className="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow z-50">
                <button
                  onClick={onDelete}
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                >
                  <Trash2 size={16} />
                  Delete
                </button>
              </div>
            )}
          </div>
        </div>
      </td>
    </tr>
  );
}

/* ================= Helpers ================= */

function formatDate(d) {
  const dt = new Date(d);
  if (Number.isNaN(dt.getTime())) return "—";
  return dt.toLocaleDateString();
}

function FilterSelect({ label, options, value, onChange }) {
  return (
    <div className="relative w-full lg:w-48">
      <select
        className="w-full flex items-center justify-between gap-2 px-4 py-2 rounded-lg border border-gray-200 text-sm text-gray-600 bg-white"
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
      >
        {!value && <option value="">{label}</option>}
        {options.map((o) => (
          <option key={o.label} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    pending: "bg-gray-100 text-gray-700",
    interview: "bg-yellow-100 text-yellow-700",
    approved: "bg-green-100 text-green-700",
    rejected: "bg-red-100 text-red-700",
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-medium ${
        styles[status] || "bg-gray-100 text-gray-700"
      }`}
    >
      {status || "-"}
    </span>
  );
}

/* ================= ADD VISA MODAL ================= */

function AddVisaModal({ onClose, onCreated }) {
  const [form, setForm] = useState({
    studentId: "",
    embassy: "",
    biometricsDate: "",
    interviewDate: "",
    status: "pending",
  });

  // student search
  const [studentQuery, setStudentQuery] = useState("");
  const [studentResults, setStudentResults] = useState([]);
  const [studentLoading, setStudentLoading] = useState(false);

  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  useEffect(() => {
    const q = studentQuery.trim();
    if (!q) {
      setStudentResults([]);
      return;
    }

    const t = setTimeout(async () => {
      setStudentLoading(true);
      try {
        const data = await apiFetch(
          `/api/students/search?q=${encodeURIComponent(q)}`
        );
        setStudentResults(data.students || []);
      } catch (e) {
        setStudentResults([]);
      } finally {
        setStudentLoading(false);
      }
    }, 300);

    return () => clearTimeout(t);
  }, [studentQuery]);

  function pickStudent(s) {
    setForm((prev) => ({ ...prev, studentId: s._id }));
    setStudentQuery(`${s.name}${s.email ? ` (${s.email})` : ""}`);
    setStudentResults([]);
  }

  async function submit() {
    setErr("");

    if (!form.studentId) return setErr("Please select a student");
    if (!form.embassy.trim()) return setErr("Embassy is required");

    setLoading(true);
    try {
      await apiFetch("/api/visa", {
        method: "POST",
        body: JSON.stringify({
          studentId: form.studentId,
          embassy: form.embassy.trim(),
          biometricsDate: form.biometricsDate || undefined,
          interviewDate: form.interviewDate || undefined,
          status: form.status,
        }),
      });

      await onCreated?.();
    } catch (e) {
      setErr(e.message || "Failed to create visa");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-lg p-6 space-y-4">
        <h2 className="text-lg text-black font-semibold">Add Visa</h2>

        {err && (
          <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
            {err}
          </div>
        )}

        {/*  Student Search */}
        <div className="relative">
          <label className="text-sm text-gray-600">Student</label>
          <input
            className="w-full mt-1 border border-gray-300 text-black rounded-lg p-2"
            placeholder="Search student by name/email/phone..."
            value={studentQuery}
            onChange={(e) => {
              setStudentQuery(e.target.value);
              setForm((prev) => ({ ...prev, studentId: "" }));
            }}
          />

          {studentQuery.trim() && (studentLoading || studentResults.length > 0) && (
            <div className="absolute z-50 mt-1 w-full bg-white border rounded-lg shadow-sm max-h-56 overflow-auto">
              {studentLoading && (
                <div className="px-3 py-2 text-sm text-gray-500">
                  Searching...
                </div>
              )}

              {!studentLoading &&
                studentResults.map((s) => (
                  <button
                    key={s._id}
                    type="button"
                    onClick={() => pickStudent(s)}
                    className="w-full text-left px-3 py-2 hover:bg-gray-50"
                  >
                    <div className="text-sm font-medium text-gray-900">
                      {s.name}
                    </div>
                    <div className="text-xs text-gray-500">
                      {s.email || "-"} {s.phone ? ` • ${s.phone}` : ""}
                    </div>
                  </button>
                ))}

              {!studentLoading && studentQuery.trim() && studentResults.length === 0 && (
                <div className="px-3 py-2 text-sm text-gray-500">
                  No students found
                </div>
              )}
            </div>
          )}
        </div>

        {/* Embassy */}
        <label className="text-sm text-gray-600">
          Embassy
          <input
            className="w-full mt-1 border border-gray-300 text-black rounded-lg p-2"
            placeholder="Canadian High Commission - Dhaka"
            value={form.embassy}
            onChange={(e) => setForm({ ...form, embassy: e.target.value })}
          />
        </label>

        {/* Dates */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label className="text-sm text-gray-600">
            Biometrics Date
            <input
              type="date"
              className="w-full mt-1 border border-gray-300 text-black rounded-lg p-2"
              value={form.biometricsDate}
              onChange={(e) =>
                setForm({ ...form, biometricsDate: e.target.value })
              }
            />
          </label>

          <label className="text-sm text-gray-600">
            Interview Date
            <input
              type="date"
              className="w-full mt-1 border border-gray-300 text-black rounded-lg p-2"
              value={form.interviewDate}
              onChange={(e) =>
                setForm({ ...form, interviewDate: e.target.value })
              }
            />
          </label>
        </div>

        {/* Status */}
        <label className="text-sm text-gray-600">
          Status
          <select
            className="w-full mt-1 border border-gray-300 text-black rounded-lg p-2"
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
          >
            <option value="pending">pending</option>
            <option value="interview">interview</option>
            <option value="approved">approved</option>
            <option value="rejected">rejected</option>
          </select>
        </label>

        {/* Actions */}
        <div className="flex justify-end gap-2 pt-2">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-900 border rounded-lg"
            disabled={loading}
          >
            Cancel
          </button>
          <button
            onClick={submit}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg disabled:opacity-60"
            disabled={loading}
          >
            {loading ? "Adding..." : "Add Visa"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ================= EDIT VISA MODAL ================= */

function EditVisaModal({ visa, onClose, onSaved }) {
  const [form, setForm] = useState({
    embassy: visa.embassy || "",
    biometricsDate: visa.biometricsDate ? toDateInput(visa.biometricsDate) : "",
    interviewDate: visa.interviewDate ? toDateInput(visa.interviewDate) : "",
    status: visa.status || "pending",
  });

  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState("");

  async function submit() {
    setErr("");
    if (!form.embassy.trim()) return setErr("Embassy is required");

    setSaving(true);
    try {
      const data = await apiFetch(`/api/visa/${visa._id}`, {
        method: "PATCH",
        body: JSON.stringify({
          embassy: form.embassy,
          biometricsDate: form.biometricsDate ? new Date(form.biometricsDate) : null,
          interviewDate: form.interviewDate ? new Date(form.interviewDate) : null,
          status: form.status,
        }),
      });

      onSaved?.(data.visa);
    } catch (e) {
      setErr(e.message || "Update failed");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white w-full max-w-lg rounded-2xl border border-gray-200 shadow-sm p-6 space-y-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Edit Visa</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800">
            <X size={18} />
          </button>
        </div>

        <div className="text-xs text-gray-500">
          Student: <span className="text-gray-800">{visa.studentId?.name || "-"}</span>
        </div>

        {err && (
          <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
            {err}
          </div>
        )}

        <div>
          <label className="text-sm text-gray-600">Embassy</label>
          <input
            className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg text-sm text-black"
            value={form.embassy}
            onChange={(e) => setForm({ ...form, embassy: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="text-sm text-gray-600">Biometrics Date</label>
            <input
              type="date"
              className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg text-sm text-black"
              value={form.biometricsDate}
              onChange={(e) => setForm({ ...form, biometricsDate: e.target.value })}
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">Interview Date</label>
            <input
              type="date"
              className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg text-sm text-black"
              value={form.interviewDate}
              onChange={(e) => setForm({ ...form, interviewDate: e.target.value })}
            />
          </div>
        </div>

        <div>
          <label className="text-sm text-gray-600">Status</label>
          <select
            className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg text-sm text-black bg-white"
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
          >
            <option value="pending">pending</option>
            <option value="interview">interview</option>
            <option value="approved">approved</option>
            <option value="rejected">rejected</option>
          </select>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <button onClick={onClose} className="px-4 py-2 border rounded-lg text-gray-800">
            Cancel
          </button>
          <button
            onClick={submit}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg disabled:opacity-60"
            disabled={saving}
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
}

function toDateInput(date) {
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return "";
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}
