// "use client";

// import {
//   Search,
//   Plus,
//   Eye,
//   Pencil,
//   MoreVertical,
//   ChevronDown,
// } from "lucide-react";
// import { useState, useMemo } from "react";
// import Link from "next/link";

// export default function StudentsPage() {
//     const [students, setStudents] = useState(initialStudents);
//     const [openModal, setOpenModal] = useState(false);

//   return (
//     <div className=" space-y-6">

//       {/* ================= HEADER ================= */}
//       <div className="flex items-start justify-between">
//         <div>
//           <h1 className="text-3xl font-semibold text-gray-900">Students</h1>
//           <p className="text-sm text-gray-500 mt-1">
//             Manage all student records and applications
//           </p>
//         </div>

//         <button
//         onClick={() => setOpenModal(true)}
//         className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700"
//         >
//         <Plus size={16} />
//         Add Student
//         </button>

//       </div>

//       {/* ================= FILTER BAR ================= */}
//       <div className="flex flex-col lg:flex-row gap-4">

//         {/* Search */}
//         <div className="relative w-full lg:max-w-sm">
//           <Search
//             size={18}
//             className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
//           />
//           <input
//             placeholder="Search by name, phone, or email"
//             className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 text-sm text-black"
//           />
//         </div>

//         {/* Stage filter */}
//         <FilterSelect label="All Stages" />

//         {/* Country filter */}
//         <FilterSelect label="All Countries" />
//       </div>

//       {/* ================= TABLE ================= */}
//       <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">

//         <table className="w-full text-sm">
//           <thead className="bg-gray-50 text-gray-500">
//             <tr>
//               <th className="px-4 py-3">
//                 <input type="checkbox" />
//               </th>
//               <th className="text-left px-4 py-3">Student Name</th>
//               <th className="text-left px-4 py-3">Lead Source</th>
//               <th className="text-left px-4 py-3">Country</th>
//               <th className="text-left px-4 py-3">Stage</th>
//               <th className="text-left px-4 py-3">Counselor</th>
//               <th className="text-left px-4 py-3">Visa Status</th>
//               <th className="text-left px-4 py-3">Payment Due</th>
//               <th className="text-left px-4 py-3">Updated</th>
//               <th className="text-left px-4 py-3">Actions</th>
//             </tr>
//           </thead>

//           <tbody className="divide-y">
//             {students.map((s) => (
//               <tr key={s.name} className="hover:bg-gray-50">

//                 <td className="px-4 py-3">
//                   <input type="checkbox" />
//                 </td>

//                 {/* Student */}
//                 <td className="px-4 py-3">
//                   <div className="flex items-center gap-3">
//                     <div className="h-9 w-9 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-medium">
//                       {s.name[0]}
//                     </div>
//                     <div>
//                       <p className="font-medium text-gray-900">{s.name}</p>
//                       <p className="text-gray-500 text-xs">{s.email}</p>
//                     </div>
//                   </div>
//                 </td>

//                 <td className="px-4 py-3 text-gray-900">{s.source}</td>
//                 <td className="px-4 py-3 text-gray-900">{s.country}</td>

//                 {/* Stage */}
//                 <td className="px-4 py-3">
//                   <Badge color={s.stageColor}>{s.stage}</Badge>
//                 </td>

//                 <td className="px-4 py-3 text-gray-900">{s.counselor}</td>

//                 {/* Visa */}
//                 <td className="px-4 py-3">
//                   <Badge color={s.visaColor}>{s.visa}</Badge>
//                 </td>

//                 {/* Payment */}
//                 <td className={`px-4 py-3 font-medium ${s.paymentColor}`}>
//                   {s.payment}
//                 </td>

//                 <td className="px-4 py-3 text-gray-900">{s.updated}</td>

//                 {/* Actions */}
//                 <td className="px-4 py-3">
//                   <div className="flex items-center gap-2 text-gray-500">
//                     <Link href={`/students/${encodeURIComponent(s.email)}`}>
//                     <Eye size={16} className="cursor-pointer hover:text-blue-600" />
//                     </Link>
//                     <Pencil size={16} className="cursor-pointer hover:text-blue-600" />
//                     <MoreVertical size={16} className="cursor-pointer" />
//                   </div>
//                 </td>

