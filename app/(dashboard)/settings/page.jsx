"use client";

import { useState } from "react";
import {
  Globe,
  GraduationCap,
  Users,
  Shield,
  Plus,
  Pencil,
  Trash2,
} from "lucide-react";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("countries");

  return (
    <div className=" space-y-6">

      {/* ================= HEADER ================= */}
      <div>
        <h1 className="text-3xl font-semibold text-gray-900">
          Settings
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Manage system configuration and master data
        </p>
      </div>

      {/* ================= MAIN LAYOUT ================= */}
      <div className="flex gap-6">

        {/* ===== LEFT SIDEBAR ===== */}
        <div className="w-64 bg-white border rounded-2xl p-4 h-fit">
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
              icon={<Users size={18} />}
              label="Users & Roles"
              active={activeTab === "users"}
              onClick={() => setActiveTab("users")}
            />

            <SidebarItem
              icon={<Shield size={18} />}
              label="Permissions"
              active={activeTab === "permissions"}
              onClick={() => setActiveTab("permissions")}
            />

          </nav>
        </div>

        {/* ===== RIGHT CONTENT ===== */}
        {/* ===== RIGHT CONTENT ===== */}
        <div className="flex-1 bg-white border rounded-2xl p-6">

            {activeTab === "countries" && <CountriesTable />}

            {activeTab === "universities" && <UniversitiesTable />}
            
            {activeTab === "users" && <UsersRolesTable />}

            {activeTab === "permissions" && <PermissionsTable />}
        </div>

      </div>
    </div>
  );
}
function CountriesTable(){
    return (
        <>
        {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">
              Countries
            </h2>

            <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-1 rounded-2xl text-sm hover:bg-blue-700">
              <Plus size={16} />
              Add Country
            </button>
          </div>

          {/* Table */}
          <table className="w-full text-sm">
            <thead className="text-gray-500 border-b">
              <tr>
                <th className="text-left py-2">Country Name</th>
                <th className="text-left py-2">Active Students</th>
                <th className="text-left py-2">Status</th>
                <th className="text-left py-2">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y">
              {countries.map((c) => (
                <tr key={c.name} className="hover:bg-gray-50">

                  <td className="py-2 font-medium text-gray-900">
                    {c.name}
                  </td>

                  <td className="py-2 text-gray-900">
                    {c.students}
                  </td>

                  <td className="py-2">
                    <span className="text-green-600 font-medium">
                      Active
                    </span>
                  </td>

                  <td className="py-2">
                    <div className="flex items-center gap-3 text-gray-500">
                      <Pencil
                        size={16}
                        className="cursor-pointer hover:text-blue-600"
                      />
                      <Trash2
                        size={16}
                        className="cursor-pointer hover:text-red-600"
                      />
                    </div>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </>
    )

    

}
function UniversitiesTable() {
  return (
    <>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900">
          Universities
        </h2>

        <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-1 rounded-2xl text-sm hover:bg-blue-700">
          <Plus size={16} />
          Add Country
        </button>
      </div>

      {/* Table */}
      <table className="w-full text-sm">
        <thead className="text-gray-500 border-b">
          <tr>
            <th className="text-left py-2">University Name</th>
            <th className="text-left py-2">Country</th>
            <th className="text-left py-2">Applications</th>
            <th className="text-left py-2">Status</th>
            <th className="text-left py-2">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y">
          {universities.map((u) => (
            <tr key={u.name} className="hover:bg-gray-50">

              <td className="py-2 font-medium text-gray-900">
                {u.name}
              </td>

              <td className="py-2 text-gray-900">
                {u.country}
              </td>

              <td className="py-2 text-gray-900">
                {u.applications}
              </td>

              <td className="py-2">
                <span className="text-green-600 font-medium">
                  Active
                </span>
              </td>

              <td className="py-2">
                <div className="flex items-center gap-3 text-gray-500">
                  <Pencil
                    size={16}
                    className="cursor-pointer hover:text-blue-600"
                  />
                  <Trash2
                    size={16}
                    className="cursor-pointer hover:text-red-600"
                  />
                </div>
              </td>

            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

function UsersRolesTable() {
  return (
    <>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900">
          Users & Roles
        </h2>

        <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-1 rounded-2xl text-sm hover:bg-blue-700">
          <Plus size={16} />
          Add Country
        </button>
      </div>

      {/* Table */}
      <table className="w-full text-sm">
        <thead className="text-gray-500 border-b">
          <tr>
            <th className="text-left py-2">Name</th>
            <th className="text-left py-2">Email</th>
            <th className="text-left py-2">Role</th>
            <th className="text-left py-2">Status</th>
            <th className="text-left py-2">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y">
          {users.map((u) => (
            <tr key={u.email} className="hover:bg-gray-50">

              {/* Name */}
              <td className="py-2">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-medium">
                    {u.name[0]}
                  </div>
                  <span className="font-medium text-gray-900">
                    {u.name}
                  </span>
                </div>
              </td>

              <td className="py-2 text-gray-900">
                {u.email}
              </td>

              {/* Role */}
              <td className="py-2">
                <RoleBadge role={u.role} />
              </td>

              {/* Status */}
              <td className="py-2">
                <span className="text-green-600 font-medium">
                  Active
                </span>
              </td>

              {/* Actions */}
              <td className="py-2">
                <div className="flex items-center gap-3 text-gray-500">
                  <Pencil
                    size={16}
                    className="cursor-pointer hover:text-blue-600"
                  />
                  <Trash2
                    size={16}
                    className="cursor-pointer hover:text-red-600"
                  />
                </div>
              </td>

            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
function RoleBadge({ role }) {
  const styles = {
    admin: "bg-red-100 text-red-600",
    counselor: "bg-blue-100 text-blue-600",
    finance: "bg-yellow-100 text-yellow-700",
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-medium ${styles[role]}`}
    >
      {role}
    </span>
  );
}

function PermissionsTable() {
  const [permissions, setPermissions] = useState({
    Dashboard: { admin: true, counselor: true, finance: false, manager: true },
    Students: { admin: true, counselor: true, finance: false, manager: true },
    Applications: { admin: true, counselor: true, finance: false, manager: true },
    "Visa Processing": { admin: true, counselor: true, finance: false, manager: true },
    Payments: { admin: true, counselor: false, finance: true, manager: true },
    Reports: { admin: true, counselor: false, finance: true, manager: true },
    Settings: { admin: true, counselor: false, finance: false, manager: false },
  });

  const toggle = (module, role) => {
    setPermissions((prev) => ({
      ...prev,
      [module]: {
        ...prev[module],
        [role]: !prev[module][role],
      },
    }));
  };

  const saveChanges = () => {
    console.log("Saved permissions:", permissions);
    alert("Permissions saved (demo)");
  };

  return (
    <>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900">
          Permission Matrix
        </h2>

        <button
          onClick={saveChanges}
          className="bg-blue-600 text-white px-4 py-1 rounded-2xl text-sm hover:bg-blue-700"
        >
          Save Changes
        </button>
      </div>

      {/* Table */}
      <table className="w-full text-sm">
        <thead className="text-gray-500 border-b">
          <tr>
            <th className="text-left py-2">Module</th>
            <th className="text-center py-2">Admin</th>
            <th className="text-center py-2">Counselor</th>
            <th className="text-center py-2">Finance</th>
            <th className="text-center py-2">Manager</th>
          </tr>
        </thead>

        <tbody className="divide-y">
          {permissionModules.map((module) => (
            <tr key={module} className="hover:bg-gray-50">

              <td className="py-2 font-medium text-gray-900">
                {module}
              </td>

              {["admin", "counselor", "finance", "manager"].map((role) => (
                <td key={role} className="py-2 text-center">
                  <input
                    type="checkbox"
                    checked={permissions[module][role]}
                    onChange={() => toggle(module, role)}
                    className="h-4 w-4 accent-blue-600"
                  />
                </td>
              ))}

            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

/* ================= SMALL COMPONENTS ================= */

function SidebarItem({ icon, label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition
        ${
          active
            ? "bg-blue-50 text-blue-600 font-medium"
            : "text-gray-600 hover:bg-gray-50"
        }
      `}
    >
      {icon}
      {label}
    </button>
  );
}

/* ================= DATA ================= */

const countries = [
  { name: "Canada", students: 50 },
  { name: "USA", students: 40 },
  { name: "UK", students: 42 },
  { name: "Australia", students: 23 },
  { name: "Germany", students: 46 },
  { name: "New Zealand", students: 25 },
  { name: "Ireland", students: 31 },
];
const universities = [
  { name: "University of Toronto", country: "Canada", applications: 23 },
  { name: "MIT", country: "USA", applications: 30 },
  { name: "Imperial College London", country: "UK", applications: 5 },
  { name: "University of Melbourne", country: "Australia", applications: 27 },
  { name: "Technical University of Munich", country: "Germany", applications: 26 },
  { name: "McGill University", country: "New Zealand", applications: 7 },
  { name: "Stanford University", country: "Ireland", applications: 20 },
  { name: "University of Oxford", country: "Canada", applications: 12 },
];
const users = [
  {
    name: "John Doe",
    email: "john@consultancy.com",
    role: "admin",
  },
  {
    name: "Emily Chen",
    email: "emily@consultancy.com",
    role: "counselor",
  },
  {
    name: "David Wilson",
    email: "david@consultancy.com",
    role: "counselor",
  },
  {
    name: "Sarah Martinez",
    email: "sarah@consultancy.com",
    role: "finance",
  },
];

const permissionModules = [
  "Dashboard",
  "Students",
  "Applications",
  "Visa Processing",
  "Payments",
  "Reports",
  "Settings",
];
