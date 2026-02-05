"use client";

import {
  Search,
  Plus,
  Eye,
  Pencil,
  MoreVertical,
  Trash2,
  X
  
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { apiFetch } from "@/app/lib/api";

export default function StudentsPage() {
  const [students, setStudents] = useState([]);
  const [openModal, setOpenModal] = useState(false);

  const [search, setSearch] = useState("");
  const [stage, setStage] = useState("");
  const [country, setCountry] = useState("");
  const [menuOpenId, setMenuOpenId] = useState(null);
  const [openEditModal, setOpenEditModal] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);

  const [page, setPage] = useState(1);
  const [limit] = useState(10); 
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0, limit: 10 });


  const loadStudents = async (pageToLoad = page) => {
    const qs = new URLSearchParams();
    if (search) qs.set("search", search);
    if (stage) qs.set("stage", stage);
    if (country) qs.set("country", country);

    qs.set("page", String(pageToLoad));
    qs.set("limit", String(limit));

    const data = await apiFetch(`/api/students?${qs.toString()}`);
    setStudents(data.students || []);
    setPagination(data.pagination || { page: pageToLoad, totalPages: 1, total: 0, limit });
  };

  function openEdit(student) {
    setEditingStudent(student);
    setOpenEditModal(true);
  }
  function goPrev() {
  if (page <= 1) return;
  const p = page - 1;
  setPage(p);
  loadStudents(p).catch(console.error);
  }

  function goNext() {
  if (page >= pagination.totalPages) return;
  const p = page + 1;
  setPage(p);
  loadStudents(p).catch(console.error);
  }

  async function handleDelete(studentId) {
    const ok = window.confirm("Are you sure you want to delete this student?");
    if (!ok) return;

    try {
      await apiFetch(`/api/students/${studentId}`, { method: "DELETE" });

      // remove from UI immediately
      setStudents((prev) => prev.filter((x) => x._id !== studentId));

      // close menu
      setMenuOpenId(null);
    } catch (e) {
      alert(e.message || "Delete failed");
    }
  }

  useEffect(() => {
    loadStudents().catch(console.error);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // optional: auto search after typing
  useEffect(() => {
    const t = setTimeout(() => {
      setPage(1);
      loadStudents(1).catch(console.error);
    }, 400);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, stage, country]);

  useEffect(() => {
  function close(e) {
    // close dropdown on any click outside
    // (simple approach: always close)
    if (menuOpenId) setMenuOpenId(null);
  }

  window.addEventListener("click", close);
  return () => window.removeEventListener("click", close);
  }, [menuOpenId]);

  return (
    <div className=" space-y-6">
      {/* ================= HEADER ================= */}
      <div className="flex items-start justify-between flex-col lg:flex-row">
        <div>
          <h1 className="text-3xl font-semibold text-gray-900">Students</h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage all student records and applications
          </p>
        </div>

        <button
          onClick={() => setOpenModal(true)}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700"
        >
          <Plus size={16} />
          Add Student
        </button>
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
            placeholder="Search by name, phone, or email"
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 text-sm text-black"
          />
        </div>

        {/* Stage filter */}
        <FilterSelect
          label={stage ? `Stage: ${stage}` : "All Stages"}
          onSelect={(val) => setStage(val)}
          options={[
            { label: "All", value: "" },
            { label: "lead", value: "lead" },
            { label: "counseling", value: "counseling" },
            { label: "eligible", value: "eligible" },
            { label: "applied", value: "applied" },
            { label: "offer", value: "offer" },
            { label: "visa applied", value: "visa applied" },
            { label: "visa approved", value: "visa approved" },
            { label: "departed", value: "departed" },
          ]}
        />

        {/* Country filter (simple text input alternative) */}
        <div className="w-full lg:w-48">
          <input
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            placeholder="Filter by country"
            className="w-full px-4 py-2 rounded-lg border border-gray-200 text-sm text-black bg-white"
          />
        </div>
      </div>

      {/* ================= MOBILE VIEW ================= */}
      <div className="md:hidden space-y-4">
        {students.map((s) => (
          <StudentCard
            key={s._id}
            student={s}
            onEdit={openEdit}
            onDelete={handleDelete}
          />
        ))}

        {students.length === 0 && (
          <div className="py-10 text-center text-gray-400">
            No students found
          </div>
        )}

        {/* Load More (optional) */}
        {page < pagination.totalPages && (
          <div className="flex justify-end pt-4">
          <button
            onClick={goNext}
            className="flex px-6 py-2 rounded-lg border text-sm bg-white justify-end text-gray-700 disabled:opacity-50"
          >
            Load More
          </button>
          </div>
        )}
      </div>


      {/* ================= TABLE ================= */}
      <div className="hidden md:block bg-white border border-gray-200 rounded-2xl overflow-hidden ">
        <div className="w-full overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-500">
            <tr>
              <th className="px-4 py-3">
                <input type="checkbox" />
              </th>
              <th className="text-left px-4 py-3">Student Name</th>
              <th className="text-left px-4 py-3 hidden md:table-cell">Lead Source</th>
              <th className="text-left px-4 py-3">Country</th>
              <th className="text-left px-4 py-3">Stage</th>
              <th className="text-left px-4 py-3 hidden md:table-cell">Counselor</th>
              <th className="text-left px-4 py-3">Visa Status</th>
              <th className="text-left px-4 py-3 hidden md:table-cell">Updated</th>
              <th className="text-left px-4 py-3">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {students.map((s) => (
              
              <tr key={s._id} className="border-b border-gray-300 hover:bg-gray-100">
                <td className="px-4 py-3">
                  <input type="checkbox" />
                </td>

                {/* Student */}
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-medium">
                      {s?.name?.[0] || "S"}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{s.name}</p>
                      <p className="text-gray-500 text-xs">{s.email || "-"}</p>
                    </div>
                  </div>
                </td>

                <td className="px-4 py-3 text-gray-900 hidden md:table-cell">
                  {s.leadSource || "-"}
                </td>

                <td className="px-4 py-3 text-gray-900">
                  {s.countryPreference || "-"}
                </td>

                {/* Stage */}
                <td className="px-4 py-3">
                  <Badge color={stageColors[s.stage] || "bg-gray-100 text-gray-700"}>
                    {s.stage}
                  </Badge>
                </td>

                <td className="px-4 py-3 text-gray-900 hidden md:table-cell">
                  
                  {typeof s.assignedCounselor === "object"
                    ? s.assignedCounselor?.name
                    : "-"}
                </td>

                {/* Visa */}
                <td className="px-4 py-3">
                  <Badge color={visaColors[s.visaStatus] || "bg-gray-100 text-gray-700"}>
                    {s.visaStatus}
                  </Badge>
                </td>

                <td className="px-4 py-3 text-gray-900 hidden md:table-cell">
                  {s.updatedAt ? new Date(s.updatedAt).toLocaleDateString() : "-"}
                </td>

                {/* Actions */}
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2 text-gray-500 relative" onClick={(e) => e.stopPropagation()}>
                    <Link href={`/students/${s._id}`}>
                      <Eye size={18} className="cursor-pointer hover:text-blue-600" />
                    </Link>

                    <Pencil
                      size={18}
                      className="cursor-pointer hover:text-blue-600"
                      onClick={() => openEdit(s)}
                    />


                    {/* 3-dot menu */}
                    <button
                      type="button"
                      onClick={() => setMenuOpenId((prev) => (prev === s._id ? null : s._id))}
                      className="p-1 rounded-md hover:bg-gray-200"
                    >
                      <MoreVertical size={16} className="cursor-pointer hover:text-blue-600" />
                    </button>

                    {/* Dropdown */}
                    {menuOpenId === s._id && (
                      <div className="absolute right-0 top-8 z-20 w-36 bg-white border border-gray-200 rounded-lg shadow-md overflow-hidden">
                        <button
                          type="button"
                          onClick={() => handleDelete(s._id)}
                          className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                </td>
              </tr>
             
            ))}

            {students.length === 0 && (
              <tr>
                <td colSpan={9} className="px-4 py-10 text-center text-gray-400">
                  No students found
                </td>
              </tr>
            )}
          </tbody>
        </table>
        </div>

        {/* ================= FOOTER ================= */}
        <div className="flex items-center justify-between px-4 py-3 text-sm text-gray-500">
          <span>
            Page {pagination.page} of {pagination.totalPages} • Total {pagination.total} students
          </span>

          <div className="flex gap-2">
            <button
              className="px-3 py-1 border rounded-lg disabled:opacity-50"
              onClick={goPrev}
              disabled={page <= 1}
            >
              Previous
            </button>

            <button
              className="px-3 py-1 border rounded-lg disabled:opacity-50"
              onClick={goNext}
              disabled={page >= pagination.totalPages}
            >
              Next
            </button>
          </div>
        </div>

      </div>

      {openModal && (
        <AddStudentModal
          onClose={() => setOpenModal(false)}
          onCreated={async () => {
            setOpenModal(false);
            await loadStudents();
          }}
        />
      )}

      {openEditModal && editingStudent && (
        <EditStudentModal
          student={editingStudent}
          onClose={() => {
            setOpenEditModal(false);
            setEditingStudent(null);
          }}
          onUpdated={(updated) => {
            // update table instantly
            setStudents((prev) =>
              prev.map((x) => (x._id === updated._id ? updated : x))
            );
            setOpenEditModal(false);
            setEditingStudent(null);
          }}
        />
      )}

    </div>
  );
}

//-------------For mobile view--------------------//
function StudentCard({ student, onEdit, onDelete }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 space-y-3">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-medium">
          {student?.name?.[0] || "S"}
        </div>

        <div className="flex-1">
          <p className="font-medium text-gray-900">{student.name}</p>
          <p className="text-xs text-gray-500">{student.email || "-"}</p>
        </div>
      </div>

      {/* Info */}
      <div className="grid grid-cols-2 gap-2 text-sm">
        <Info label="Country" value={student.countryPreference || "-"} />
        <Info label="Lead" value={student.leadSource || "-"} />
        <Info label="Counselor" value={student.assignedCounselor?.name || "-"} />
        <Info label="Updated" value={student.updatedAt ? new Date(student.updatedAt).toLocaleDateString() : "-"} />
      </div>

      {/* Status */}
      <div className="flex gap-2 flex-wrap">
        <Badge color={stageColors[student.stage]}>
          {student.stage}
        </Badge>
        <Badge color={visaColors[student.visaStatus]}>
          {student.visaStatus}
        </Badge>
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-3 pt-2 ">
        <Link
          href={`/students/${student._id}`}
          className="text-gray-600 text-sm font-medium"
        >
          <Eye size={18}/>
        </Link>

        <button
          onClick={() => onEdit(student)}
          className="text-gray-600 text-sm"
        >
          <Pencil size={18}/>
        </button>

        <button
          onClick={() => onDelete(student._id)}
          className="text-red-600 text-sm"
        >
          <Trash2 size={18}/>
        </button>
      </div>
    </div>
  );
}

function Info({ label, value }) {
  return (
    <div>
      <p className="text-xs text-gray-500">{label}</p>
      <p className="text-sm text-gray-900">{value}</p>
    </div>
  );
}


/* ================= SMALL COMPONENTS ================= */

function FilterSelect({ label, options = [], onSelect }) {
  return (
    <div className="relative w-full lg:w-48">
      <select
        className="w-full flex items-center justify-between gap-2 px-4 py-2 rounded-lg border border-gray-200 text-sm text-gray-600 bg-white"
        onChange={(e) => onSelect?.(e.target.value)}
      >
        <option value="">{label}</option>
        {options.map((o) => (
          <option key={o.label} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function Badge({ children, color }) {
  return (
    <span className={`px-3 py-1 rounded-full text-xs font-medium ${color}`}>
      {children}
    </span>
  );
}




//  Student Modal (POST to backend)
function AddStudentModal({ onClose, onCreated }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    source: "Website",
    country: "",
    cumtomCountry:"",
    stage: "counseling",
    visaStatus: "pending",
    address: "",
    counselorName: "",
  });

  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [counselors, setCounselors] = useState([]);
  const [countries, setCountries] = useState([]);

  useEffect(() => {
  async function loadCounselors() {
    try {
      const data = await apiFetch("/api/users");

      // Filter only counselors
      const onlyCounselors = (data.users || []).filter(
        (u) => u.role === "counselor" && u.isActive
      );

      setCounselors(onlyCounselors);
    } catch (err) {
      console.error("Failed to load counselors", err);
    }
  }

  loadCounselors();
  }, []);

  useEffect(() => {
  async function loadDropdownData() {
    try {
      // Load Countries
      const countryRes = await apiFetch("/api/settings/countries");

      const activeCountries = (countryRes.countries || []).filter(
        (c) => c.isActive
      );

      setCountries(activeCountries);
    } catch (err) {
      console.error("Failed to load dropdown data", err);
    }
  }

  loadDropdownData();
  }, []);


  async function submit() {
    setErr("");
    if (!form.name) return setErr("Name is required");

    setLoading(true);
    try {
      await apiFetch("/api/students", {
        method: "POST",
        body: JSON.stringify({
          name: form.name,
          email: form.email || undefined,
          phone: form.phone || undefined,

          // frontend friendly fields
          leadSource: form.source,
          countryPreference: form.country,
          stage: form.stage,
          visaStatus: form.visaStatus,
          address: form.address || undefined,
          counselorName: form.counselorName || undefined,
        }),
      });

      await onCreated?.();
    } catch (e) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-lg p-6 space-y-4 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between">
        <h2 className="text-lg text-black font-semibold">Add New Student</h2>
        <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X size={18}/>
        </button>
        </div>

        {err && (
          <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
            {err}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <label className="text-black">
            Student Name
            <input
              placeholder="Student Name"
              className="w-full border border-gray-300 text-black rounded-lg p-2"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </label>

          <label className="text-black">
            Email
            <input
              placeholder="Email"
              className="w-full border border-gray-300 text-black rounded-lg p-2"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </label>

          <label className="text-black">
            Phone
            <input
              placeholder="Phone"
              className="w-full border border-gray-300 text-black rounded-lg p-2"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </label>

          <label className="text-black">
            Lead Source
            <select
              className="w-full border border-gray-300 text-black rounded-lg p-2"
              value={form.source}
              onChange={(e) => setForm({ ...form, source: e.target.value })}
            >
              <option>Website</option>
              <option>Referral</option>
              <option>Social Media</option>
              <option>Walk-in</option>
              <option>Education Fair</option>
            </select>
          </label>

          <div>
            <label className=" text-black">Country</label>

            <select
              className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg text-sm text-black"
              value={form.country}
              onChange={(e) =>
                setForm({ ...form, country: e.target.value })
              }
            >
              <option value="">Select Country</option>

              {countries.map((c) => (
                <option key={c._id} value={c.name}>
                  {c.name}
                </option>
              ))}
              <option value="Other">Ohter</option>

            </select>

             {form.country === "Other" && (
                <input
                  placeholder="Enter Country Name"
                  className="w-full mt-2 border border-gray-300 text-black rounded-lg p-2"
                  value={form.cumtomCountry}
                  onChange={(e) =>
                    setForm({ ...form, cumtomCountry: e.target.value })
                  }
                />
              )}
          </div>

          <label className="text-black">
            Stage
            <select
              className="w-full border border-gray-300 text-black rounded-lg p-2"
              value={form.stage}
              onChange={(e) => setForm({ ...form, stage: e.target.value })}
            >
              <option value="lead">lead</option>
              <option value="counseling">counseling</option>
              <option value="eligible">eligible</option>
              <option value="applied">applied</option>
              <option value="offer">offer</option>
              <option value="visa applied">visa applied</option>
              <option value="visa approved">visa approved</option>
              <option value="departed">departed</option>
            </select>
          </label>

          <label className="text-black">
            Visa Status
            <select
              className="w-full border border-gray-300 text-black rounded-lg p-2"
              value={form.visaStatus}
              onChange={(e) => setForm({ ...form, visaStatus: e.target.value })}
            >
              <option value="pending">pending</option>
              <option value="interview">interview</option>
              <option value="approved">approved</option>
              <option value="rejected">rejected</option>
            </select>
          </label>

          <label className="text-black">
            Address
            <input
              placeholder="Address"
              className="w-full border border-gray-300 text-black rounded-lg p-2"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
            />
          </label>

          <label className="text-black">
            Counselor

            <select
              className="w-full border border-gray-300 text-black rounded-lg p-2"
              value={form.counselorName}
              onChange={(e) =>
                setForm({ ...form, counselorName: e.target.value })
              }
            >
              <option value="">Select Counselor</option>

              {counselors.map((c) => (
                <option key={c._id} value={c.name}>
                  {c.name} ({c.email})
                </option>
              ))}
            </select>
          </label>


        </div>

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
            {loading ? "Adding..." : "Add Student"}
          </button>
        </div>
      </div>
    </div>
  );
}

//Student Edit modal
function EditStudentModal({ student, onClose, onUpdated }) {
  const [form, setForm] = useState({
    name: student.name || "",
    email: student.email || "",
    phone: student.phone || "",
    source: student.leadSource || "Website",
    country: student.countryPreference || "",
    stage: student.stage || "counseling",
    visaStatus: student.visaStatus || "pending",
    address: student.address || "",
    counselorName:
      typeof student.assignedCounselor === "object"
        ? student.assignedCounselor?.name || ""
        : "",
  });

  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const [counselors, setCounselors] = useState([]);
  const [countries, setCountries] = useState([]);

  useEffect(() => {
  async function loadCounselors() {
    try {
      const data = await apiFetch("/api/users");

      // Filter only counselors
      const onlyCounselors = (data.users || []).filter(
        (u) => u.role === "counselor" && u.isActive
      );

      setCounselors(onlyCounselors);
    } catch (err) {
      console.error("Failed to load counselors", err);
    }
  }

  loadCounselors();
  }, []);

  useEffect(() => {
  async function loadDropdownData() {
    try {
      // Load Countries
      const countryRes = await apiFetch("/api/settings/countries");

      const activeCountries = (countryRes.countries || []).filter(
        (c) => c.isActive
      );

      setCountries(activeCountries);
    } catch (err) {
      console.error("Failed to load dropdown data", err);
    }
  }

  loadDropdownData();
  }, []);

  async function submit() {
    setErr("");
    if (!form.name.trim()) return setErr("Name is required");

    setLoading(true);
    try {
      const data = await apiFetch(`/api/students/${student._id}`, {
        method: "PATCH",
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email || undefined,
          phone: form.phone || undefined,

          leadSource: form.source,
          countryPreference: form.country,
          stage: form.stage,
          visaStatus: form.visaStatus,
          address: form.address || undefined,
          counselorName: form.counselorName || undefined,
        }),
      });

      // backend returns { student }
      onUpdated?.(data.student || { ...student, ...data });
    } catch (e) {
      setErr(e.message || "Update failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-lg p-6 space-y-4 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between">
        <h2 className="text-lg text-black font-semibold">Edit Student</h2>
        <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X size={18}/>
        </button>
        </div>

        {err && (
          <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
            {err}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <label className="text-black">
            Student Name
            <input
              className="w-full border border-gray-300 text-black rounded-lg p-2"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </label>

          <label className="text-black">
            Email
            <input
              className="w-full border border-gray-300 text-black rounded-lg p-2"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </label>

          <label className="text-black">
            Phone
            <input
              className="w-full border border-gray-300 text-black rounded-lg p-2"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </label>

          <label className="text-black">
            Lead Source
            <select
              className="w-full border border-gray-300 text-black rounded-lg p-2"
              value={form.source}
              onChange={(e) => setForm({ ...form, source: e.target.value })}
            >
              <option>Website</option>
              <option>Referral</option>
              <option>Social Media</option>
              <option>Walk-in</option>
              <option>Education Fair</option>
            </select>
          </label>

          <div>
            <label className=" text-black">Country</label>

            <select
              className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg text-sm text-black"
              value={form.country}
              onChange={(e) =>
                setForm({ ...form, country: e.target.value })
              }
            >
              <option value="">Select Country</option>

              {countries.map((c) => (
                <option key={c._id} value={c.name}>
                  {c.name}
                </option>
              ))}
              {/* <option value="Other">Ohter</option> */}

            </select>

             {/* {form.country === "Other" && (
                <input
                  placeholder="Enter Country Name"
                  className="w-full mt-2 border border-gray-300 text-black rounded-lg p-2"
                  value={form.cumtomCountry}
                  onChange={(e) =>
                    setForm({ ...form, cumtomCountry: e.target.value })
                  }
                />
              )} */}
          </div>

          <label className="text-black">
            Stage
            <select
              className="w-full border border-gray-300 text-black rounded-lg p-2"
              value={form.stage}
              onChange={(e) => setForm({ ...form, stage: e.target.value })}
            >
              <option value="lead">lead</option>
              <option value="counseling">counseling</option>
              <option value="eligible">eligible</option>
              <option value="applied">applied</option>
              <option value="offer">offer</option>
              <option value="visa applied">visa applied</option>
              <option value="visa approved">visa approved</option>
              <option value="departed">departed</option>
            </select>
          </label>

          <label className="text-black">
            Visa Status
            <select
              className="w-full border border-gray-300 text-black rounded-lg p-2"
              value={form.visaStatus}
              onChange={(e) => setForm({ ...form, visaStatus: e.target.value })}
            >
              <option value="pending">pending</option>
              <option value="interview">interview</option>
              <option value="approved">approved</option>
              <option value="rejected">rejected</option>
            </select>
          </label>

          <label className="text-black">
            Address
            <input
              className="w-full border border-gray-300 text-black rounded-lg p-2"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
            />
          </label>

          <label className="text-black">
            Counselor

            <select
              className="w-full border border-gray-300 text-black rounded-lg p-2"
              value={form.counselorName}
              onChange={(e) =>
                setForm({ ...form, counselorName: e.target.value })
              }
            >
              <option value="">Select Counselor</option>

              {counselors.map((c) => (
                <option key={c._id} value={c.name}>
                  {c.name} ({c.email})
                </option>
              ))}
            </select>
          </label>
        </div>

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
            {loading ? "Updating..." : "Update Student"}
          </button>
        </div>
      </div>
    </div>
  );
}


const stageColors = {
  counseling: "bg-blue-100 text-blue-600",
  applied: "bg-yellow-100 text-yellow-700",
  offer: "bg-yellow-100 text-yellow-700",
  eligible: "bg-purple-100 text-purple-600",
  "visa applied": "bg-blue-100 text-blue-600",
  "visa approved": "bg-green-100 text-green-600",
  lead: "bg-gray-100 text-gray-700",
  departed: "bg-emerald-100 text-emerald-700",
};

const visaColors = {
  pending: "bg-gray-100 text-gray-600",
  interview: "bg-yellow-100 text-yellow-700",
  approved: "bg-green-100 text-green-600",
  rejected: "bg-red-100 text-red-600",
};