//               </tr>
//             ))}
//           </tbody>
//         </table>

//         {/* ================= FOOTER ================= */}
//         <div className="flex items-center justify-between px-4 py-3 text-sm text-gray-500">
//           <span>Showing 1 to 6 of 6 students</span>
//           <div className="flex gap-2">
//             <button className="px-3 py-1 border rounded-lg">Previous</button>
//             <button className="px-3 py-1 border rounded-lg">Next</button>
//           </div>
//         </div>
//       </div>
//         {openModal && (
//         <AddStudentModal
//             onClose={() => setOpenModal(false)}
//             onAdd={(student) => {
//             setStudents((prev) => [...prev, student]);
//             setOpenModal(false);
//             }}
//         />
//         )}

//     </div>
//   );
// }

// /* ================= SMALL COMPONENTS ================= */

// function FilterSelect({ label }) {
//   return (
//     <button className="flex items-center justify-between gap-2 px-4 py-2 rounded-lg border border-gray-200 text-sm text-gray-600 bg-white w-full lg:w-48">
//       {label}
//       <ChevronDown size={16} />
//     </button>
//   );
// }

// function Badge({ children, color }) {
//   return (
//     <span
//       className={`px-3 py-1 rounded-full text-xs font-medium ${color}`}
//     >
//       {children}
//     </span>
//   );
// }

// /* ================= DATA ================= */

// const initialStudents = [
//   {
//     name: "Sarah Johnson",
//     email: "sarah.j@email.com",
//     source: "Website",
//     country: "Canada",
//     stage: "visa applied",
//     stageColor: "bg-blue-100 text-blue-600",
//     counselor: "Emily Chen",
//     visa: "interview",
//     visaColor: "bg-yellow-100 text-yellow-700",
//     payment: "Paid",
//     paymentColor: "text-green-600",
//     updated: "12/10/2024",
//   },
//   {
//     name: "Michael Chen",
//     email: "michael.c@email.com",
//     source: "Referral",
//     country: "UK",
//     stage: "offer",
//     stageColor: "bg-yellow-100 text-yellow-700",
//     counselor: "David Wilson",
//     visa: "pending",
//     visaColor: "bg-gray-100 text-gray-600",
//     payment: "$1500",
//     paymentColor: "text-red-600",
//     updated: "12/18/2024",
//   },
//   {
//     name: "Priya Sharma",
//     email: "priya.s@email.com",
//     source: "Social Media",
//     country: "Australia",
//     stage: "counseling",
//     stageColor: "bg-blue-100 text-blue-600",
//     counselor: "Emily Chen",
//     visa: "pending",
//     visaColor: "bg-gray-100 text-gray-600",
//     payment: "$500",
//     paymentColor: "text-red-600",
//     updated: "12/15/2024",
//   },
//   {
//     name: "James Anderson",
//     email: "james.a@email.com",
//     source: "Walk-in",
//     country: "USA",
//     stage: "applied",
//     stageColor: "bg-yellow-100 text-yellow-700",
//     counselor: "David Wilson",
//     visa: "pending",
//     visaColor: "bg-gray-100 text-gray-600",
//     payment: "Paid",
//     paymentColor: "text-green-600",
//     updated: "12/12/2024",
//   },
//   {
//     name: "Emma Wilson",
//     email: "emma.w@email.com",
//     source: "Education Fair",
//     country: "Germany",
//     stage: "eligible",
//     stageColor: "bg-purple-100 text-purple-600",
//     counselor: "Emily Chen",
//     visa: "pending",
//     visaColor: "bg-gray-100 text-gray-600",
//     payment: "$750",
//     paymentColor: "text-red-600",
//     updated: "12/8/2024",
//   },
//   {
//     name: "Rahul Patel",
//     email: "rahul.p@email.com",
//     source: "Website",
//     country: "Canada",
//     stage: "visa approved",
//     stageColor: "bg-green-100 text-green-600",
//     counselor: "David Wilson",
//     visa: "approved",
//     visaColor: "bg-green-100 text-green-600",
//     payment: "Paid",
//     paymentColor: "text-green-600",
//     updated: "12/5/2024",
//   },
// ];
// // Student Modal
// function AddStudentModal({ onClose, onAdd }) {
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     source: "Website",
//     country: "",
//     stage: "counseling",
//     counselor: "Emily Chen",
//     visa: "pending",
//     payment: "",
//   });

