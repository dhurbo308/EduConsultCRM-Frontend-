"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Globe,
  GraduationCap,
  BookOpen,
  Users,
  Shield,
  Plus,
  Pencil,
  Trash2,
  X,
} from "lucide-react";
import { apiFetch } from "@/app/lib/api";
import { useAuth } from "@/app/context/AuthContext";

const ROLES = ["admin", "counselor", "finance", "manager"];
const MODULES = [
  "Dashboard",
  "Students",
  "Applications",
  "Visa Processing",
  "Payments",
  "Reports",
  "Settings",
];

export default function SettingsPage() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("countries");

  // backend data
  const [countries, setCountries] = useState([]);
  const [universities, setUniversities] = useState([]);
  const [courses, setCourses] = useState([]);
  const [users, setUsers] = useState([]);

  // permissions matrix: { [module]: { [role]: boolean } }
  const [permissions, setPermissions] = useState(() => {
    const base = {};
    for (const m of MODULES) {
      base[m] = {};
      for (const r of ROLES) base[m][r] = false;
    }
    return base;
  });

  const [loading, setLoading] = useState(false);

  // ---------- helpers ----------
  const normalizeList = (data, key) => {
    if (Array.isArray(data)) return data;
    if (data?.[key] && Array.isArray(data[key])) return data[key];
    return [];
  };

  const normalizePermissions = (data) => {
    const list = Array.isArray(data) ? data : data?.permissions || [];
    const base = {};
    for (const m of MODULES) {
      base[m] = {};
      for (const r of ROLES) base[m][r] = false;
    }
    for (const p of list) {
      if (!p?.module || !p?.role) continue;
      if (base[p.module] && p.role in base[p.module]) {
        base[p.module][p.role] = !!p.allowed;
      }
    }
    return base;
  };

  // ---------- loaders ----------
  async function loadCountries() {
    const data = await apiFetch("/api/settings/countries");
    setCountries(normalizeList(data, "countries"));
  }

  async function loadUniversities() {
    const data = await apiFetch("/api/settings/universities");
    setUniversities(normalizeList(data, "universities"));
  }

  async function loadCourses() {
  const data = await apiFetch("/api/settings/courses");
  setCourses(data.courses || []);
  }



  async function loadUsers() {
    // If your usersRoutes returns {users: []}, this works.
    // If your endpoint is different, change this URL.
    const data = await apiFetch("/api/users");
    setUsers(normalizeList(data, "users"));
  }

  async function loadPermissions() {
  const data = await apiFetch("/api/settings/permissions");
  
  // Start from defaults so every module/role exists
  const base = {};
  for (const m of MODULES) {
    base[m] = {};
    for (const r of ROLES) base[m][r] = false;
  }

  // Merge backend matrix
  const matrix = data?.permissions || {};
  for (const m of Object.keys(matrix)) {
    base[m] = base[m] || {};
    for (const r of Object.keys(matrix[m] || {})) {
      base[m][r] = !!matrix[m][r];
    }
  }

  setPermissions(base);
  }

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        if (activeTab === "countries") await loadCountries();
        if (activeTab === "universities") {
          await Promise.all([loadCountries(), loadUniversities()]);
        }
        // if (activeTab === "courses") await loadCourses();
        if (activeTab === "courses") {
        await Promise.all([loadCourses(), loadUniversities()]);
        }

        if (activeTab === "users") await loadUsers();
        if (activeTab === "permissions") await loadPermissions();
      } finally {
        setLoading(false);
      }
    })().catch(console.error);
  }, [activeTab]);

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div>
        <h1 className="text-3xl font-semibold text-gray-900">Settings</h1>
        <p className="text-sm text-gray-500 mt-1">
          Manage system configuration and master data
        </p>
      </div>

      {/* MOBILE TAB SWITCHER */}
      <div className="md:hidden grid grid-cols-3 gap-2 overflow-x-auto pb-2">
        {[
          { key: "countries", label: "Countries" },
          { key: "universities", label: "Universities" },
          { key: "courses", label: "Courses" },
          ...(user?.role === "admin"
            ? [
                { key: "users", label: "Users" },
                { key: "permissions", label: "Permissions" },
              ]
            : []),
        ].map((t) => (
          <button
            key={t.key}
            onClick={() => setActiveTab(t.key)}
            className={`px-4 py-2 rounded-full text-sm whitespace-nowrap border ${
              activeTab === t.key
                ? "bg-blue-600 text-white border-blue-600"
                : "bg-white text-gray-600 border-gray-300"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>


      <div className="flex flex-col md:flex-row gap-6">
        {/* LEFT SIDEBAR */}
        <div className="hidden md:block w-64 bg-white border border-gray-200 rounded-2xl p-4 h-fit">
          <nav className="space-y-2">
            <SidebarItem
              icon={<Globe size={18} />}
              label="Countries"
              active={activeTab === "countries"}
              onClick={() => setActiveTab("countries")}
            />
            <SidebarItem
              icon={<GraduationCap size={18} />}
              label="Universities"
              active={activeTab === "universities"}
              onClick={() => setActiveTab("universities")}
            />
            <SidebarItem
              icon={<BookOpen size={18} />}
              label="Courses"
              active={activeTab === "courses"}
              onClick={() => setActiveTab("courses")}
            />
            {user?.role === "admin" && (
              <SidebarItem
              icon={<Users size={18} />}
              label="Users & Roles"
              active={activeTab === "users"}
              onClick={() => setActiveTab("users")}
            />
            )}
            

            {user?.role === "admin" && (
              <SidebarItem
                icon={<Shield size={18} />}
                label="Permissions"
                active={activeTab === "permissions"}
                onClick={() => setActiveTab("permissions")}
              />
            )}

          </nav>
        </div>

        {/* RIGHT CONTENT */}
        <div className="flex-1 bg-white border border-gray-200 rounded-2xl p-6">
          {loading && (
            <div className="text-sm text-gray-500">Loading...</div>
          )}

          {!loading && activeTab === "countries" && (
            <CountriesTable
              countries={countries}
              onReload={loadCountries}
            />
          )}

          {!loading && activeTab === "universities" && (
            <UniversitiesTable
              universities={universities}
              countries={countries}
              onReload={async () => {
                await Promise.all([loadCountries(), loadUniversities()]);
              }}
            />
          )}

          {/* {!loading && activeTab === "courses" && (
            <CoursesTable courses={courses} onReload={loadCourses} />
          )} */}

          {!loading && activeTab === "courses" && (
            <CoursesTable
              courses={courses}
              universities={universities}
              onReload={loadCourses}
            />
          )}

          {!loading && activeTab === "users" && (
            <UsersRolesTable users={users} />
          )}

          {!loading && activeTab === "permissions" && (
            <PermissionsTable
              permissions={permissions}
              setPermissions={setPermissions}
            />
          )}
        </div>
      </div>
    </div>
  );
}

/* ================= COUNTRIES ================= */

function CountriesTable({ countries, onReload }) {
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null); // country object or null

  async function remove(id) {
    const ok = window.confirm("Delete this country?");
    if (!ok) return;
    await apiFetch(`/api/settings/countries/${id}`, { method: "DELETE" });
    await onReload?.();
  }

  return (
    <>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900">Countries</h2>

        <button
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-1 rounded-2xl text-sm hover:bg-blue-700"
          onClick={() => {
            setEditing(null);
            setOpen(true);
          }}
        >
          <Plus size={16} />
          Add Country
        </button>
      </div>

      {/* MOBILE CARDS */}
      <div className="md:hidden space-y-3">
        {countries.map((c) => (
          <div
            key={c._id}
            className="bg-white border border-gray-200 rounded-xl p-4 flex justify-between items-center"
          >
            <div>
              <p className="font-medium text-gray-900">{c.name}</p>
              <p className="text-xs text-gray-500">
                Students: {c.students}
              </p>
              <p
                className={`text-xs mt-1 ${
                  c.isActive ? "text-green-600" : "text-gray-400"
                }`}
              >
                {c.isActive ? "Active" : "Inactive"}
              </p>
            </div>

            <div className="flex gap-3 text-gray-500">
              <button
                onClick={() => {
                  setEditing(c);
                  setOpen(true);
                }}
              >
                <Pencil size={16} />
              </button>
              <button onClick={() => remove(c._id)}>
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}

        {countries.length === 0 && (
          <div className="text-center text-gray-400 py-8">
            No countries found
          </div>
        )}
      </div>


      <div className="hidden md:block">
      <table className="w-full text-sm">
        <thead className="text-gray-500 border-b border-gray-300">
          <tr>
            <th className="text-left py-2">COUNTRY NAME</th>
            <th className="text-left py-2">ACTIVE STUDENTS</th>
            <th className="text-left py-2">STATUS</th>
            <th className="text-left py-2">ACTIONS</th>
          </tr>
        </thead>

        <tbody className="divide-y">
          {countries.map((c) => (
            <tr key={c._id} className="hover:bg-gray-100 border-b border-gray-300">
              <td className="py-2 font-medium text-gray-900">{c.name}</td>
              <td className="py-2 font-medium text-gray-900">{c.students}</td>

              <td className="py-2">
                <span className={c.isActive ? "text-green-600 font-medium" : "text-gray-400"}>
                  {c.isActive ? "Active" : "Inactive"}
                </span>
              </td>

              <td className="py-2">
                <div className="flex items-center gap-3 text-gray-500">
                  <button
                    onClick={() => {
                      setEditing(c);
                      setOpen(true);
                    }}
                    title="Edit"
                  >
                    <Pencil size={16} className="hover:text-blue-600" />
                  </button>
                  <button onClick={() => remove(c._id)} title="Delete">
                    <Trash2 size={16} className="hover:text-red-600" />
                  </button>
                </div>
              </td>
            </tr>
          ))}

          {countries.length === 0 && (
            <tr>
              <td colSpan={3} className="py-8 text-center text-gray-400">
                No countries found
              </td>
            </tr>
          )}
        </tbody>
      </table>
      </div>
      {open && (
        <CountryModal
          country={editing}
          onClose={() => setOpen(false)}
          onSaved={async () => {
            setOpen(false);
            await onReload?.();
          }}
        />
      )}
    
    </>
  );
}

function CountryModal({ country, onClose, onSaved }) {
  const [name, setName] = useState(country?.name || "");
  const [isActive, setIsActive] = useState(country?.isActive ?? true);
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState("");

  async function submit() {
    setErr("");
    if (!name.trim()) return setErr("Name is required");

    setSaving(true);
    try {
      if (country?._id) {
        await apiFetch(`/api/settings/countries/${country._id}`, {
          method: "PATCH",
          body: JSON.stringify({ name: name.trim(), isActive }),
        });
      } else {
        await apiFetch("/api/settings/countries", {
          method: "POST",
          body: JSON.stringify({ name: name.trim(), isActive }),
        });
      }
      await onSaved?.();
    } catch (e) {
      setErr(e.message || "Failed");
    } finally {
      setSaving(false);
    }
  }

  return (
    <ModalShell title={country?._id ? "Edit Country" : "Add Country"} onClose={onClose}>
      {err && <ErrorBox text={err} />}

      <label className="text-sm text-gray-600">
        Country Name
        <input
          className="w-full mt-1 border border-gray-300 rounded-lg p-2 text-black"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>

      <label className="flex items-center gap-2 text-sm text-gray-700 mt-2">
        <input
          type="checkbox"
          checked={isActive}
          onChange={(e) => setIsActive(e.target.checked)}
          className="h-4 w-4 accent-blue-600"
        />
        Active
      </label>

      <ModalActions
        onClose={onClose}
        onSubmit={submit}
        saving={saving}
        submitLabel={country?._id ? "Save" : "Create"}
      />
    </ModalShell>
  );
}

/* ================= UNIVERSITIES ================= */

function UniversitiesTable({ universities, countries, onReload }) {
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const countryMap = useMemo(() => {
    const m = new Map();
    for (const c of countries) m.set(String(c._id), c);
    return m;
  }, [countries]);

  async function remove(id) {
    const ok = window.confirm("Delete this university?");
    if (!ok) return;
    await apiFetch(`/api/settings/universities/${id}`, { method: "DELETE" });
    await onReload?.();
  }

  return (
    <>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900">Universities</h2>

        <button
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-1 rounded-2xl text-sm hover:bg-blue-700"
          onClick={() => {
            setEditing(null);
            setOpen(true);
          }}
        >
          <Plus size={16} />
          Add University
        </button>
      </div>
      {/* ================= MOBILE CARDS ================= */}
      <div className="md:hidden space-y-3">
        {universities.map((u) => {
          const c = countryMap.get(String(u.countryId?._id || u.countryId));

          return (
            <div
              key={u._id}
              className="bg-white border border-gray-200 rounded-xl p-4 flex justify-between items-start"
            >
              {/* LEFT */}
              <div className="space-y-1">
                <p className="font-medium text-gray-900">{u.name}</p>

                <p className="text-xs text-gray-500">
                  Country: {c?.name || "-"}
                </p>

                <p className="text-xs text-gray-500">
                  Applications: {u.applications ?? 0}
                </p>

                <p
                  className={`text-xs font-medium ${
                    u.isActive ? "text-green-600" : "text-gray-400"
                  }`}
                >
                  {u.isActive ? "Active" : "Inactive"}
                </p>
              </div>

              {/* RIGHT ACTIONS */}
              <div className="flex gap-3 text-gray-500">
                <button
                  onClick={() => {
                    setEditing(u);
                    setOpen(true);
                  }}
                  title="Edit"
                >
                  <Pencil size={16} className="hover:text-blue-600" />
                </button>

                <button
                  onClick={() => remove(u._id)}
                  title="Delete"
                >
                  <Trash2 size={16} className="hover:text-red-600" />
                </button>
              </div>
            </div>
          );
        })}

        {universities.length === 0 && (
          <div className="py-10 text-center text-gray-400">
            No universities found
          </div>
        )}
      </div>


     <div className="hidden md:block">
      <table className="w-full text-sm">
        <thead className="text-gray-500 border-b border-gray-300">
          <tr>
            <th className="text-left py-2">UNIVERSITY NAME</th>
            <th className="text-left py-2">COUNTRY</th>
            <th className="text-left py-2">APPLICATIONS</th>
            <th className="text-left py-2">STATUS</th>
            <th className="text-left py-2">ACTIONS</th>
          </tr>
        </thead>

        <tbody className="divide-y">
          {universities.map((u) => {
            const c = countryMap.get(String(u.countryId?._id || u.countryId));
            return (
              <tr key={u._id} className="hover:bg-gray-100 border-b border-gray-300">
                <td className="py-2 font-medium text-gray-900">{u.name}</td>
                <td className="py-2 text-gray-900">{c?.name || "-"}</td>
                <td className="py-2 font-medium text-gray-900">{u.applications}</td>
                <td className="py-2">
                  <span className={u.isActive ? "text-green-600 font-medium" : "text-gray-400"}>
                    {u.isActive ? "Active" : "Inactive"}
                  </span>
                </td>
                <td className="py-2">
                  <div className="flex items-center gap-3 text-gray-500">
                    <button
                      onClick={() => {
                        setEditing(u);
                        setOpen(true);
                      }}
                      title="Edit"
                    >
                      <Pencil size={16} className="hover:text-blue-600" />
                    </button>
                    <button onClick={() => remove(u._id)} title="Delete">
                      <Trash2 size={16} className="hover:text-red-600" />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}

          {universities.length === 0 && (
            <tr>
              <td colSpan={4} className="py-8 text-center text-gray-400">
                No universities found
              </td>
            </tr>
          )}
        </tbody>
      </table>
      </div>

      {open && (
        <UniversityModal
          university={editing}
          countries={countries}
          onClose={() => setOpen(false)}
          onSaved={async () => {
            setOpen(false);
            await onReload?.();
          }}
        />
      )}
    </>
  );
}

function UniversityModal({ university, countries, onClose, onSaved }) {
  const [name, setName] = useState(university?.name || "");
  const [countryId, setCountryId] = useState(
    String(university?.country?._id || university?.country || "")
  );
  const [isActive, setIsActive] = useState(university?.isActive ?? true);

  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState("");

  async function submit() {
    setErr("");
    if (!name.trim()) return setErr("Name is required");
    if (!countryId) return setErr("Country is required");

    setSaving(true);
    try {
      if (university?._id) {
        await apiFetch(`/api/settings/universities/${university._id}`, {
          method: "PATCH",
          body: JSON.stringify({
            name: name.trim(),
            country: countryId,
            isActive,
          }),
        });
      } else {
        await apiFetch("/api/settings/universities", {
          method: "POST",
          body: JSON.stringify({
            name: name.trim(),
            country: countryId,
            isActive,
          }),
        });
      }
      await onSaved?.();
    } catch (e) {
      setErr(e.message || "Failed");
    } finally {
      setSaving(false);
    }
  }

  return (
    <ModalShell title={university?._id ? "Edit University" : "Add University"} onClose={onClose}>
      {err && <ErrorBox text={err} />}

      <label className="text-sm text-gray-600">
        University Name
        <input
          className="w-full mt-1 border border-gray-300 rounded-lg p-2 text-black"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>

      <label className="text-sm text-gray-600">
        Country
        <select
          className="w-full mt-1 border border-gray-300 rounded-lg p-2 text-black bg-white"
          value={countryId}
          onChange={(e) => setCountryId(e.target.value)}
        >
          <option value="">Select country</option>
          {countries.map((c) => (
            <option key={c._id} value={String(c._id)}>
              {c.name}
            </option>
          ))}
        </select>
      </label>

      <label className="flex items-center gap-2 text-sm text-gray-700 mt-2">
        <input
          type="checkbox"
          checked={isActive}
          onChange={(e) => setIsActive(e.target.checked)}
          className="h-4 w-4 accent-blue-600"
        />
        Active
      </label>

      <ModalActions
        onClose={onClose}
        onSubmit={submit}
        saving={saving}
        submitLabel={university?._id ? "Save" : "Create"}
      />
    </ModalShell>
  );
}

/*====================Courses=======================*/

function CoursesTable({ courses, universities, onReload }) {
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  async function remove(id) {
    const ok = window.confirm("Delete this course?");
    if (!ok) return;

    await apiFetch(`/api/settings/courses/${id}`, { method: "DELETE" });
    await onReload?.();
  }
const activeUniversities = universities.filter((u) => u.isActive);

  return (
    <>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900">Courses</h2>

        <button
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-1 rounded-2xl text-sm"
          onClick={() => {
            setEditing(null);
            setOpen(true);
          }}
        >
          + Add Course
        </button>
      </div>

      {/* ================= MOBILE CARDS ================= */}
      <div className="md:hidden space-y-3">
        {courses.map((c) => (
          <div
            key={c._id}
            className="bg-white border border-gray-200 rounded-xl p-4 flex justify-between items-start"
          >
            {/* LEFT */}
            <div className="space-y-1">
              <p className="font-medium text-gray-900">{c.name}</p>

              <p className="text-xs text-gray-500">
                University: {c.university || "-"}
              </p>

              <p
                className={`text-xs font-medium ${
                  c.isActive ? "text-green-600" : "text-gray-400"
                }`}
              >
                {c.isActive ? "Active" : "Inactive"}
              </p>
            </div>

            {/* RIGHT ACTIONS */}
            <div className="flex gap-3 text-gray-500">
              <button
                onClick={() => {
                  setEditing(c);
                  setOpen(true);
                }}
                title="Edit"
              >
                <Pencil size={16} className="hover:text-blue-600" />
              </button>

              <button
                onClick={() => remove(c._id)}
                title="Delete"
              >
                <Trash2 size={16} className="hover:text-red-600" />
              </button>
            </div>
          </div>
        ))}

        {courses.length === 0 && (
          <div className="py-10 text-center text-gray-400">
            No courses found
          </div>
        )}
      </div>


      {/* Table */}
      <div className="hidden md:block">
      <table className="w-full text-sm">
        <thead className="text-gray-500 border-b border-gray-300">
          <tr>
            <th className="text-left py-2">COURSE NAME</th>
            <th className="text-left py-2">UNIVERSITY</th>
            <th className="text-left py-2">STATUS</th>
            <th className="text-left py-2">ACTION</th>
          </tr>
        </thead>

        <tbody>
          {courses.map((c) => (
            <tr key={c._id} className="border-b border-gray-300 hover:bg-gray-100">
              <td className="py-2 font-medium">{c.name}</td>
              <td className="py-2">{c.university}</td>

              <td className="py-2">
                {c.isActive ? (
                  <span className="text-green-600">Active</span>
                ) : (
                  <span className="text-gray-400">Inactive</span>
                )}
              </td>

              <td className="py-2 flex gap-3">
                <button
                  className="text-gray-500"
                  onClick={() => {
                    setEditing(c);
                    setOpen(true);
                  }}
                >
                  <Pencil size={16} className="hover:text-blue-600" />
                </button>

                <button
                  className="text-gray-500"
                  onClick={() => remove(c._id)}
                >
                  <Trash2 size={16} className="hover:text-red-600" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>

      {/* Modal */}
      {open && (
        <CourseModal
          course={editing}
          universities={activeUniversities}
          onClose={() => setOpen(false)}
          onSaved={async () => {
            setOpen(false);
            await onReload?.();
          }}
        />
      )}
    </>
  );
}

function CourseModal({ course, universities, onClose, onSaved }) {
  const [name, setName] = useState(course?.name || "");
  const [universityId, setUniversityId] = useState(
    course?.universityId || ""
  );
  const [isActive, setIsActive] = useState(course?.isActive ?? true);

  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState("");

  async function submit() {
    setErr("");

    if (!name.trim()) return setErr("Course name is required");
    if (!universityId) return setErr("University is required");

    setSaving(true);

    try {
      const payload = {
        name: name.trim(),
        universityId,
        isActive,
      };

      if (course?._id) {
        await apiFetch(`/api/settings/courses/${course._id}`, {
          method: "PATCH",
          body: JSON.stringify(payload),
        });
      } else {
        await apiFetch("/api/settings/courses", {
          method: "POST",
          body: JSON.stringify(payload),
        });
      }

      await onSaved?.();
    } catch (e) {
      setErr(e.message || "Failed");
    } finally {
      setSaving(false);
    }
  }

  return (
    <ModalShell title="Course" onClose={onClose}>
      {err && <ErrorBox text={err} />}

      {/* Course Name */}
      <label className="block text-sm text-gray-600">
        Course Name
        <input
          className="w-full mt-1 border rounded-lg p-2"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>

      {/* University Dropdown */}
      <label className="block text-sm text-gray-600 mt-3">
        University
        <select
          className="w-full mt-1 border rounded-lg p-2 bg-white"
          value={universityId}
          onChange={(e) => setUniversityId(e.target.value)}
        >
          <option value="">-- Select University --</option>
          {universities.map((u) => (
            <option key={u._id} value={u._id}>
              {u.name}
            </option>
          ))}
        </select>
      </label>

      {/* Active */}
      <label className="flex gap-2 mt-3 text-sm">
        <input
          type="checkbox"
          checked={isActive}
          onChange={(e) => setIsActive(e.target.checked)}
        />
        Active
      </label>

      <ModalActions
        onClose={onClose}
        onSubmit={submit}
        saving={saving}
        submitLabel={course?._id ? "Save" : "Create"}
      />
    </ModalShell>
  );
}

/* ================= USERS ================= */

function UsersRolesTable() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [openAdd, setOpenAdd] = useState(false);
  const [editUser, setEditUser] = useState(null);

  async function loadUsers() {
    setLoading(true);
    try {
      const data = await apiFetch("/api/users");
      // expected: { users: [...] }
      setUsers(data.users || []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadUsers().catch(console.error);
  }, []);

  async function handleDelete(id) {
    const ok = window.confirm("Delete this user?");
    if (!ok) return;

    try {
      await apiFetch(`/api/users/${id}`, { method: "DELETE" });
      setUsers((prev) => prev.filter((u) => u._id !== id));
    } catch (e) {
      alert(e.message || "Delete failed");
    }
  }

  async function handleCreate(payload) {
    const data = await apiFetch("/api/users", {
      method: "POST",
      body: JSON.stringify(payload),
    });

    // expected: { user: createdUser }
    const created = data.user || data;
    setUsers((prev) => [created, ...prev]);
  }

  async function handleUpdate(id, payload) {
    const data = await apiFetch(`/api/users/${id}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    });

    // expected: { user: updatedUser }
    const updated = data.user || data;
    setUsers((prev) => prev.map((u) => (u._id === id ? updated : u)));
  }

  return (
    <>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900">Users & Roles</h2>

        <button
          onClick={() => setOpenAdd(true)}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-1 rounded-2xl text-sm hover:bg-blue-700"
        >
          <Plus size={16} />
          Add User
        </button>
      </div>

      {/* ================= MOBILE CARDS ================= */}
      <div className="md:hidden space-y-3">
        {users.map((u) => (
          <div
            key={u._id}
            className="bg-white border border-gray-200 rounded-xl p-4 flex justify-between items-start"
          >
            {/* LEFT */}
            <div className="flex gap-3">
              {/* Avatar */}
              <div className="h-10 w-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-medium">
                {(u.name?.[0] || "U").toUpperCase()}
              </div>

              <div className="space-y-1">
                <p className="font-medium text-gray-900">{u.name}</p>
                <p className="text-xs text-gray-500">{u.email}</p>

                <div className="flex items-center gap-2 mt-1">
                  <RoleBadge role={u.role} />
                  <span
                    className={`text-xs font-medium ${
                      u.isActive ? "text-green-600" : "text-gray-400"
                    }`}
                  >
                    {u.isActive ? "Active" : "Inactive"}
                  </span>
                </div>
              </div>
            </div>

            {/* RIGHT ACTIONS */}
            <div className="flex gap-3 text-gray-500">
              <button
                onClick={() => setEditUser(u)}
                title="Edit"
              >
                <Pencil size={16} className="hover:text-blue-600" />
              </button>

              <button
                onClick={() => handleDelete(u._id)}
                title="Delete"
              >
                <Trash2 size={16} className="hover:text-red-600" />
              </button>
            </div>
          </div>
        ))}

        {users.length === 0 && (
          <div className="py-10 text-center text-gray-400">
            No users found
          </div>
        )}
      </div>


      {/* Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-gray-500 border-b border-gray-300">
            <tr>
              <th className="text-left py-2">Name</th>
              <th className="text-left py-2">Email</th>
              <th className="text-left py-2">Role</th>
              <th className="text-left py-2">Status</th>
              <th className="text-left py-2">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {loading && (
              <tr>
                <td colSpan={5} className="py-10 text-center text-gray-400">
                  Loading users...
                </td>
              </tr>
            )}

            {!loading &&
              users.map((u) => (
                <tr key={u._id} className="hover:bg-gray-100 border-b border-gray-300">
                  {/* Name */}
                  <td className="py-2">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-medium">
                        {(u.name?.[0] || "U").toUpperCase()}
                      </div>
                      <span className="font-medium text-gray-900">{u.name}</span>
                    </div>
                  </td>

                  <td className="py-2 text-gray-900">{u.email}</td>

                  <td className="py-2">
                    <RoleBadge role={u.role} />
                  </td>

                  <td className="py-2">
                    <span className={`font-medium ${u.isActive ? "text-green-600" : "text-gray-400"}`}>
                      {u.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="py-2">
                    <div className="flex items-center gap-3 text-gray-500">
                      <button
                        onClick={() => setEditUser(u)}
                        className="hover:text-blue-600"
                        title="Edit"
                        type="button"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        onClick={() => handleDelete(u._id)}
                        className="hover:text-red-600"
                        title="Delete"
                        type="button"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

            {!loading && users.length === 0 && (
              <tr>
                <td colSpan={5} className="py-10 text-center text-gray-400">
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Add Modal */}
      {openAdd && (
        <AddUserModal
          onClose={() => setOpenAdd(false)}
          onCreated={async (payload) => {
            await handleCreate(payload);
            setOpenAdd(false);
          }}
        />
      )}

      {/* Edit Modal */}
      {editUser && (
        <EditUserModal
          user={editUser}
          onClose={() => setEditUser(null)}
          onSaved={async (payload) => {
            await handleUpdate(editUser._id, payload);
            setEditUser(null);
          }}
        />
      )}
    </>
  );
}

function RoleBadge({ role }) {
  const styles = {
    admin: "bg-red-100 text-red-600",
    counselor: "bg-blue-100 text-blue-600",
    finance: "bg-yellow-100 text-yellow-700",
    manager: "bg-purple-100 text-purple-700",
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-medium ${styles[role] || "bg-gray-100 text-gray-700"}`}>
      {role || "-"}
    </span>
  );
}

function AddUserModal({ onClose, onCreated }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "counselor",
    isActive: true,
  });

  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState("");

  async function submit() {
    setErr("");
    if (!form.name.trim()) return setErr("Name is required");
    if (!form.email.trim()) return setErr("Email is required");
    if (!form.password.trim()) return setErr("Password is required");

    setSaving(true);
    try {
      await onCreated?.({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password, // backend should hash
        role: form.role,
        isActive: form.isActive,
      });
    } catch (e) {
      setErr(e.message || "Create failed");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-white rounded-2xl border shadow-sm">
        <div className="px-5 py-4 border-b border-gray-300 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Add User</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700" type="button">
            <X size={18} />
          </button>
        </div>

        <div className="p-5 space-y-4">
          {err && (
            <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
              {err}
            </div>
          )}

          <Field label="Name">
            <input
              className="w-full border border-gray-300 rounded-lg p-2 text-sm text-black"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </Field>

          <Field label="Email">
            <input
              className="w-full border border-gray-300 rounded-lg p-2 text-sm text-black"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </Field>

          <Field label="Password">
            <input
              type="password"
              className="w-full border border-gray-300 rounded-lg p-2 text-sm text-black"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Role">
              <select
                className="w-full border border-gray-300 rounded-lg p-2 text-sm text-black bg-white"
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
              >
                <option value="admin">admin</option>
                <option value="counselor">counselor</option>
                <option value="finance">finance</option>
                <option value="manager">manager</option>
              </select>
            </Field>

            <Field label="Status">
              <select
                className="w-full border border-gray-300 rounded-lg p-2 text-sm text-black bg-white"
                value={form.isActive ? "active" : "inactive"}
                onChange={(e) => setForm({ ...form, isActive: e.target.value === "active" })}
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </Field>
          </div>
        </div>

        <div className="px-5 py-4 border-t border-gray-300 flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 rounded-lg border text-sm text-gray-800" disabled={saving}>
            Cancel
          </button>
          <button
            onClick={submit}
            className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm disabled:opacity-60"
            disabled={saving}
          >
            {saving ? "Creating..." : "Create User"}
          </button>
        </div>
      </div>
    </div>
  );
}

function EditUserModal({ user, onClose, onSaved }) {
  const [form, setForm] = useState({
    name: user.name || "",
    email: user.email || "",
    role: user.role || "counselor",
    isActive: !!user.isActive,
    password: "", // optional reset
  });

  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState("");

  async function submit() {
    setErr("");
    if (!form.name.trim()) return setErr("Name is required");
    if (!form.email.trim()) return setErr("Email is required");

    setSaving(true);
    try {
      const payload = {
        name: form.name.trim(),
        email: form.email.trim(),
        role: form.role,
        isActive: form.isActive,
      };

      // optional password reset
      if (form.password.trim()) payload.password = form.password;

      await onSaved?.(payload);
    } catch (e) {
      setErr(e.message || "Update failed");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-white rounded-2xl border shadow-sm">
        <div className="px-5 py-4 border-b flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Edit User</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700" type="button">
            <X size={18} />
          </button>
        </div>

        <div className="p-5 space-y-4">
          {err && (
            <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
              {err}
            </div>
          )}

          <Field label="Name">
            <input
              className="w-full border border-gray-300 rounded-lg p-2 text-sm text-black"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </Field>

          <Field label="Email">
            <input
              className="w-full border border-gray-300 rounded-lg p-2 text-sm text-black"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Role">
              <select
                className="w-full border border-gray-300 rounded-lg p-2 text-sm text-black bg-white"
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
              >
                <option value="admin">admin</option>
                <option value="counselor">counselor</option>
                <option value="finance">finance</option>
                <option value="manager">manager</option>
              </select>
            </Field>

            <Field label="Status">
              <select
                className="w-full border border-gray-300 rounded-lg p-2 text-sm text-black bg-white"
                value={form.isActive ? "active" : "inactive"}
                onChange={(e) => setForm({ ...form, isActive: e.target.value === "active" })}
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </Field>
          </div>

          <Field label="Reset Password">
            <input
              type="password"
              className="w-full border border-gray-300 rounded-lg p-2 text-sm text-black"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="Leave empty to keep same"
            />
          </Field>
        </div>

        <div className="px-5 py-4 border-t flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 rounded-lg border text-sm text-gray-800" disabled={saving}>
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



/* ================= PERMISSIONS ================= */

function PermissionsTable({ permissions, setPermissions }) {
  const [saving, setSaving] = useState(false);

  const toggle = (module, role) => {
    setPermissions((prev) => ({
      ...prev,
      [module]: {
        ...prev[module],
        [role]: !prev[module][role],
      },
    }));
  };


  async function saveChanges() {
  setSaving(true);
  try {
    await apiFetch("/api/settings/permissions", {
      method: "POST",
      body: JSON.stringify({ permissions }), //  send matrix directly
    });
    alert("Permissions saved ");
  } catch (e) {
    alert(e.message || "Failed to save permissions");
  } finally {
    setSaving(false);
  }
}


  return (
    <>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900">Permission Matrix</h2>

        <button
          onClick={saveChanges}
          disabled={saving}
          className="hidden md:block bg-blue-600 text-white px-4 py-1 rounded-2xl text-sm hover:bg-blue-700 disabled:opacity-60"
        >
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>

      {/* ================= MOBILE PERMISSIONS ================= */}
      <div className="md:hidden space-y-4">
        {ROLES.map((role) => (
          <div
            key={role}
            className="bg-white border border-gray-200 rounded-xl overflow-hidden"
          >
            {/* Role Header */}
            <div className="px-4 py-3 bg-gray-50 font-medium text-gray-900 capitalize">
              {role}
            </div>

            {/* Module Toggles */}
            <div className="divide-y">
              {MODULES.map((module) => (
                <label
                  key={module}
                  className="flex items-center justify-between px-4 py-3 text-sm"
                >
                  <span className="text-gray-700">{module}</span>

                  <input
                    type="checkbox"
                    checked={!!permissions?.[module]?.[role]}
                    onChange={() => toggle(module, role)}
                    className="h-5 w-5 accent-blue-600"
                  />
                </label>
              ))}
            </div>
          </div>
        ))}

        {/* Save Button */}
        <button
          onClick={saveChanges}
          className="w-full bg-blue-600 text-white py-3 rounded-xl text-sm font-medium"
        >
          Save Changes
        </button>
      </div>

      <div className="hidden md:block">
      <table className="w-full text-sm">
        <thead className="text-gray-500 border-b border-gray-300">
          <tr>
            <th className="text-left py-2">MODULE</th>
            {ROLES.map((r) => (
              <th key={r} className="text-center py-2">
                {r}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="divide-y">
          {MODULES.map((module) => (
            <tr key={module} className="hover:bg-gray-100 border-b border-gray-300">
              <td className="py-2 font-medium text-gray-900">{module}</td>

              {ROLES.map((role) => (
                <td key={role} className="py-2 text-center">
                  <input
                    type="checkbox"
                    checked={!!permissions?.[module]?.[role]}
                    onChange={() => toggle(module, role)}
                    className="h-4 w-4 accent-blue-600"
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </>
  );
}

/* ================= UI HELPERS ================= */

function SidebarItem({ icon, label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition ${
        active
          ? "bg-blue-50 text-blue-600 font-medium"
          : "text-gray-600 hover:bg-gray-50"
      }`}
    >
      {icon}
      {label}
    </button>
  );
}

function ModalShell({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-lg border shadow-sm">
        <div className="px-5 py-4 border-b border-gray-300 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800">
            <X size={18} />
          </button>
        </div>

        <div className="p-5 space-y-4">{children}</div>
      </div>
    </div>
  );
}

function ModalActions({ onClose, onSubmit, saving, submitLabel }) {
  return (
    <div className="pt-2 flex justify-end gap-2">
      <button
        onClick={onClose}
        className="px-4 py-2 text-gray-900 border rounded-lg"
        disabled={saving}
      >
        Cancel
      </button>
      <button
        onClick={onSubmit}
        className="px-4 py-2 bg-blue-600 text-white rounded-lg disabled:opacity-60"
        disabled={saving}
      >
        {saving ? "Saving..." : submitLabel}
      </button>
    </div>
  );
}

function ErrorBox({ text }) {
  return (
    <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
      {text}
    </div>
  );
}

