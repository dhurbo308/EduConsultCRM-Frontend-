"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { apiFetch } from "@/app/lib/api";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle,
  FileText,
  AlertCircle,
  Upload,
  Download,
  Calendar,
  File,  
} from "lucide-react";

export default function StudentDetailsPage() {
  const { id } = useParams();
  const router =useRouter();
  // console.log("id",id)
 
  const [activeTab, setActiveTab] = useState("overview");

  const [student, setStudent] = useState(null);
  const [applications, setApplications] = useState([]);
  const [payments, setPayments] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [reminders, setReminders] = useState([]); 


  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  // Modals
  const [openTaskModal, setOpenTaskModal] = useState(false);
  const [openApplicationModal, setOpenApplicationModal] = useState(false);
  const [openPaymentModal, setOpenPaymentModal] = useState(false);
  const [openAcademicModal, setOpenAcademicModal] = useState(false);
  const [openDocumentModal, setOpenDocumentModal] = useState(false);
  const [openStageModal, setOpenStageModal] = useState(false);
  

  async function loadAll(){
    setErr("");
    setLoading(true);
    try {
      const s = await apiFetch(`/api/students/${id}`);
      setStudent(s.student);

      const [a, p, t, r] = await Promise.all([
        apiFetch(`/api/students/${id}/applications`),
        apiFetch(`/api/students/${id}/payments`),
        apiFetch(`/api/students/${id}/tasks`),
        apiFetch(`/api/students/${id}/reminders`),
      ]);

      setApplications(a.applications || []);
      setPayments(p.payments || []);
      setTasks(t.tasks || []);
      setReminders(r.reminders || []);
    } catch (e) {
      setErr(e.message || "Failed to load student");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (id) loadAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const dueTotal = useMemo(() => {
    // if you use status "paid" / "pending" / "overdue" / "partial"
    return (payments || [])
      .filter((p) => (p.status || "").toLowerCase() !== "paid")
      .reduce((sum, p) => sum + (Number(p.amount) || 0), 0);
  }, [payments]);

  const paidTotal = useMemo(() => {
    return (payments || [])
      .filter((p) => (p.status || "").toLowerCase() === "paid")
      .reduce((sum, p) => sum + (Number(p.amount) || 0), 0);
  }, [payments]);

  if (loading) return <div className="p-6 text-gray-600">Loading...</div>;
  if (err) return <div className="p-6 text-red-600">{err}</div>;
  if (!student) return <div className="p-6 text-gray-600">Student not found</div>;

  return (
    <div className="space-y-6">
      {/* ================= HEADER ================= */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <Link href="/students">
            <ArrowLeft className="text-gray-500 cursor-pointer" />
          </Link>

          <div className="h-10 w-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-semibold">
            {student.name?.[0]?.toUpperCase()}
          </div>

          <div>
            <h1 className="text-xl font-semibold text-gray-900">{student.name}</h1>
            <div className="flex gap-2 mt-1">
              <Badge color="bg-blue-100 text-blue-600">{student.stage}</Badge>
              <Badge color="bg-yellow-100 text-yellow-700">
                Visa: {student.visaStatus}
              </Badge>
            </div>
          </div>
        </div>

        <div className="flex gap-2 flex-wrap justify-end">
          
          <ActionButton
            label="+ Add Reminder"
            onClick={() => router.push(`/students/${id}/reminder`)}
          />
          <ActionButton label="Update Stage" onClick={() => setOpenStageModal(true)} />
          <ActionButton label="+ Add Task" onClick={() => setOpenTaskModal(true)} />
          <ActionButton
            label="Upload Document"
            icon={<Upload size={16} />}
            onClick={() => setOpenDocumentModal(true)}
          />
        </div>
      </div>

      {/* ================= TABS ================= */}
      <div className="">
        <div className="flex flex-wrap justify-between gap-6 text-sm px-6 bg-white py-2 rounded-lg border-b-2 border-gray-300">
          <Tab label="Overview" value="overview" activeTab={activeTab} setActiveTab={setActiveTab} />
          <Tab label="Personal Info" value="personal" activeTab={activeTab} setActiveTab={setActiveTab} />
          <Tab label="Academic Background" value="academic" activeTab={activeTab} setActiveTab={setActiveTab} />
          <Tab label="Documents" value="documents" activeTab={activeTab} setActiveTab={setActiveTab} />
          <Tab label="Applications" value="applications" activeTab={activeTab} setActiveTab={setActiveTab} />
          <Tab label="Payments" value="payments" activeTab={activeTab} setActiveTab={setActiveTab} />
          <Tab label="Tasks & Notes" value="tasks" activeTab={activeTab} setActiveTab={setActiveTab} />
          <Tab label="Reminders" value="reminders" activeTab={activeTab} setActiveTab={setActiveTab}/>
        </div>
      </div>

      {/* ================= TAB CONTENT ================= */}
      {activeTab === "overview" && (
        <OverviewSection
          student={student}
          applicationsCount={applications.length}
          dueTotal={dueTotal}
        />
      )}

      {activeTab === "personal" && <PersonalInfoSection student={student} />}

      {activeTab === "academic" && (
        <AcademicBackgroundSection student={student} onEdit={() => setOpenAcademicModal(true)} />
      )}

      {activeTab === "documents" && (
        <DocumentsSection
          documents={student.documents || []}
          onAdd={() => setOpenDocumentModal(true)}
        />
      )}

      {activeTab === "applications" && (
        <ApplicationsSection
          applications={applications}
          onAdd={() => setOpenApplicationModal(true)}
        />
      )}

      {activeTab === "payments" && (
        <PaymentsSection
          payments={payments}
          paidTotal={paidTotal}
          dueTotal={dueTotal}
          onAdd={() => setOpenPaymentModal(true)}
        />
      )}

      {activeTab === "tasks" && (
        <TasksNotesSection tasks={tasks} studentId={id} onAdd={() => setOpenTaskModal(true)} />
      )}

      {activeTab === "reminders" && (
        <ReminderSection reminders={reminders} />
      )}


      {/* ================= MODALS ================= */}
      {openStageModal && student && (
        <UpdateStageModal
          student={student}
          onClose={() => setOpenStageModal(false)}
          onUpdated={async () => {
            setOpenStageModal(false);
            await fetchStudent(); // reload student from backend
          }}
        />
      )}

      {openTaskModal && (
        <AddTaskModal
          studentId={student._id}
          onClose={() => setOpenTaskModal(false)}
          onSaved={async () => {
            setOpenTaskModal(false);
            await loadAll();
          }}
        />
      )}

      {openApplicationModal && (
        <AddApplicationModal
          studentId={student._id}
          onClose={() => setOpenApplicationModal(false)}
          onSaved={async () => {
            setOpenApplicationModal(false);
            await loadAll();
          }}
        />
      )}

      {openPaymentModal && (
        <AddPaymentModal
          studentId={student._id}
          onClose={() => setOpenPaymentModal(false)}
          onSaved={async () => {
            setOpenPaymentModal(false);
            await loadAll();
          }}
        />
      )}

      {openAcademicModal && (
        <EditAcademicModal
          student={student}
          onClose={() => setOpenAcademicModal(false)}
          onSaved={async () => {
            setOpenAcademicModal(false);
            await loadAll();
          }}
        />
      )}

      {openDocumentModal && (
        <AddDocumentModal
          student={student}
          onClose={() => setOpenDocumentModal(false)}
          onSaved={async () => {
            setOpenDocumentModal(false);
            await loadAll();
          }}
        />
      )}

     
    </div>
  );
}

/* ================= OVERVIEW ================= */

function OverviewSection({ student, applicationsCount, dueTotal }) {
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard title="Current Stage" value={student.stage || "—"} icon={<FileText />} />
        <StatCard title="Visa Status" value={student.visaStatus || "—"} icon={<CheckCircle />} success />
        <StatCard title="Applications" value={String(applicationsCount)} icon={<FileText />} />
        <StatCard title="Payment Due" value={`BDT ${dueTotal}`} icon={<AlertCircle />} danger />
      </div>

      <div className="bg-white border border-gray-300 rounded-2xl p-6">
        <h2 className="font-semibold mb-4 text-black">Pipeline Progress</h2>

        <div className="relative pl-6 space-y-6">
          {pipelineSteps.map((step, i) => (
            <div key={step} className="flex items-center gap-3">
              <div
                className={`h-5 w-5 rounded-full flex items-center justify-center
                ${i < 6 ? "bg-green-100 text-green-600" : "bg-gray-200 text-gray-400"}`}
              >
                ✓
              </div>
              <span className="text-sm text-gray-700">{step}</span>
            </div>
          ))}
          <div className="absolute left-2 top-2 bottom-2 w-px bg-gray-200" />
        </div>
      </div>
    </>
  );
}

/* ================= PERSONAL INFO ================= */

function PersonalInfoSection({ student }) {
  return (
    <div className="bg-white border border-gray-300 rounded-2xl p-6 mt-6 relative">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-black">Personal Information</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 text-sm">
        <InfoItem label="Full Name" value={student.name || "—"} />
        <InfoItem label="Email" value={student.email || "—"} />
        <InfoItem label="Phone" value={student.phone || "—"} />
        <InfoItem label="Country Preference" value={student.countryPreference || "—"} />
        <InfoItem label="Address" value={student.address || "—"} />
        <InfoItem label="Lead Source" value={student.leadSource || "—"} />

        {/* populate assignedCounselor in backend for this to show */}
        <InfoItem
          label="Assigned Counselor"
          value={student.assignedCounselor?.name || "—"}
        />

        <InfoItem
          label="Registration Date"
          value={student.registrationDate ? new Date(student.registrationDate).toLocaleDateString() : "—"}
        />
      </div>
    </div>
  );
}

/* ================= ACADEMIC ================= */
//main
// function AcademicBackgroundSection({ student, onEdit }) {
//   const a = student.academic || {};
//   return (
//     <div className="space-y-6 mt-6">
//       <div className="bg-white border border-gray-300 rounded-2xl p-6 flex items-center justify-between">
//         <h2 className="text-lg font-semibold text-gray-900">Academic Background</h2>
//         <button
//           onClick={onEdit}
//           className="flex items-center gap-1 text-sm text-black bg-blue-100 px-3 py-1 rounded-lg"
//         >
//           ✎ Edit
//         </button>
//       </div>

//       <AcademicCard title="Secondary School Certificate (SSC)">
//         <AcademicItem label="Board" value={a.ssc?.board || "—"} />
//         <AcademicItem label="Year" value={a.ssc?.year || "—"} />
//         <AcademicItem label="GPA" value={a.ssc?.percentage || "—"} />
//       </AcademicCard>

//       <AcademicCard title="Higher Secondary Certificate (HSC)">
//         <AcademicItem label="Board" value={a.hsc?.board || "—"} />
//         <AcademicItem label="Year" value={a.hsc?.year || "—"} />
//         <AcademicItem label="GPA" value={a.hsc?.percentage || "—"} />
//       </AcademicCard>

//       <AcademicCard title="Bachelor's Degree">
//         <AcademicItem label="University" value={a.bachelor?.university || "—"} />
//         <AcademicItem label="Degree" value={a.bachelor?.degree || "—"} />
//         <AcademicItem label="Year" value={a.bachelor?.year || "—"} />
//         <AcademicItem label="CGPA" value={a.bachelor?.cgpa || "—"} />
//       </AcademicCard>

//       <AcademicCard title="English Language Test">
//         <AcademicItem label="Test Type" value={a.englishTest?.type || "—"} />
//         <AcademicItem label="Overall Score" value={a.englishTest?.score || "—"} />
//         <AcademicItem label="Test Date" value={a.englishTest?.date || "—"} />
//       </AcademicCard>
//     </div>
//   );
// }

function AcademicBackgroundSection({ student, onEdit }) {
  const a = student.academic || {};

  const hasAny =
    a.secondary?.level ||
    a.higherSecondary?.level ||
    a.diploma?.title ||
    a.bachelor?.degree ||
    a.master?.degree ||
    a.englishTest?.type ||
    a.englishTest?.score ||
    a.englishTest?.date;

  return (
    <div className="space-y-6 mt-6">
      <div className="bg-white border border-gray-300 rounded-2xl p-6 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Academic Background</h2>
        <button
          onClick={onEdit}
          className="flex items-center gap-1 text-sm text-black bg-blue-100 px-3 py-1 rounded-lg"
        >
          ✎ Edit
        </button>
      </div>

      {!hasAny ? (
        <div className="bg-white border border-gray-300 rounded-2xl p-6 text-sm text-gray-500">
          No academic information added yet.
        </div>
      ) : null}

      {/* Secondary */}
      {a.secondary?.level ? (
        <AcademicCard title="Secondary Education (SSC / O Level / Dakhil / Vocational)">
          <AcademicItem label="Level" value={a.secondary.level || "—"} />
          <AcademicItem label="Group" value={a.secondary.group || "—"} />
          <AcademicItem label="Board" value={a.secondary.board || "—"} />
          <AcademicItem label="Year" value={a.secondary.year || "—"} />
          <AcademicItem label="Result (GPA/Grade)" value={a.secondary.result || "—"} />
        </AcademicCard>
      ) : null}

      {/* Higher Secondary */}
      {a.higherSecondary?.level ? (
        <AcademicCard title="Higher Secondary (HSC / A Level / Alim / Vocational)">
          <AcademicItem label="Level" value={a.higherSecondary.level || "—"} />
          <AcademicItem label="Group" value={a.higherSecondary.group || "—"} />
          <AcademicItem label="Board" value={a.higherSecondary.board || "—"} />
          <AcademicItem label="Year" value={a.higherSecondary.year || "—"} />
          <AcademicItem label="Result (GPA/Grade)" value={a.higherSecondary.result || "—"} />
        </AcademicCard>
      ) : null}

      {/* Diploma */}
      {a.diploma?.title ? (
        <AcademicCard title="Diploma (After SSC)">
          <AcademicItem label="Type" value={a.diploma.type || "—"} />
          <AcademicItem label="Title" value={a.diploma.title || "—"} />
          <AcademicItem label="Institute" value={a.diploma.institute || "—"} />
          <AcademicItem label="Subject" value={a.diploma.subject || "—"} />
          <AcademicItem label="Year" value={a.diploma.year || "—"} />
          <AcademicItem label="Result" value={a.diploma.result || "—"} />
        </AcademicCard>
      ) : null}

      {/* Bachelor */}
      {a.bachelor?.degree ? (
        <AcademicCard title="Bachelor Degree">
          <AcademicItem label="Type" value={a.bachelor.type || "—"} />
          <AcademicItem label="Degree" value={a.bachelor.degree || "—"} />
          <AcademicItem label="Major" value={a.bachelor.major || "—"} />
          <AcademicItem label="University" value={a.bachelor.university || "—"} />
          <AcademicItem label="Year" value={a.bachelor.year || "—"} />
          <AcademicItem label="Result (CGPA/Grade)" value={a.bachelor.result || "—"} />
        </AcademicCard>
      ) : null}

      {/* Master (only show if bachelor exists and master exists) */}
      {a.bachelor?.degree && a.master?.degree ? (
        <AcademicCard title="Master Degree">
          <AcademicItem label="Degree" value={a.master.degree || "—"} />
          <AcademicItem label="Major" value={a.master.major || "—"} />
          <AcademicItem label="University" value={a.master.university || "—"} />
          <AcademicItem label="Year" value={a.master.year || "—"} />
          <AcademicItem label="Result" value={a.master.result || "—"} />
        </AcademicCard>
      ) : null}

      {/* English Test */}
      {(a.englishTest?.type || a.englishTest?.score || a.englishTest?.date) ? (
        <AcademicCard title="English Language Test">
          <AcademicItem label="Test Type" value={a.englishTest.type || "—"} />
          <AcademicItem label="Score" value={a.englishTest.score || "—"} />
          <AcademicItem label="Test Date" value={a.englishTest.date || "—"} />
        </AcademicCard>
      ) : null}
    </div>
  );
}

function AcademicCard({ title, children }) {
  return (
    <div className="bg-white border border-gray-300 rounded-2xl p-6">
      <h3 className="text-base font-semibold text-gray-900 mb-4">{title}</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 text-sm">
        {children}
      </div>
    </div>
  );
}
function AcademicItem({ label, value }) {
  return (
    <div>
      <p className="text-gray-500">{label}</p>
      <p className="text-gray-900 font-medium mt-1">{value}</p>
    </div>
  );
}
//main
// function EditAcademicModal({ student, onClose, onSaved }) {
//   const [form, setForm] = useState({
//     sscBoard: student.academic?.ssc?.board || "",
//     sscYear: student.academic?.ssc?.year || "",
//     sscPercentage: student.academic?.ssc?.percentage || "",

//     hscBoard: student.academic?.hsc?.board || "",
//     hscYear: student.academic?.hsc?.year || "",
//     hscPercentage: student.academic?.hsc?.percentage || "",

//     bUni: student.academic?.bachelor?.university || "",
//     bDegree: student.academic?.bachelor?.degree || "",
//     bYear: student.academic?.bachelor?.year || "",
//     bCgpa: student.academic?.bachelor?.cgpa || "",

//     enType: student.academic?.englishTest?.type || "",
//     enScore: student.academic?.englishTest?.score || "",
//     enDate: student.academic?.englishTest?.date || "",
//   });

//   const [loading, setLoading] = useState(false);
//   const [err, setErr] = useState("");

//   async function save() {
//     setErr("");
//     setLoading(true);
//     try {
//       await apiFetch(`/api/students/${student._id}`, {
//         method: "PATCH",
//         body: JSON.stringify({
//           academic: {
//             ssc: { board: form.sscBoard, year: form.sscYear, percentage: form.sscPercentage },
//             hsc: { board: form.hscBoard, year: form.hscYear, percentage: form.hscPercentage },
//             bachelor: { university: form.bUni, degree: form.bDegree, year: form.bYear, cgpa: form.bCgpa },
//             englishTest: { type: form.enType, score: form.enScore, date: form.enDate },
//           },
//         }),
//       });
//       await onSaved?.();
//     } catch (e) {
//       setErr(e.message || "Failed to save academic info");
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
//       <div className="bg-white rounded-xl w-full  max-w-2xl shadow-lg overflow-hidden">
//         <div className="px-6 py-4 border-b border-gray-300">
//           <h2 className="text-lg font-semibold text-gray-900">Edit Academic Background</h2>
//         </div>

//         <div className="px-6 py-4 space-y-4">
//           {err && (
//             <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
//               {err}
//             </div>
//           )}

//           <SectionTitle>SSC</SectionTitle>
//           <Grid2>
//             <Input label="Board" value={form.sscBoard} onChange={(e) => setForm({ ...form, sscBoard: e.target.value })} />
//             <Input label="Year" value={form.sscYear} onChange={(e) => setForm({ ...form, sscYear: e.target.value })} />
//             <Input label="GPA" value={form.sscPercentage} onChange={(e) => setForm({ ...form, sscPercentage: e.target.value })} />
//           </Grid2>

//           <SectionTitle>HSC</SectionTitle>
//           <Grid2>
//             <Input label="Board" value={form.hscBoard} onChange={(e) => setForm({ ...form, hscBoard: e.target.value })} />
//             <Input label="Year" value={form.hscYear} onChange={(e) => setForm({ ...form, hscYear: e.target.value })} />
//             <Input label="GPA" value={form.hscPercentage} onChange={(e) => setForm({ ...form, hscPercentage: e.target.value })} />
//           </Grid2>

//           <SectionTitle>Bachelor</SectionTitle>
//           <Grid2>
//             <Input label="University" value={form.bUni} onChange={(e) => setForm({ ...form, bUni: e.target.value })} />
//             <Input label="Degree" value={form.bDegree} onChange={(e) => setForm({ ...form, bDegree: e.target.value })} />
//             <Input label="Year" value={form.bYear} onChange={(e) => setForm({ ...form, bYear: e.target.value })} />
//             <Input label="CGPA" value={form.bCgpa} onChange={(e) => setForm({ ...form, bCgpa: e.target.value })} />
//           </Grid2>

//           <SectionTitle>English Test</SectionTitle>
//           <Grid2>
//             <Input label="Test Type" value={form.enType} onChange={(e) => setForm({ ...form, enType: e.target.value })} />
//             <Input label="Score" value={form.enScore} onChange={(e) => setForm({ ...form, enScore: e.target.value })} />
//             <Input label="Test Date" type="date" value={form.enDate} onChange={(e) => setForm({ ...form, enDate: e.target.value })} />
//           </Grid2>
//         </div>

//         <div className="flex justify-end gap-3 bg-gray-50 px-6 py-3">
//           <button
//             onClick={onClose}
//             disabled={loading}
//             className="text-sm text-gray-600 border border-gray-300 px-4 py-2 rounded-lg"
//           >
//             Cancel
//           </button>
//           <button
//             onClick={save}
//             disabled={loading}
//             className="bg-blue-600 text-white px-4 py-1.5 rounded-lg text-sm hover:bg-blue-700 disabled:opacity-60"
//           >
//             {loading ? "Saving..." : "Save"}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

function EditAcademicModal({ student, onClose, onSaved }) {
  const [form, setForm] = useState(() => ({
    secondary: {
      level: student.academic?.secondary?.level || "",
      group: student.academic?.secondary?.group || "",
      board: student.academic?.secondary?.board || "",
      year: student.academic?.secondary?.year || "",
      result: student.academic?.secondary?.result || "",
    },
    higherSecondary: {
      level: student.academic?.higherSecondary?.level || "",
      group: student.academic?.higherSecondary?.group || "",
      board: student.academic?.higherSecondary?.board || "",
      year: student.academic?.higherSecondary?.year || "",
      result: student.academic?.higherSecondary?.result || "",
    },
    diploma: {
      type: student.academic?.diploma?.type || "",
      title: student.academic?.diploma?.title || "",
      institute: student.academic?.diploma?.institute || "",
      subject: student.academic?.diploma?.subject || "",
      year: student.academic?.diploma?.year || "",
      result: student.academic?.diploma?.result || "",
    },
    bachelor: {
      type: student.academic?.bachelor?.type || "",
      degree: student.academic?.bachelor?.degree || "",
      major: student.academic?.bachelor?.major || "",
      university: student.academic?.bachelor?.university || "",
      year: student.academic?.bachelor?.year || "",
      result: student.academic?.bachelor?.result || "",
    },
    master: {
      degree: student.academic?.master?.degree || "",
      major: student.academic?.master?.major || "",
      university: student.academic?.master?.university || "",
      year: student.academic?.master?.year || "",
      result: student.academic?.master?.result || "",
    },
    englishTest: {
      type: student.academic?.englishTest?.type || "",
      score: student.academic?.englishTest?.score || "",
      date: student.academic?.englishTest?.date || "",
    },
  }));

  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const [docTitle, setDocTitle] = useState("");
  const [docStatus, setDocStatus] = useState("received");
  const [docFile, setDocFile] = useState(null);

  const [uploading, setUploading] = useState(false);
  const [uploadErr, setUploadErr] = useState("");
  const [uploadedDocs, setUploadedDocs] = useState(() => student.documents || []);


  async function save() {
    setErr("");
    setLoading(true);
    try {
      // Master only if Bachelor exists
      const payload = {
        ...form,
        master: form.bachelor?.degree ? form.master : { degree: "", major: "", university: "", year: "", result: "" },
      };

      await apiFetch(`/api/students/${student._id}`, {
        method: "PATCH",
        body: JSON.stringify({ academic: payload }),
      });

      await onSaved?.();
    } catch (e) {
      setErr(e.message || "Failed to save academic info");
    } finally {
      setLoading(false);
    }
  }

  async function uploadAcademicDoc() {
  setUploadErr("");
  if (!docFile) return setUploadErr("Please choose a file");
  setUploading(true);

  try {
    const fd = new FormData();
    fd.append("file", docFile);
    fd.append("title", docTitle || "");
    fd.append("status", docStatus);

    const res = await apiFetch(`/api/students/${student._id}/documents/upload`, {
      method: "POST",
      body: fd,
    });

    setUploadedDocs((prev) => [res.document, ...prev]);
    setDocTitle("");
    setDocStatus("received");
    setDocFile(null);
  } catch (e) {
    setUploadErr(e.message || "Upload failed");
  } finally {
    setUploading(false);
  }
  }


  return (
    <div className="fixed inset-0 z-10 flex items-center justify-center bg-black/60">
      <div className="bg-white rounded-xl w-full max-w-3xl shadow-lg overflow-hidden max-h-[90vh] flex flex-col">
        <div className="px-6 py-4 border-b border-gray-300 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Edit Academic Background</h2>
          <button onClick={onClose} className="text-sm px-3 py-1 rounded-lg border border-gray-300">
            X
          </button>
        </div>

        <div className="px-6 py-4 space-y-5 overflow-y-auto">
          {err && (
            <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
              {err}
            </div>
          )}

          {/* Secondary */}
          <SectionTitle>Secondary Education (SSC / O Level / Dakhil / Vocational)</SectionTitle>
          <Grid2>
            <Select
              label="Level"
              options={["SSC", "O Level", "Dakhil", "SSC Vocational", "SSC Trade"]}
              value={form.secondary.level}
              onChange={(v) => setForm({ ...form, secondary: { ...form.secondary, level: v } })}
            />
            <Select
              label="Group"
              options={["Science", "Business Studies", "Humanities", "Vocational"]}
              value={form.secondary.group}
              onChange={(v) => setForm({ ...form, secondary: { ...form.secondary, group: v } })}
            />
           
            <Select
              label="Board"
              options={BD_BOARDS}
              value={form.secondary.board}
              onChange={(v) => setForm({ ...form, secondary: { ...form.secondary, board: v } })}
            />

            <Input
              label="Year"
              value={form.secondary.year}
              onChange={(e) => setForm({ ...form, secondary: { ...form.secondary, year: e.target.value } })}
            />
            <Input
              label="Result (GPA/Grade)"
              value={form.secondary.result}
              onChange={(e) => setForm({ ...form, secondary: { ...form.secondary, result: e.target.value } })}
            />
          </Grid2>

          {/* Higher Secondary (Optional) */}
          <SectionTitle>Higher Secondary (HSC / A Level / Alim / Vocational) (Optional)</SectionTitle>
          <Grid2>
            <Select
              label="Level"
              options={["HSC", "A Level", "Alim", "HSC Vocational"]}
              value={form.higherSecondary.level}
              onChange={(v) => setForm({ ...form, higherSecondary: { ...form.higherSecondary, level: v } })}
            />
            <Select
              label="Group"
              options={["Science", "Business Studies", "Humanities", "Vocational"]}
              value={form.higherSecondary.group}
              onChange={(v) => setForm({ ...form, higherSecondary: { ...form.higherSecondary, group: v } })}
            />
            
            <Select
              label="Board"
              options={BD_BOARDS}
              value={form.higherSecondary.board}
              onChange={(v) =>
                setForm({ ...form, higherSecondary: { ...form.higherSecondary, board: v } })
              }
            />

            <Input
              label="Year"
              value={form.higherSecondary.year}
              onChange={(e) =>
                setForm({ ...form, higherSecondary: { ...form.higherSecondary, year: e.target.value } })
              }
            />
            <Input
              label="Result (GPA/Grade)"
              value={form.higherSecondary.result}
              onChange={(e) =>
                setForm({ ...form, higherSecondary: { ...form.higherSecondary, result: e.target.value } })
              }
            />
          </Grid2>

          {/* Diploma (Optional) */}
          <SectionTitle>Diploma</SectionTitle>
          <Grid2>
            <Select
              label="Diploma Type"
              options={["Engineering / Technical", "Medical / Health", "Agriculture", "Tourism & Hospitality", "Other"]}
              value={form.diploma.type}
              onChange={(v) => setForm({ ...form, diploma: { ...form.diploma, type: v, title: "" } })}
            />
            <Select
              label="Diploma Title"
              options={DIPLOMA_TITLES[form.diploma.type] || DIPLOMA_TITLES.Other}
              value={form.diploma.title}
              onChange={(v) => setForm({ ...form, diploma: { ...form.diploma, title: v } })}
            />
            <Input
              label="Institute"
              value={form.diploma.institute}
              onChange={(e) => setForm({ ...form, diploma: { ...form.diploma, institute: e.target.value } })}
            />
            <Input
              label="Subject"
              value={form.diploma.subject}
              onChange={(e) => setForm({ ...form, diploma: { ...form.diploma, subject: e.target.value } })}
            />
            <Input
              label="Year"
              value={form.diploma.year}
              onChange={(e) => setForm({ ...form, diploma: { ...form.diploma, year: e.target.value } })}
            />
            <Input
              label="Result"
              value={form.diploma.result}
              onChange={(e) => setForm({ ...form, diploma: { ...form.diploma, result: e.target.value } })}
            />
          </Grid2>

          {/* Bachelor */}
          <SectionTitle>Bachelor Degree</SectionTitle>
          <Grid2>
            <Select
              label="Bachelor Type"
              options={["General", "Professional / Specialized", "English Medium"]}
              value={form.bachelor.type}
              onChange={(v) => setForm({ ...form, bachelor: { ...form.bachelor, type: v } })}
            />
            <Select
              label="Degree"
              options={[
                "BA",
                "BSS",
                "BSc",
                "BBS",
                "BCom",
                "BBA",
                "BBM",
                "MBBS",
                "BDS",
                "BSc in Nursing",
                "BPH / BPHN",
                "BSc in Engineering (CSE/EEE/CE/ME/etc.)",
                "BArch",
                "LLB (Honours)",
                "BSc in Agriculture",
                "B.Ed",
                "BA (Hons)",
                "BSc (Hons)",
                "BEng",
              ]}
              value={form.bachelor.degree}
              onChange={(v) => setForm({ ...form, bachelor: { ...form.bachelor, degree: v } })}
            />
            <Input
              label="Major / Subject"
              value={form.bachelor.major}
              onChange={(e) => setForm({ ...form, bachelor: { ...form.bachelor, major: e.target.value } })}
            />
            <Input
              label="University"
              value={form.bachelor.university}
              onChange={(e) => setForm({ ...form, bachelor: { ...form.bachelor, university: e.target.value } })}
            />
            <Input
              label="Year"
              value={form.bachelor.year}
              onChange={(e) => setForm({ ...form, bachelor: { ...form.bachelor, year: e.target.value } })}
            />
            <Input
              label="Result (CGPA/Grade)"
              value={form.bachelor.result}
              onChange={(e) => setForm({ ...form, bachelor: { ...form.bachelor, result: e.target.value } })}
            />
          </Grid2>

          {/* Master (only if Bachelor exists) */}
          {form.bachelor.degree ? (
            <>
              <SectionTitle>Master Degree (Optional)</SectionTitle>
              <Grid2>
                <Select
                  label="Degree"
                  options={[
                    "MA",
                    "MSS",
                    "MSc",
                    "MBS",
                    "MCom",
                    "MBA",
                    "EMBA",
                    "MSc in Engineering",
                    "MPH",
                    "MPHN",
                    "LLM",
                    "M.Ed",
                    "MSc in Nursing",
                    "PGD in IT",
                    "PGD in HRM",
                    "PGD in Public Health",
                    "PGD in Education",
                  ]}
                  value={form.master.degree}
                  onChange={(v) => setForm({ ...form, master: { ...form.master, degree: v } })}
                />
                <Input
                  label="Major / Subject"
                  value={form.master.major}
                  onChange={(e) => setForm({ ...form, master: { ...form.master, major: e.target.value } })}
                />
                <Input
                  label="University"
                  value={form.master.university}
                  onChange={(e) => setForm({ ...form, master: { ...form.master, university: e.target.value } })}
                />
                <Input
                  label="Year"
                  value={form.master.year}
                  onChange={(e) => setForm({ ...form, master: { ...form.master, year: e.target.value } })}
                />
                <Input
                  label="Result"
                  value={form.master.result}
                  onChange={(e) => setForm({ ...form, master: { ...form.master, result: e.target.value } })}
                />
              </Grid2>
            </>
          ) : null}

          {/* English Test */}
          <SectionTitle>English Language Test</SectionTitle>
          <Grid2>
            <Select
              label="Test Type"
              options={["IELTS", "TOEFL", "Duolingo", "PTE", "None"]}
              value={form.englishTest.type}
              onChange={(v) => setForm({ ...form, englishTest: { ...form.englishTest, type: v } })}
            />
            <Input
              label="Score"
              value={form.englishTest.score}
              onChange={(e) => setForm({ ...form, englishTest: { ...form.englishTest, score: e.target.value } })}
            />
            <Input
              label="Test Date"
              type="date"
              value={form.englishTest.date}
              onChange={(e) => setForm({ ...form, englishTest: { ...form.englishTest, date: e.target.value } })}
            />
          </Grid2>

          {/* Academic Documents Upload */}
          <SectionTitle>Upload Academic Documents (SSC/HSC/Diploma/Bachelor etc.)</SectionTitle>

          {uploadErr ? (
            <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
              {uploadErr}
            </div>
          ) : null}

          <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 space-y-3">
            <Input
              label="Document Title"
              placeholder="e.g. SSC Certificate, HSC Marksheet"
              value={docTitle}
              onChange={(e) => setDocTitle(e.target.value)}
            />

            <div>
              <label className="text-sm text-gray-500">Status</label>
              <select
                className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg text-sm text-black"
                value={docStatus}
                onChange={(e) => setDocStatus(e.target.value)}
              >
                <option value="pending">pending</option>
                <option value="received">received</option>
                <option value="verified">verified</option>
              </select>
            </div>

            <div>    
              <label className="block">
                <span className="block mb-2">Choose files</span>
                <input
                  type="file"
                  className="hidden"
                  onChange={(e) => setDocFile(e.target.files?.[0] || null)}
                  id="fileUpload"
                />
                <label
                  htmlFor="fileUpload"
                  className="px-4 py-2  text-white rounded cursor-pointer inline-block"
                >
                  <File className="text-gray-600"/>
                </label>
              </label>
            </div>

            <button
              type="button"
              onClick={uploadAcademicDoc}
              disabled={uploading}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 disabled:opacity-60"
            >
              {uploading ? "Uploading..." : "Upload Document"}
            </button>
          </div>

          {/* Show uploaded docs */}
          {uploadedDocs.length ? (
            <div className="space-y-2">
              {uploadedDocs.slice(0, 5).map((d, i) => (
                <div key={i} className="border border-gray-200 rounded-lg px-3 py-2 flex justify-between">
                  <div>
                    <div className="text-sm font-medium text-gray-900">{d.title}</div>
                    <div className="text-xs text-gray-500">
                      Status: {d.status} • {d.uploadedAt ? new Date(d.uploadedAt).toLocaleDateString() : "—"}
                    </div>
                  </div>
                  {d.fileUrl ? (
                    <a className="text-blue-600 text-sm" href={d.fileUrl} target="_blank" rel="noreferrer">
                      View
                    </a>
                  ) : null}
                </div>
              ))}
            </div>
          ) : null}

        </div>

        <div className="flex justify-end gap-3 bg-gray-50 px-6 py-3">
          <button
            onClick={onClose}
            disabled={loading}
            className="text-sm text-gray-600 border border-gray-300 px-4 py-2 rounded-lg"
          >
            Cancel
          </button>
          <button
            onClick={save}
            disabled={loading}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 disabled:opacity-60"
          >
            {loading ? "Saving..." : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
}

function Select({ label, value, onChange, options = [] }) {
  return (
    <div>
      {label ? <label className="text-sm text-gray-500">{label}</label> : null}
      <select
        className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg text-sm text-black"
        value={value || ""}
        onChange={(e) => onChange?.(e.target.value)}
      >
        <option value="">Select</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}

/* ================= DOCUMENTS ================= */

function DocumentsSection({ documents, onAdd }) {
  const verified = documents.filter((d) => d.status === "verified").length;
  const received = documents.filter((d) => d.status === "received").length;
  const pending = documents.filter((d) => d.status === "pending").length;

  return (
    <div className="bg-white border border-gray-300 rounded-2xl p-6 mt-6 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Document Management</h2>
        <button
          onClick={onAdd}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700"
        >
          <Upload size={18} /> Upload Document
        </button>
      </div>

      <DocumentRow title="Verified Documents" count={verified} />
      <DocumentRow title="Received Documents" count={received} />
      <DocumentRow title="Pending Documents" count={pending} />

      <div className="pt-2 space-y-2">
        {documents.length === 0 ? (
          <div className="text-sm text-gray-400">No documents yet</div>
        ) : (
          documents.map((d, i) => (
            <div key={i} className="border border-gray-300 rounded-xl px-4 py-3 flex items-center justify-between">
              <div>
                <p className="font-semibold text-gray-900">{d.title}</p>
                <p className="text-xs text-gray-500">
                  Status: {d.status} •{" "}
                  {d.uploadedAt ? new Date(d.uploadedAt).toLocaleDateString() : "—"}
                </p>
              </div>

              {d.fileUrl ? (
                <a
                  className="text-blue-600 text-sm flex items-center gap-1"
                  href={d.fileUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Download size={16} /> Download
                </a>
              ) : (
                <span className="text-xs text-gray-400">No file</span>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function DocumentRow({ title, count }) {
  return (
    <div className="border border-gray-300 rounded-xl px-4 py-3 flex items-center justify-between">
      <p className="font-semibold text-gray-900">
        {title} ({count})
      </p>
    </div>
  );
}

function AddDocumentModal({ student, onClose, onSaved }) {
  const [doc, setDoc] = useState({
    title: "",
    status: "received",
    fileUrl: "",
  });

  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const [docTitle, setDocTitle] = useState("");
  const [docStatus, setDocStatus] = useState("received");
  const [docFile, setDocFile] = useState(null);

  const [uploading, setUploading] = useState(false);

   async function uploadAcademicDoc() {
  setUploadErr("");
  if (!docFile) return setUploadErr("Please choose a file");
  setUploading(true);

  try {
    const fd = new FormData();
    fd.append("file", docFile);
    fd.append("title", docTitle || "");
    fd.append("status", docStatus);

    const res = await apiFetch(`/api/students/${student._id}/documents/upload`, {
      method: "POST",
      body: fd,
    });

    setUploadedDocs((prev) => [res.document, ...prev]);
    setDocTitle("");
    setDocStatus("received");
    setDocFile(null);
  } catch (e) {
    setUploadErr(e.message || "Upload failed");
  } finally {
    setUploading(false);
  }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="bg-white rounded-xl w-full  max-w-md shadow-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-300">
          <h2 className="text-lg font-semibold text-gray-900">Add Document</h2>
        </div>

        <div className="px-6 py-4 space-y-4">
          {err && (
            <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
              {err}
            </div>
          )}

           <Input
              label="Document Title"
              placeholder="e.g. SSC Certificate, HSC Marksheet"
              value={docTitle}
              onChange={(e) => setDocTitle(e.target.value)}
            />

            <div>
              <label className="text-sm text-gray-500">Status</label>
              <select
                className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg text-sm text-black"
                value={docStatus}
                onChange={(e) => setDocStatus(e.target.value)}
              >
                <option value="pending">pending</option>
                <option value="received">received</option>
                <option value="verified">verified</option>
              </select>
            </div>

            <div>    
              <label className="block">
                <span className="block mb-2">Choose files</span>
                <input
                  type="file"
                  className="hidden"
                  onChange={(e) => setDocFile(e.target.files?.[0] || null)}
                  id="fileUpload"
                />
                <label
                  htmlFor="fileUpload"
                  className="px-4 py-2  text-white rounded cursor-pointer inline-block"
                >
                  <File className="text-gray-600"/>
                </label>
              </label>
            </div>

            <div className="flex justify-between ">
            <button
              type="button"
              onClick={uploadAcademicDoc}
              disabled={uploading}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 disabled:opacity-60"
            >
              {uploading ? "Uploading..." : "Upload Document"}
            </button>

            <button
            onClick={onClose}
            disabled={loading}
            className="text-sm text-gray-600 border border-gray-300 px-4 py-2 rounded-lg"
            >
              Cancel
            </button>
            </div>
        </div>

      </div>
    </div>
  );
}

/* ================= APPLICATIONS ================= */

function ApplicationsSection({ applications, onAdd }) {
  return (
    <div className="bg-white border border-gray-300 rounded-2xl p-6 mt-6 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">
          Applications ({applications.length})
        </h2>

        <button
          onClick={onAdd}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700"
        >
          + Add Application
        </button>
      </div>

      {applications.length === 0 ? (
        <div className="text-sm text-gray-400">No applications yet</div>
      ) : (
        <div className="space-y-3">
          {applications.map((a) => (
            <ApplicationCard
              key={a._id}
              university={a.university}
              status={a.status}
              course={a.course}
              country={a.country}
              intake={a.intake}
              submitted={a.createdAt}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function ApplicationCard({ university, status, course, country, intake, submitted }) {
  return (
    <div className="border rounded-xl p-4 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h3 className="font-semibold text-gray-900">{university || "—"}</h3>
          {status ? (
            <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">
              {status}
            </span>
          ) : null}
        </div>
      </div>

      <p className="text-sm text-gray-600">Course: {course || "—"}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-y-2 text-sm text-gray-600">
        <p>
          <span className="text-gray-500">Country:</span> {country || "—"}
        </p>
        <p>
          <span className="text-gray-500">Intake:</span> {intake || "—"}
        </p>
        <p>
          <span className="text-gray-500">Submitted:</span> {submitted || "—"}
        </p>
      </div>
    </div>
  );
}

// function AddApplicationModal({ studentId, onClose, onSaved }) {
//   const [application, setApplication] = useState({
//     university: "",
//     course: "",
//     country: "",
//     intake: "",
//     status: "applied",
//     submitted: "",
//   });

//   const [loading, setLoading] = useState(false);
//   const [err, setErr] = useState("");

//   const [countries, setCountries] = useState([]);
//   const [universities, setUniversities] = useState([]);

//   useEffect(() => {
//   async function loadDropdownData() {
//     try {
//       // Load Countries
//       const countryRes = await apiFetch("/api/settings/countries");

//       const activeCountries = (countryRes.countries || []).filter(
//         (c) => c.isActive
//       );

//       setCountries(activeCountries);

//       // Load Universities
//       const uniRes = await apiFetch("/api/settings/universities");

//       const activeUniversities = (uniRes.universities || []).filter(
//         (u) => u.isActive
//       );

//       setUniversities(activeUniversities);
//     } catch (err) {
//       console.error("Failed to load dropdown data", err);
//     }
//   }

//   loadDropdownData();
//   }, []);



//   async function saveApplication() {
//     setErr("");
//     if (!application.university) return setErr("University required");

//     setLoading(true);
//     try {
//       await apiFetch(`/api/students/${studentId}/applications`, {
//         method: "POST",
//         body: JSON.stringify({
//           university: application.university,
//           course: application.course || undefined,
//           country: application.country || undefined,
//           intake: application.intake || undefined,
//           status: application.status || "applied",
//           submitted: application.submitted || undefined,
//         }),
//       });

//       await onSaved?.();
//     } catch (e) {
//       setErr(e.message || "Failed to add application");
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
//       <div className="bg-white rounded-xl w-full max-w-md shadow-lg overflow-hidden">
//         <div className="px-6 py-4 border-b border-gray-300">
//           <h2 className="text-lg font-semibold text-gray-900">Add Application</h2>
//         </div>

//         <div className="px-6 py-4 space-y-4">
//           {err && (
//             <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
//               {err}
//             </div>
//           )}

//           <Input
//             label="Course"
//             value={application.course}
//             onChange={(e) => setApplication({ ...application, course: e.target.value })}
//           />
//           <div>
//             <label className="text-sm text-gray-500">Country</label>

//             <select
//               className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg text-sm text-black"
//               value={application.country}
//               onChange={(e) =>
//                 setApplication({ ...application, country: e.target.value })
//               }
//             >
//               <option value="">Select Country</option>

//               {countries.map((c) => (
//                 <option key={c._id} value={c.name}>
//                   {c.name}
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div>
//             <label className="text-sm text-gray-500">University</label>

//             <select
//               className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg text-sm text-black"
//               value={application.university}
//               onChange={(e) =>
//                 setApplication({ ...application, university: e.target.value })
//               }
//             >
//               <option value="">Select University</option>

//               {/* {universities.map((u) => (
//                 <option key={u._id} value={u.name}>
//                   {u.name} {u.country ? `(${u.country})` : ""}
//                 </option>
//               ))} */}
//               {universities
//               .filter((u) =>
//                 application.country
//                   ? u.country === application.country
//                   : true
//               )
//               .map((u) => (
//                 <option key={u._id} value={u.name}>
//                   {u.name}
//                 </option>
//               ))}

//             </select>
//           </div>

//           <Input
//             label="Intake"
//             placeholder="Fall 2025"
//             value={application.intake}
//             onChange={(e) => setApplication({ ...application, intake: e.target.value })}
//           />

//           <div>
//             <label className="text-sm text-gray-500">Status</label>
//             <select
//               className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg text-sm text-black"
//               value={application.status}
//               onChange={(e) => setApplication({ ...application, status: e.target.value })}
//             >
//               <option value="applied">applied</option>
//               <option value="offer received">offer received</option>
//               <option value="offer accepted">offer accepted</option>
//               <option value="rejected">rejected</option>
//             </select>
//           </div>

//           <Input
//             label="Submitted Date"
//             type="date"
//             value={application.submitted}
//             onChange={(e) => setApplication({ ...application, submitted: e.target.value })}
//           />
//         </div>

//         <div className="flex justify-end gap-3 bg-gray-50 px-6 py-3">
//           <button
//             onClick={onClose}
//             disabled={loading}
//             className="text-sm text-gray-600 border border-gray-300 px-4 py-2 rounded-lg"
//           >
//             Cancel
//           </button>
//           <button
//             onClick={saveApplication}
//             disabled={loading}
//             className="bg-blue-600 text-white px-4 py-1.5 rounded-lg text-sm hover:bg-blue-700 disabled:opacity-60"
//           >
//             {loading ? "Saving..." : "Save Application"}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }



function AddApplicationModal({ studentId, onClose, onSaved }) {
  // ==============================
  // Form State
  // ==============================
  const [application, setApplication] = useState({
    country: "",
    university: "",
    course: "",
    intake: "",
    status: "applied",
    submitted: "",
  });

  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  // ==============================
  // Dropdown Data State
  // ==============================
  const [countries, setCountries] = useState([]);
  const [universities, setUniversities] = useState([]);
  const [courses, setCourses] = useState([]);

  // ==============================
  // Load Dropdown Data
  // ==============================
  useEffect(() => {
    async function loadDropdownData() {
      try {
        //  Load Countries
        const countryRes = await apiFetch("/api/settings/countries");
        setCountries(
          (countryRes.countries || []).filter((c) => c.isActive)
        );

        //  Load Universities
        const uniRes = await apiFetch("/api/settings/universities");
        setUniversities(
          (uniRes.universities || []).filter((u) => u.isActive)
        );

        //  Load Courses
        const courseRes = await apiFetch("/api/settings/courses");
        setCourses(
          (courseRes.courses || []).filter((c) => c.isActive)
        );
      } catch (error) {
        console.error("Failed to load dropdown data", error);
      }
    }

    loadDropdownData();
  }, []);

  // ==============================
  // Save Application
  // ==============================
  async function saveApplication() {
    setErr("");

    if (!application.country) return setErr("Country is required");
    if (!application.university) return setErr("University is required");
    if (!application.course) return setErr("Course is required");

    setLoading(true);

    try {
      await apiFetch(`/api/students/${studentId}/applications`, {
        method: "POST",
        body: JSON.stringify({
          country: application.country,
          university: application.university,
          course: application.course,
          intake: application.intake || undefined,
          status: application.status,
          submitted: application.submitted || undefined,
        }),
      });

      await onSaved?.();
    } catch (e) {
      setErr(e.message || "Failed to add application");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="bg-white rounded-xl w-full max-w-md shadow-lg overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-300">
          <h2 className="text-lg font-semibold text-gray-900">
            Add Application
          </h2>
        </div>

        {/* Body */}
        <div className="px-6 py-4 space-y-4">
          {/* Error */}
          {err && (
            <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
              {err}
            </div>
          )}

          {/* ============================= */}
          {/* Country Dropdown */}
          {/* ============================= */}
          <div>
            <label className="text-sm text-gray-500">Country</label>

            <select
              className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg text-sm text-black"
              value={application.country}
              onChange={(e) =>
                setApplication({
                  ...application,
                  country: e.target.value,
                  university: "", //  Reset University
                  course: "", //  Reset Course
                })
              }
            >
              <option value="">Select Country</option>

              {countries.map((c) => (
                <option key={c._id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* ============================= */}
          {/* University Dropdown */}
          {/* ============================= */}
          <div>
            <label className="text-sm text-gray-500">University</label>

            <select
              className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg text-sm text-black"
              value={application.university}
              onChange={(e) =>
                setApplication({
                  ...application,
                  university: e.target.value,
                  course: "", //  Reset Course when university changes
                })
              }
              disabled={!application.country}
            >
              <option value="">Select University</option>

              {universities
                .filter((u) =>
                  application.country
                    ? u.country === application.country
                    : true
                )
                .map((u) => (
                  <option key={u._id} value={u.name}>
                    {u.name}
                  </option>
                ))}
            </select>
          </div>

          {/* ============================= */}
          {/* Course Dropdown */}
          {/* ============================= */}
          <div>
            <label className="text-sm text-gray-500">Course</label>

            <select
              className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg text-sm text-black"
              value={application.course}
              onChange={(e) =>
                setApplication({
                  ...application,
                  course: e.target.value,
                })
              }
              disabled={!application.university}
            >
              <option value="">Select Course</option>

              {courses
                .filter((c) =>
                  application.university
                    ? c.university === application.university
                    : true
                )
                .map((c) => (
                  <option key={c._id} value={c.name}>
                    {c.name}
                  </option>
                ))}
            </select>
          </div>

          {/* ============================= */}
          {/* Intake */}
          {/* ============================= */}
          <div>
            <label className="text-sm text-gray-500">Intake</label>
            <input
              placeholder="Fall 2025"
              className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg text-sm text-black"
              value={application.intake}
              onChange={(e) =>
                setApplication({
                  ...application,
                  intake: e.target.value,
                })
              }
            />
          </div>

          {/* ============================= */}
          {/* Status */}
          {/* ============================= */}
          <div>
            <label className="text-sm text-gray-500">Status</label>

            <select
              className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg text-sm text-black"
              value={application.status}
              onChange={(e) =>
                setApplication({
                  ...application,
                  status: e.target.value,
                })
              }
            >
              <option value="applied">Applied</option>
              <option value="offer received">Offer Received</option>
              <option value="offer accepted">Offer Accepted</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>

          {/* ============================= */}
          {/* Submitted Date */}
          {/* ============================= */}
          <div>
            <label className="text-sm text-gray-500">Submitted Date</label>

            <input
              type="date"
              className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg text-sm text-black"
              value={application.submitted}
              onChange={(e) =>
                setApplication({
                  ...application,
                  submitted: e.target.value,
                })
              }
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 bg-gray-50 px-6 py-3">
          <button
            onClick={onClose}
            disabled={loading}
            className="text-sm text-gray-600 border border-gray-300 px-4 py-2 rounded-lg"
          >
            Cancel
          </button>

          <button
            onClick={saveApplication}
            disabled={loading}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 disabled:opacity-60"
          >
            {loading ? "Saving..." : "Save Application"}
          </button>
        </div>
      </div>
    </div>
  );
}


/* ================= PAYMENTS ================= */

function PaymentsSection({ payments, paidTotal, dueTotal, onAdd }) {
  async function handleDownloadReceipt(paymentId) {
  const url = `http://localhost:5000/api/payments/${paymentId}/receipt`;

  const link = document.createElement("a");
  link.href = url;
  link.download = `receipt-${paymentId}.pdf`;

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  }


  const pendingTotal = useMemo(() => {
    return (payments || [])
      .filter((p) => (p.status || "").toLowerCase() === "pending" || (p.status || "").toLowerCase() === "partial")
      .reduce((sum, p) => sum + (Number(p.amount) || 0), 0);
  }, [payments]);

  const overdueTotal = useMemo(() => {
    return (payments || [])
      .filter((p) => (p.status || "").toLowerCase() === "overdue")
      .reduce((sum, p) => sum + (Number(p.amount) || 0), 0);
  }, [payments]);

  return (
    <div className="space-y-6 mt-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Payment History</h2>

        <button
          onClick={onAdd}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700"
        >
          + Add Payment
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <PaymentSummary title="Total Paid" value={`BDT ${paidTotal}`} color="text-green-600" border="border-green-200" />
        <PaymentSummary title="Pending" value={`BDT ${pendingTotal}`} color="text-orange-500" border="border-orange-200" />
        <PaymentSummary title="Overdue" value={`BDT ${overdueTotal}`} color="text-red-600" border="border-red-200" />
      </div>

      <div className="bg-white border border-gray-300 rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-500">
            <tr>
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
            {payments.length === 0 ? (
              <tr>
                <td className="px-4 py-5 text-gray-400" colSpan={6}>
                  No payments yet
                </td>
              </tr>
            ) : (
              payments.map((p) => (
                <tr key={p._id}>
                  <td className="px-4 py-3 text-gray-900">{p.type || "—"}</td>
                  <td className="px-4 py-3 font-medium text-gray-900">BDT {Number(p.amount || 0)}</td>
                  <td className="px-4 py-3 text-gray-900">{p.method || "—"}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusPill(p.status)}`}>
                      {p.status || "—"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-500">{p.dueDate || "—"}</td>
                  <td className="px-4 py-3 text-gray-900">{p.paidDate || "—"}</td>
                  <td className="px-4 py-3">
                    {/* <button className="text-gray-500 hover:text-blue-600" title="Download receipt (later)" onClick={()=> alert("Recipt download")}>
                      <Download size={18} />
                    </button> */}
                    {/* <button
                      className="text-gray-500 hover:text-blue-600"
                      title="Download Receipt"
                      onClick={() => handleDownloadReceipt(p._id)}
                    >
                      <Download size={18} />
                    </button> */}

                    {p.status === "paid" && (
                      <button
                        onClick={() => handleDownloadReceipt(p._id)}
                        className="text-gray-500 hover:text-blue-600"
                      >
                        <Download size={18} />
                      </button>
                    )}
                    
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        <div className="px-4 py-3 text-sm text-gray-500">
          Due Total: <span className="font-medium text-gray-900">BDT {dueTotal}</span>
        </div>
      </div>
    </div>
  );
}

function statusPill(status) {
  const s = (status || "").toLowerCase();
  if (s === "paid") return "bg-green-100 text-green-700";
  if (s === "overdue") return "bg-red-100 text-red-700";
  if (s === "partial") return "bg-yellow-100 text-yellow-700";
  if (s === "pending") return "bg-gray-100 text-gray-700";
  return "bg-gray-100 text-gray-700";
}

function PaymentSummary({ title, value, color, border }) {
  return (
    <div className={`bg-white border ${border} rounded-xl p-4`}>
      <p className="text-sm text-gray-500">{title}</p>
      <p className={`text-xl font-semibold mt-1 ${color}`}>{value}</p>
    </div>
  );
}


function AddPaymentModal({ studentId, onClose, onSaved }) {
  const [payment, setPayment] = useState({
    type: "Service Fee",
    amount: "",
    method: "cash",     
    status: "pending",
    dueDate: "",
    paidDate: "",
  });

  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  async function savePayment() {
    setErr("");
    if (!payment.amount) return setErr("Amount required");

    setLoading(true);
    try {
      await apiFetch(`/api/students/${studentId}/payments`, {
        method: "POST",
        body: JSON.stringify({
          type: payment.type || "Service Fee",
          amount: Number(payment.amount),
          method: payment.method,
          status: payment.status || "pending",
          dueDate: payment.dueDate || null,
          paidDate: payment.paidDate || null,
        }),
      });

      await onSaved?.();
    } catch (e) {
      setErr(e.message || "Failed to add payment");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="bg-white rounded-xl w-full max-w-md shadow-lg p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Add Payment</h2>

        {err && (
          <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2 mb-3">
            {err}
          </div>
        )}

        {/* Amount */}
        <div className="mb-4">
          <label className="text-sm text-gray-500">Amount</label>
          <input
            type="number"
            placeholder="0.00"
            className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg text-sm text-black"
            value={payment.amount}
            onChange={(e) => setPayment({ ...payment, amount: e.target.value })}
          />
        </div>

        {/* Payment Type */}
        <div className="mb-4">
          <label className="text-sm text-gray-500">Payment Type</label>
          <input
            placeholder="Service Fee"
            className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg text-sm text-black"
            value={payment.type}
            onChange={(e) => setPayment({ ...payment, type: e.target.value })}
          />
        </div>

        {/* Payment Method */}
        <div className="mb-4">
          <label className="text-sm text-gray-500">Payment Method</label>
          <select
            className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg text-sm text-black"
            value={payment.method}
            onChange={(e) => setPayment({ ...payment, method: e.target.value })}
          >
            <option value="cash">Cash</option>
            <option value="bkash">bKash</option>
            <option value="nagad">Nagad</option>
            <option value="bank">Bank Transfer</option>
            <option value="card">Card</option>
          </select>
        </div>

        {/* Status */}
        <div className="mb-4">
          <label className="text-sm text-gray-500">Status</label>
          <select
            className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg text-sm text-black"
            value={payment.status}
            onChange={(e) => setPayment({ ...payment, status: e.target.value })}
          >
            <option value="pending">pending</option>
            <option value="partial">partial</option>
            <option value="overdue">overdue</option>
            <option value="paid">paid</option>
          </select>
        </div>

        {/* Dates */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div>
            <label className="text-sm text-gray-500">Due Date</label>
            <input
              type="date"
              className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg text-sm text-black"
              value={payment.dueDate}
              onChange={(e) => setPayment({ ...payment, dueDate: e.target.value })}
            />
          </div>

          <div>
            <label className="text-sm text-gray-500">Paid Date</label>
            <input
              type="date"
              className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg text-sm text-black"
              value={payment.paidDate}
              onChange={(e) => setPayment({ ...payment, paidDate: e.target.value })}
            />
          </div>
        </div>

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            disabled={loading}
            className="text-sm text-gray-600 border border-gray-300 px-4 py-2 rounded-lg"
          >
            Cancel
          </button>
          <button
            onClick={savePayment}
            disabled={loading}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 disabled:opacity-60"
          >
            {loading ? "Saving..." : "Save Payment"}
          </button>
        </div>
      </div>
    </div>
  );
}


/* ================= TASKS ================= */

function TasksNotesSection({ tasks, onAdd, studentId }) {  // Pass studentId as a prop
  const router = useRouter();

  return (
    <div className="bg-white border border-gray-300 rounded-2xl p-6 mt-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Tasks & Reminders</h2>

        <button
          onClick={onAdd}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700"
        >
          + Add Task
        </button>
      </div>

      {tasks.length === 0 ? (
        <div className="h-40 flex items-center justify-center text-sm text-gray-400">
          No tasks or reminders added yet
        </div>
      ) : (
        <div className="mt-4 space-y-3">
          {tasks.map((t) => (
            <div key={t._id} className="border border-gray-300 rounded-xl px-4 py-3 flex items-start justify-between">
              <div>
                <p className="font-semibold text-gray-900">{t.title || "—"}</p>
                <div className="text-xs text-gray-500 flex items-center gap-2 mt-1">
                  <span className={`px-2 py-0.5 rounded-full ${priorityPill(t.priority)}`}>
                    {t.priority || "—"}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar size={14} />
                    {t.dueDate || "—"}
                  </span>
                  {t.reminder ? <span className="text-green-600">Reminder</span> : null}
                </div>
              </div>

              {/* "View" Button to navigate to Task Details page with studentId and taskId */}
              <button
                className="text-blue-600 text-sm cursor-pointer"
                onClick={() => router.push(`/students/${studentId}/task/${t._id}`)}  // Navigate to task details page
              >
                View
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function priorityPill(priority) {
  const p = (priority || "").toLowerCase();
  if (p === "high") return "bg-red-100 text-red-700";
  if (p === "medium") return "bg-yellow-100 text-yellow-700";
  if (p === "low") return "bg-gray-100 text-gray-700";
  return "bg-gray-100 text-gray-700";
}

function AddTaskModal({ studentId, onClose, onSaved }) {
  const [task, setTask] = useState({
    title: "",
    dueDate: "",
    priority: "medium",
    reminder: false,
  });

  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  async function saveTask() {
    setErr("");
    if (!task.title) return setErr("Task title required");

    setLoading(true);
    try {
      await apiFetch(`/api/students/${studentId}/tasks`, {
        method: "POST",
        body: JSON.stringify({
          title: task.title,
          dueDate: task.dueDate || undefined,
          priority: task.priority || "medium",
          reminder: !!task.reminder,
        }),
      });

      await onSaved?.();
    } catch (e) {
      setErr(e.message || "Failed to add task");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="bg-white rounded-xl w-full max-w-md shadow-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-300">
          <h2 className="text-lg font-semibold text-gray-900">Add New Task</h2>
        </div>

        <div className="px-6 py-4 space-y-4">
          {err && (
            <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
              {err}
            </div>
          )}

          <div>
            <label className="text-sm text-gray-500">Task Title</label>
            <input
              placeholder="Enter task title"
              className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg text-sm text-black"
              value={task.title}
              onChange={(e) => setTask({ ...task, title: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-500">Due Date</label>
              <input
                type="date"
                className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg text-sm text-black"
                value={task.dueDate}
                onChange={(e) => setTask({ ...task, dueDate: e.target.value })}
              />
            </div>

            <div>
              <label className="text-sm text-gray-500">Priority</label>
              <select
                className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg text-sm text-black"
                value={task.priority}
                onChange={(e) => setTask({ ...task, priority: e.target.value })}
              >
                <option value="low">low</option>
                <option value="medium">medium</option>
                <option value="high">high</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between bg-gray-50 px-6 py-3">
          <label className="flex items-center gap-2 text-sm text-gray-600">
            <input
              type="checkbox"
              checked={task.reminder}
              onChange={(e) => setTask({ ...task, reminder: e.target.checked })}
            />
            Set reminder
          </label>

          <div className="flex gap-3">
            <button
              onClick={onClose}
              disabled={loading}
              className="text-sm text-gray-600 border border-gray-300 px-4 py-2 rounded-lg"
            >
              Cancel
            </button>
            <button
              onClick={saveTask}
              disabled={loading}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 disabled:opacity-60"
            >
              {loading ? "Saving..." : "Save Task"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function UpdateStageModal({ student, onClose, onUpdated }) {
  const [stage, setStage] = useState(student.stage || "counseling");
  const [visaStatus, setVisaStatus] = useState(student.visaStatus || "pending");

  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  async function submit() {
    setErr("");
    setLoading(true);
    try {
      await apiFetch(`/api/students/${student._id}`, {
        method: "PATCH",
        body: JSON.stringify({ stage, visaStatus }),
      });

      await onUpdated?.();
    } catch (e) {
      setErr(e.message || "Failed to update stage");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="bg-white rounded-2xl w-full max-w-md shadow-lg overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-300 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Update Stage</h2>
          <button
            onClick={onClose}
            className="text-sm px-3 py-1 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50"
            disabled={loading}
          >
            X
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-4 space-y-4">
          {err && (
            <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
              {err}
            </div>
          )}

          {/* Stage */}
          <div>
            <label className="text-sm text-gray-500">Stage</label>
            <select
              className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg text-sm text-black"
              value={stage}
              onChange={(e) => setStage(e.target.value)}
              disabled={loading}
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
          </div>

          {/* Visa Status */}
          <div>
            <label className="text-sm text-gray-500">Visa Status</label>
            <select
              className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg text-sm text-black"
              value={visaStatus}
              onChange={(e) => setVisaStatus(e.target.value)}
              disabled={loading}
            >
              <option value="pending">pending</option>
              <option value="interview">interview</option>
              <option value="approved">approved</option>
              <option value="rejected">rejected</option>
            </select>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 bg-gray-50 px-6 py-3">
          <button
            onClick={onClose}
            className="text-sm text-gray-600 border border-gray-300 px-4 py-2 rounded-lg"
            disabled={loading}
          >
            Cancel
          </button>
          <button
            onClick={submit}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 disabled:opacity-60"
            disabled={loading}
          >
            {loading ? "Updating..." : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
}

//* ================== Reminders ==================== */

function ReminderSection({ reminders }) {
  return (
    <div className="bg-white border border-gray-300 rounded-2xl p-6 mt-6">
      <h2 className="text-lg font-semibold text-black mb-4">
        Reminders
      </h2>

      {reminders.length === 0 ? (
        <p className="text-gray-400 text-sm">No reminders yet</p>
      ) : (
        <div className="space-y-3">
          {reminders.map((r) => (
            <div
              key={r._id}
              className="border border-gray-300 rounded-xl px-4 py-3"
            >
              <p className="font-semibold text-gray-900">
                {r.purpose}
              </p>

              <p className="text-sm text-gray-500">
                Date: {r.date} | Time: {r.timeSlot}
              </p>

              {r.notes && (
                <p className="text-sm text-gray-600 mt-1">
                  Notes: {r.notes}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}


/* ================= SMALL UI HELPERS ================= */

function Tab({ label, value, activeTab, setActiveTab }) {
  const isActive = activeTab === value;
  return (
    <button
      onClick={() => setActiveTab(value)}
      className={`text-sm transition ${
        isActive
          ? "text-blue-600 border-b-2 border-blue-600 font-medium"
          : "text-gray-500 hover:text-gray-700"
      }`}
    >
      {label}
    </button>
  );
}

function Badge({ children, color }) {
  return (
    <span className={`px-3 py-1 rounded-full text-xs font-medium ${color}`}>
      {children}
    </span>
  );
}

function ActionButton({ label, icon, onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-1 px-3 py-1 text-sm text-black rounded-xl bg-gray-300 hover:bg-gray-200"
    >
      {icon}
      {label}
    </button>
  );
}

function StatCard({ title, value, icon, success, danger }) {
  return (
    <div className="bg-white border border-gray-300 rounded-2xl p-4 flex items-center justify-between">
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <p
          className={`text-lg font-semibold ${
            success
              ? "text-green-600"
              : danger
              ? "text-red-600"
              : "text-gray-900"
          }`}
        >
          {value}
        </p>
      </div>

      <div
        className={`h-9 w-9 rounded-lg flex items-center justify-center ${
          success
            ? "bg-green-100 text-green-600"
            : danger
            ? "bg-red-100 text-red-600"
            : "bg-blue-100 text-blue-600"
        }`}
      >
        {icon}
      </div>
    </div>
  );
}

function InfoItem({ label, value }) {
  return (
    <div>
      <p className="text-gray-500">{label}</p>
      <p className="text-gray-900 font-medium mt-1">{value}</p>
    </div>
  );
}

function Input({ label, ...props }) {
  return (
    <div>
      <label className="text-sm text-gray-500">{label}</label>
      <input
        {...props}
        className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg text-sm text-black"
      />
    </div>
  );
}

function SectionTitle({ children }) {
  return <div className="text-sm font-semibold text-gray-900 pt-2">{children}</div>;
}
function Grid2({ children }) {
  return <div className="grid grid-cols-1 md:grid-cols-3 gap-4">{children}</div>;
}

const pipelineSteps = [
  "Lead Created",
  "Counseling Completed",
  "Eligibility Verified",
  "Application Submitted",
  "Offer Received",
  "Visa Applied",
  "Visa Approved",
  "Departed",
];
//--------------Academic modal drop down------------------------//
const DIPLOMA_TITLES = {
  "Engineering / Technical": [
    "Diploma in Engineering (Civil)",
    "Diploma in Engineering (Electrical)",
    "Diploma in Engineering (Mechanical)",
    "Diploma in Engineering (Computer)",
    "Diploma in Engineering (Electronics)",
    "Diploma in Engineering (Textile)",
    "Diploma in Engineering (Architecture)",
    "Diploma in Engineering (Marine)",
  ],
  "Medical / Health": [
    "Diploma in Nursing",
    "Diploma in Midwifery",
    "Diploma in Medical Technology (DMT)",
    "PHN (Public Health Nursing)",
    "Diploma in Health Technology",
  ],
  Agriculture: [
    "Diploma in Agriculture",
    "Diploma in Fisheries",
    "Diploma in Livestock",
  ],
  "Tourism & Hospitality": [
    "Diploma in Tourism & Hospitality",
  ],
  Other: [
    "Diploma (Other)",
  ],
};
const BD_BOARDS = [
  "Dhaka",
  "Chattogram",
  "Rajshahi",
  "Cumilla",
  "Jessore",
  "Barishal",
  "Sylhet",
  "Dinajpur",
  "Mymensingh",
  "Madrasah Board",
  "Technical Board",
  "Cambridge",
  "Edexcel",
  "Other",
];