//   function submit() {
//     if (!form.name || !form.email) return;

//     onAdd({
//       ...form,
//       stageColor: stageColors[form.stage],
//       visaColor: visaColors[form.visa],
//       paymentColor: form.payment === "Paid" ? "text-green-600" : "text-red-600",
//       updated: new Date().toLocaleDateString(),
//     });
//   }

//   return (
//     <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center">
//       <div className="bg-white rounded-2xl w-full max-w-lg p-6 space-y-4">

//         <h2 className="text-lg text-black font-semibold">Add New Student</h2>
//         <div className="grid grid-cols-2 gap-2">
//         <label className="text-black">Student Name
//           <input
//           placeholder="Student Name"
//           className="w-full border border-gray-300 text-black rounded-lg p-2"
//           onChange={(e) => setForm({ ...form, name: e.target.value })}
//           />
//         </label>    
        
//         <label className="text-black">Email
//         <input
//           placeholder="Email"
//           className="w-full border border-gray-300 text-black rounded-lg p-2"
//           onChange={(e) => setForm({ ...form, email: e.target.value })}
//         />
//         </label>
//         <label className="text-black">Lead Source
//         <select
//           className="w-full border border-gray-300 text-black rounded-lg p-2"
//           onChange={(e) => setForm({ ...form, source: e.target.value })}
//         >
//           <option>Website</option>
//           <option>Referral</option>
//           <option>Social Media</option>
//           <option>Walk-in</option>
//           <option>Education Fair</option>
//         </select>
//         </label>
//         <label className="text-black">Country
//         <input
//           placeholder="Country"
//           className="w-full border border-gray-300 text-black rounded-lg p-2"
//           onChange={(e) => setForm({ ...form, country: e.target.value })}
//         />
//         </label>
//         <label className="text-black">Stage
//         <select
//           className="w-full border border-gray-300 text-black rounded-lg p-2"
//           onChange={(e) => setForm({ ...form, stage: e.target.value })}
//         >
//           <option value="counseling">counseling</option>
//           <option value="applied">applied</option>
//           <option value="offer">offer</option>
//           <option value="eligible">eligible</option>
//           <option value="visa applied">visa applied</option>
//           <option value="visa approved">visa approved</option>
//         </select>
//         </label>
//         <label className="text-black">Counselor
//         <input
//           placeholder="Counselor"
//           className="w-full border border-gray-300 text-black rounded-lg p-2"
//           onChange={(e) => setForm({ ...form, counselor: e.target.value })}
//         />
//         </label>
//         <label className="text-black">Visa Status
//         <select
//           className="w-full border border-gray-300 text-black rounded-lg p-2"
//           onChange={(e) => setForm({ ...form, visa: e.target.value })}
//         >
//           <option value="pending">pending</option>
//           <option value="interview">interview</option>
//           <option value="approved">approved</option>
//         </select>
//         </label>
//         <label className="text-black">Payment
//         <input
//           placeholder="Payment (Paid or amount)"
//           className="w-full border border-gray-300 text-black rounded-lg p-2"
//           onChange={(e) => setForm({ ...form, payment: e.target.value })}
//         />
//         </label>
//         </div>
        

//         <div className="flex justify-end gap-2 pt-2">
//           <button
//             onClick={onClose}
//             className="px-4 py-2 text-gray-900 border rounded-lg"
//           >
//             Cancel
//           </button>
//           <button
//             onClick={submit}
//             className="px-4 py-2 bg-blue-600 text-white rounded-lg"
//           >
//             Add Student
//           </button>
//         </div>

