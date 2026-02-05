"use client";

import { Search, Eye, Pencil, MoreVertical, X, Trash2 } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { apiFetch } from "@/app/lib/api";
import Link from "next/link";
import ResponsiveList from "@/app/components/ResponsiveList";
import ApplicationCard from "@/app/components/ApplicationCard";

export default function ApplicationsPage() {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);

  // filters
  const [search, setSearch] = useState("");
  const [stage, setStage] = useState("");
  const [country, setCountry] = useState("");

  // UI states
  const [menuOpenId, setMenuOpenId] = useState(null);
  const [editApp, setEditApp] = useState(null); // application object when editing

  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 1,
  });
  const [mobileLoadingMore, setMobileLoadingMore] = useState(false);


  async function load(pageToLoad = page) {
  setLoading(true);
  try {
    const qs = new URLSearchParams();
    if (search) qs.set("search", search);
    if (stage) qs.set("stage", stage);
    if (country) qs.set("country", country);

    qs.set("page", String(pageToLoad));
    qs.set("limit", String(limit));

    const data = await apiFetch(`/api/applications?${qs.toString()}`);

    setApps(data.applications || []);
    setPagination(
      data.pagination || { page: pageToLoad, limit, total: 0, totalPages: 1 }
    );
    setPage(pageToLoad);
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
    if (search) qs.set("search", search);
    if (stage) qs.set("stage", stage);
    if (country) qs.set("country", country);

    qs.set("page", String(nextPage));
    qs.set("limit", String(limit));

    const data = await apiFetch(`/api/applications?${qs.toString()}`);

    setApps((prev) => [...prev, ...(data.applications || [])]);
    setPagination(data.pagination);
    setPage(nextPage);
  } finally {
    setMobileLoadingMore(false);
  }
  }



  useEffect(() => {
  const t = setTimeout(() => {
    setApps([]);      // 🔑 clear old mobile data
    setPage(1);
    load(1).catch(console.error); // reset to page 1 when filters change
  }, 400);
  return () => clearTimeout(t);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, stage, country]);

  function goPrev() {
  if (pagination.page <= 1) return;
  load(pagination.page - 1).catch(console.error);
  }

  function goNext() {
  if (pagination.page >= pagination.totalPages) return;
  load(pagination.page + 1).catch(console.error);
  }



  useEffect(() => {
  function onDocClick(e) {
    // if click is inside any actions menu, do nothing
    if (e.target.closest("[data-app-menu]")) return;
    setMenuOpenId(null);
  }

  document.addEventListener("click", onDocClick);
  return () => document.removeEventListener("click", onDocClick);
}, []);


  // Frontend filtering
  const filtered = useMemo(() => {
    const s = search.trim().toLowerCase();

    return apps.filter((a) => {
      const studentName = (a.studentId?.name || "").toLowerCase();
      const studentEmail = (a.studentId?.email || "").toLowerCase();
      const uni = (a.university || "").toLowerCase();
      const course = (a.course || "").toLowerCase();

      const matchesSearch =
        !s ||
        studentName.includes(s) ||
        studentEmail.includes(s) ||
        uni.includes(s) ||
        course.includes(s);

      const matchesStage = !stage || a.status === stage;
      const matchesCountry =
        !country ||
        (a.country || "").toLowerCase().includes(country.toLowerCase());

      return matchesSearch && matchesStage && matchesCountry;
    });
  }, [apps, search, stage, country]);

  async function handleDelete(appId) {
    const ok = window.confirm("Are you sure you want to delete this application?");
    if (!ok) return;

    try {
      await apiFetch(`/api/applications/${appId}`, { method: "DELETE" });

      // remove from UI immediately
      setApps((prev) => prev.filter((x) => x._id !== appId));

      // close menu
      setMenuOpenId(null);
    } catch (e) {
      alert(e.message || "Delete failed");
    }
  }

  async function handleUpdate(appId, payload) {
    try {
      const data = await apiFetch(`/api/applications/${appId}`, {
        method: "PATCH",
        body: JSON.stringify(payload),
      });

      const updated = data.application;

      setApps((prev) => prev.map((x) => (x._id === appId ? updated : x)));
      setEditApp(null);
    } catch (e) {
      alert(e.message || "Update failed");
    }
  }

  return (
    <div className="space-y-6">
      {/* ================= HEADER ================= */}
      <div>
        <h1 className="text-3xl font-semibold text-gray-900">Applications</h1>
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
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email, university, course"
            className="w-full min-w-0 pl-10 pr-4 py-2 rounded-lg border border-gray-300 text-sm text-black"
          />
        </div>

        <FilterSelect
          label={stage ? `Stage: ${stage}` : "All Stages"}
          value={stage}
          onChange={setStage}
          options={[
            { label: "All Stages", value: "" },
            { label: "applied", value: "applied" },
            { label: "offer received", value: "offer received" },
            { label: "offer accepted", value: "offer accepted" },
          ]}
        />

        <div className="w-full lg:w-48">
          <input
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            placeholder="All Countries"
            className="w-full px-4 py-2 rounded-lg border border-gray-200 text-sm text-black bg-white"
          />
        </div>
      </div>

      {/* ================= MOBILE CARDS ================= */}
      <ResponsiveList
      mobile={
        <div className="space-y-3">
          {loading && (
            <div className="py-10 text-center text-gray-400">
              Loading applications...
            </div>
          )}

          {!loading &&
            filtered.map((app) => (
              <ApplicationCard
                key={app._id}
                app={app}
                onEdit={setEditApp}
                onDelete={handleDelete}
              />
            ))}

          {!loading && filtered.length === 0 && (
            <div className="py-10 text-center text-gray-400">
              No applications found
            </div>
          )}

          {/* Mobile Load More */}
          {page < pagination.totalPages && !loading && (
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
      }

      desktop={
        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
          <div className="w-full overflow-x-auto">
          <table className="min-w-[900px] w-full text-sm">
            <thead className="bg-gray-50 text-gray-500">
              <tr>
                <th className="text-left px-4 py-3">Student</th>
                <th className="text-left px-4 py-3 hidden md:table-cell">Country</th>
                <th className="text-left px-4 py-3 hidden md:table-cell">University</th>
                <th className="text-left px-4 py-3 hidden md:table-cell">Course</th>
                <th className="text-left px-4 py-3">Status</th>
                <th className="text-left px-4 py-3 hidden md:table-cell">Submitted</th>
                <th className="text-left px-4 py-3">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y">
              {loading && (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-gray-400">
                    Loading applications...
                  </td>
                </tr>
              )}

              {!loading &&
                filtered.map((app) => (
                  <tr key={app._id} className="hover:bg-gray-100 border-b border-gray-300">
                    {/* Student */}
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-medium">
                          {(app.studentId?.name?.[0] || "S").toUpperCase()}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">
                            {app.studentId?.name || "-"}
                          </p>
                          <p className="text-xs text-gray-500">
                            {app.studentId?.email || "-"}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-3 text-gray-900 hidden md:table-cell">{app.country || "-"}</td>
                    <td className="px-4 py-3 text-gray-900 hidden md:table-cell">{app.university || "-"}</td>
                    <td className="px-4 py-3 text-gray-900 hidden md:table-cell">{app.course || "-"}</td>

                    <td className="px-4 py-3">
                      <StatusBadge status={app.status} />
                    </td>

                    <td className="px-4 py-3 text-gray-900 hidden md:table-cell">
                      {app.createdAt ? new Date(app.createdAt).toLocaleDateString() : "-"}
                    </td>

                    {/* Actions */}
                    <td className="px-4 py-3">
                      <div className="flex gap-3 items-center" data-app-menu>
                        <Link href={`/applications/${app._id}`} title="View Details">
                          <Eye size={18} className="cursor-pointer text-gray-500 hover:text-blue-600" />
                        </Link>

                        <button
                          type="button"
                          title="Edit"
                          onClick={(e) => {
                            e.stopPropagation();
                            setEditApp(app);
                          }}
                        >
                          <Pencil size={18} className="cursor-pointer text-gray-500 hover:text-blue-600" />
                        </button>

                        <div className="relative">
                          <button
                            type="button"
                            title="More"
                            className=" p-1 rounded-md hover:bg-gray-200"
                            onClick={(e) => {
                              e.stopPropagation();
                              setMenuOpenId((prev) => (prev === app._id ? null : app._id));
                            }}
                          >
                            <MoreVertical size={16} className="cursor-pointer text-gray-500 hover:text-blue-600" />
                          </button>

                          {menuOpenId === app._id && (
                            <div
                              className="absolute right-0 top-6 z-50 w-36 bg-white border border-gray-200 rounded-lg shadow-md overflow-hidden"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <button
                                className="w-full px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                                onClick={() => handleDelete(app._id)}
                              >
                                Delete
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}

              {!loading && filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-gray-400">
                    No applications found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between px-4 py-3 text-sm text-gray-500">
          <span>
            Page {pagination.page} of {pagination.totalPages} • Total {pagination.total} applications
          </span>

          <div className="flex gap-2">
            <button
              className="px-3 py-1 border rounded-lg disabled:opacity-50"
              onClick={goPrev}
              disabled={pagination.page <= 1 || loading}
            >
              Previous
            </button>

            <button
              className="px-3 py-1 border rounded-lg disabled:opacity-50"
              onClick={goNext}
              disabled={pagination.page >= pagination.totalPages || loading}
            >
              Next
            </button>
          </div>
        </div>

        </div>
      }
      />

      {/* Edit modal */}
      {editApp && (
        <EditApplicationModal
          app={editApp}
          onClose={() => setEditApp(null)}
          onSave={(payload) => handleUpdate(editApp._id, payload)}
        />
      )}
    </div>
  );
}

/* ================= SMALL COMPONENTS ================= */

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
    "offer accepted": "bg-green-100 text-green-700",
    "offer received": "bg-yellow-100 text-yellow-700",
    applied: "bg-blue-100 text-blue-600",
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

/* ================= EDIT MODAL ================= */

function EditApplicationModal({ app, onClose, onSave }) {
  const [form, setForm] = useState({
    university: app.university || "",
    course: app.course || "",
    country: app.country || "",
    intake: app.intake || "",
    status: app.status || "applied",
    submittedAt: app.submittedAt ? toDateInput(app.submittedAt) : "",
  });

  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState("");

  async function submit() {
    setErr("");
    if (!form.university || !form.course) {
      setErr("University and Course are required");
      return;
    }

    setSaving(true);
    try {
      await onSave({
        university: form.university,
        course: form.course,
        country: form.country || undefined,
        intake: form.intake || undefined,
        status: form.status,
        submittedAt: form.submittedAt ? new Date(form.submittedAt) : undefined,
      });
    } catch (e) {
      setErr(e.message || "Failed to update");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-white rounded-2xl border shadow-sm max-h-[90vh] overflow-y-auto">
        <div className="px-5 py-4 border-b border-gray-300 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Edit Application</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X size={18} />
          </button>
        </div>

        <div className="p-5 space-y-4">
          {err && (
            <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
              {err}
            </div>
          )}

          <Field label="University">
            <input
              className="w-full border border-gray-300 rounded-lg p-2 text-sm text-black"
              value={form.university}
              onChange={(e) => setForm({ ...form, university: e.target.value })}
            />
          </Field>

          <Field label="Course">
            <input
              className="w-full border border-gray-300 rounded-lg p-2 text-sm text-black"
              value={form.course}
              onChange={(e) => setForm({ ...form, course: e.target.value })}
            />
          </Field>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Field label="Country">
              <input
                className="w-full border border-gray-300 rounded-lg p-2 text-sm text-black"
                value={form.country}
                onChange={(e) => setForm({ ...form, country: e.target.value })}
              />
            </Field>

            <Field label="Intake">
              <input
                className="w-full border border-gray-300 rounded-lg p-2 text-sm text-black"
                placeholder="Fall 2025"
                value={form.intake}
                onChange={(e) => setForm({ ...form, intake: e.target.value })}
              />
            </Field>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Field label="Status">
              <select
                className="w-full border border-gray-300 rounded-lg p-2 text-sm text-black"
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
              >
                <option value="applied">applied</option>
                <option value="offer received">offer received</option>
                <option value="offer accepted">offer accepted</option>
              </select>
            </Field>

            <Field label="Submitted Date">
              <input
                type="date"
                className="w-full border border-gray-300 rounded-lg p-2 text-sm text-black"
                value={form.submittedAt}
                onChange={(e) => setForm({ ...form, submittedAt: e.target.value })}
              />
            </Field>
          </div>
        </div>

        <div className="px-5 py-4 border-t border-gray-300 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg border text-sm text-gray-800"
            disabled={saving}
          >
            Cancel
          </button>
          <button
            onClick={submit}
            className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm disabled:opacity-60"
            disabled={saving}
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label className="block text-sm text-gray-600 mb-1">{label}</label>
      {children}
    </div>
  );
}

function toDateInput(date) {
  const d = new Date(date);
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}