//       </div>
//     </div>
//   );
// }
// const stageColors = {
//   counseling: "bg-blue-100 text-blue-600",
//   applied: "bg-yellow-100 text-yellow-700",
//   offer: "bg-yellow-100 text-yellow-700",
//   eligible: "bg-purple-100 text-purple-600",
//   "visa applied": "bg-blue-100 text-blue-600",
//   "visa approved": "bg-green-100 text-green-600",
// };

// const visaColors = {
//   pending: "bg-gray-100 text-gray-600",
//   interview: "bg-yellow-100 text-yellow-700",
//   approved: "bg-green-100 text-green-600",
// };
"use client";

import {
  Search,
  Plus,
  Eye,
  Pencil,
  MoreVertical,
  ChevronDown,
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
  
  

  const loadStudents = async () => {
    const qs = new URLSearchParams();
    if (search) qs.set("search", search);
    if (stage) qs.set("stage", stage);
    if (country) qs.set("country", country);

    const data = await apiFetch(`/api/students?${qs.toString()}`);
    setStudents(data.students || []);
  };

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
      loadStudents().catch(console.error);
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
      <div className="flex items-start justify-between">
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

      {/* ================= TABLE ================= */}
      <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-500">
            <tr>
              <th className="px-4 py-3">
                <input type="checkbox" />
              </th>
              <th className="text-left px-4 py-3">Student Name</th>
              <th className="text-left px-4 py-3">Lead Source</th>
              <th className="text-left px-4 py-3">Country</th>
              <th className="text-left px-4 py-3">Stage</th>
              <th className="text-left px-4 py-3">Counselor</th>
              <th className="text-left px-4 py-3">Visa Status</th>
              <th className="text-left px-4 py-3">Updated</th>
              <th className="text-left px-4 py-3">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {students.map((s) => (
              
              <tr key={s._id} className="hover:bg-gray-50">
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

                <td className="px-4 py-3 text-gray-900">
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

                <td className="px-4 py-3 text-gray-900">
                  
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

                <td className="px-4 py-3 text-gray-900">
                  {s.updatedAt ? new Date(s.updatedAt).toLocaleDateString() : "-"}
                </td>

                {/* Actions */}
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2 text-gray-500 relative" onClick={(e) => e.stopPropagation()}>
                    <Link href={`/students/${s._id}`}>
                      <Eye size={16} className="cursor-pointer hover:text-blue-600" />
                    </Link>

                    <Link href={`/students/${s._id}`}>
                      <Pencil size={16} className="cursor-pointer hover:text-blue-600" />
                    </Link>

                    {/* 3-dot menu */}
                    <button
                      type="button"
                      onClick={() => setMenuOpenId((prev) => (prev === s._id ? null : s._id))}
                      className="p-1 rounded-md hover:bg-gray-100"
                    >
                      <MoreVertical size={16} className="cursor-pointer" />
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

        {/* ================= FOOTER ================= */}
        <div className="flex items-center justify-between px-4 py-3 text-sm text-gray-500">
          <span>Showing {students.length} students</span>
          <div className="flex gap-2">
            <button className="px-3 py-1 border rounded-lg">Previous</button>
            <button className="px-3 py-1 border rounded-lg">Next</button>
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
    stage: "counseling",
    visaStatus: "pending",
    address: "",
    counselorName: "",
  });

  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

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
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center">
      <div className="bg-white rounded-2xl w-full max-w-lg p-6 space-y-4">
        <h2 className="text-lg text-black font-semibold">Add New Student</h2>

        {err && (
          <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
            {err}
          </div>
        )}

        <div className="grid grid-cols-2 gap-2">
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

          <label className="text-black">
            Country
            <input
              placeholder="Country"
              className="w-full border border-gray-300 text-black rounded-lg p-2"
              value={form.country}
              onChange={(e) => setForm({ ...form, country: e.target.value })}
            />
          </label>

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
            <input
              placeholder="Emily Chen"
              className="w-full border border-gray-300 text-black rounded-lg p-2"
              value={form.counselorName}
              onChange={(e) => setForm({ ...form, counselorName: e.target.value })}
            />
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
