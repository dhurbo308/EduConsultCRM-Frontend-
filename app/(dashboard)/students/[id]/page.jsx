"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle,
  FileText,
  AlertCircle,
  Upload,
  Download
} from "lucide-react";

export default function StudentDetailsPage() {
  const [activeTab, setActiveTab] = useState("overview");
  const [openTaskModal, setOpenTaskModal] = useState(false);

  return (
    <div className="space-y-6">

      {/* ================= HEADER ================= */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <Link href="/students">
            <ArrowLeft className="text-gray-500 cursor-pointer" />
          </Link>

          <div className="h-10 w-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-semibold">
            N
          </div>

          <div>
            <h1 className="text-xl font-semibold text-gray-900">
              Student Name
            </h1>
            <div className="flex gap-2 mt-1">
              <Badge color="bg-blue-100 text-blue-600">
                visa applied
              </Badge>
              <Badge color="bg-yellow-100 text-yellow-700">
                Visa: interview
              </Badge>
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          <ActionButton label="Update Stage" />
          <ActionButton
          label="+ Add Task"
          onClick={() => setOpenTaskModal(true)}
          />

          <ActionButton label="Upload Document" icon={<Upload size={16} />} />
        </div>
      </div>

      {/* ================= TABS ================= */}
      <div className="border-b">
        <div className="flex justify-between gap-6 text-sm px-10 bg-white py-2 rounded-lg">
          <Tab label="Overview" value="overview" activeTab={activeTab} setActiveTab={setActiveTab} />
          <Tab label="Personal Info" value="personal" activeTab={activeTab} setActiveTab={setActiveTab} />
          <Tab label="Academic Background" value="academic" activeTab={activeTab} setActiveTab={setActiveTab} />
          <Tab label="Documents" value="documents" activeTab={activeTab} setActiveTab={setActiveTab} />
          <Tab label="Applications" value="applications" activeTab={activeTab} setActiveTab={setActiveTab} />
          <Tab label="Payments" value="payments" activeTab={activeTab} setActiveTab={setActiveTab} />
          <Tab label="Tasks & Notes" value="tasks" activeTab={activeTab} setActiveTab={setActiveTab} />
        </div>
      </div>

      {/* ================= TAB CONTENT ================= */}
      {activeTab === "overview" && <OverviewSection />}
      {activeTab === "personal" && <PersonalInfoSection />}
      {activeTab === "academic" && <AcademicBackgroundSection />}
      {activeTab === "documents" && <DocumentsSection />}
      {activeTab === "applications" && <ApplicationsSection />}
      {activeTab === "payments" && <PaymentsSection />}
      {activeTab === "tasks" && <TasksNotesSection />}

      {openTaskModal && (
      <AddTaskModal onClose={() => setOpenTaskModal(false)} />
      )}

    </div>
  );
}

/* ================= OVERVIEW ================= */

function OverviewSection() {
  return (
    <>
      {/* ================= STATS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard title="Current Stage" value="Visa Applied" icon={<FileText />} />
        <StatCard title="Visa Chance" value="85%" icon={<CheckCircle />} success />
        <StatCard title="Applications" value="2" icon={<FileText />} />
        <StatCard title="Payment Due" value="$0" icon={<AlertCircle />} danger />
      </div>

      {/* ================= PIPELINE PROGRESS ================= */}
      <div className="bg-white border rounded-2xl p-6">
        <h2 className="font-semibold mb-4 text-black">
          Pipeline Progress
        </h2>

        <div className="relative pl-6 space-y-6">
          {pipelineSteps.map((step, i) => (
            <div key={step} className="flex items-center gap-3">
              <div
                className={`h-5 w-5 rounded-full flex items-center justify-center
                ${i < 6 ? "bg-green-100 text-green-600" : "bg-gray-200 text-gray-400"}
              `}
              >
                ✓
              </div>
              <span className="text-sm text-gray-700">
                {step}
              </span>
            </div>
          ))}

          <div className="absolute left-2 top-2 bottom-2 w-px bg-gray-200" />
        </div>
      </div>

      {/* ================= RECENT ACTIVITY ================= */}
      <div className="bg-white border rounded-2xl p-6">
        <h2 className="font-semibold text-black mb-4">
          Recent Activity
        </h2>

        <div className="relative pl-6 space-y-6">
          {recentActivities.map((activity, index) => (
            <div key={index} className="flex gap-3 items-start">
              <div className="h-6 w-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0">
                ✓
              </div>

              <div>
                <p className="text-sm font-medium text-gray-900">
                  {activity.title}
                </p>
                <p className="text-xs text-gray-500">
                  By {activity.by}
                </p>
                <p className="text-xs text-gray-400 mt-0.5">
                  {activity.time}
                </p>
              </div>
            </div>
          ))}

          <div className="absolute left-[11px] top-2 bottom-2 w-px bg-gray-200" />
        </div>
      </div>
    </>
  );
}

/* ================= PERSONAL INFO ================= */

function PersonalInfoSection() {
  return (
    <div className="bg-white border rounded-2xl p-6 mt-6 relative">

      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-black">
          Personal Information
        </h2>

        <button className="flex items-center gap-1 text-sm text-black bg-blue-100 px-3 py-1 rounded-lg ">
          ✎ Edit
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 text-sm">
        <InfoItem label="Full Name" value="Rahul Patel" />
        <InfoItem label="Email" value="rahul.p@email.com" />

        <InfoItem label="Phone" value="+91-98765-43211" />
        <InfoItem label="Country Preference" value="Canada" />

        <InfoItem label="Address" value="Delhi, India" />
        <InfoItem label="Lead Source" value="Website" />

        <InfoItem label="Assigned Counselor" value="David Wilson" />
        <InfoItem label="Registration Date" value="3/15/2024" />
      </div>
    </div>
  );
}
/* ================= ACADEMIC BACKGROUND ================= */
function AcademicBackgroundSection() {
  return (
    <div className="space-y-6 mt-6">

      {/* ================= SSC ================= */}
      <AcademicCard title="Secondary School Certificate (SSC)">
        <AcademicItem label="Board" value="CBSE" />
        <AcademicItem label="Year" value="2016" />
        <AcademicItem label="Percentage" value="85%" />
      </AcademicCard>

      {/* ================= HSC ================= */}
      <AcademicCard title="Higher Secondary Certificate (HSC)">
        <AcademicItem label="Board" value="CBSE" />
        <AcademicItem label="Year" value="2018" />
        <AcademicItem label="Percentage" value="88%" />
      </AcademicCard>

      {/* ================= BACHELOR ================= */}
      <AcademicCard title="Bachelor's Degree">
        <AcademicItem label="University" value="University of Mumbai" />
        <AcademicItem label="Degree" value="B.Tech Computer Science" />
        <AcademicItem label="Year" value="2022" />
        <AcademicItem label="CGPA" value="8.5 / 10" />
      </AcademicCard>

      {/* ================= ENGLISH TEST ================= */}
      <AcademicCard title="English Language Test">
        <AcademicItem label="Test Type" value="IELTS" />
        <AcademicItem label="Overall Score" value="7.5" />
        <AcademicItem label="Test Date" value="Oct 2024" />
      </AcademicCard>

    </div>
  );
}
function AcademicCard({ title, children }) {
  return (
    <div className="bg-white border rounded-2xl p-6">
      <h3 className="text-base font-semibold text-gray-900 mb-4">
        {title}
      </h3>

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
/* ================= DOCUMENT ================= */
function DocumentsSection() {
  return (
    <div className="bg-white border rounded-2xl p-6 mt-6 space-y-4">

      {/* ================= HEADER ================= */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">
          Document Management
        </h2>

        <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700">
          <Upload size={18}/> Upload Document
        </button>
      </div>

      {/* ================= LIST ================= */}
      <DocumentRow title="Verified Documents" count={0} />
      <DocumentRow title="Received Documents" count={0} />
      <DocumentRow title="Pending Documents" count={0} />

    </div>
  );
}
function DocumentRow({ title, count }) {
  return (
    <div className="border rounded-xl px-4 py-3 flex items-center justify-between">
      <p className=" font-semibold text-gray-900">
        {title} ({count})
      </p>
    </div>
  );
}
{/* ================= APPLICATION ================= */}
function ApplicationsSection() {
  return (
    <div className="bg-white border rounded-2xl p-6 mt-6 space-y-4">

      {/* ================= HEADER ================= */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">
          Applications (1)
        </h2>

        <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700">
          + Add Application
        </button>
      </div>

      {/* ================= APPLICATION CARD ================= */}
      <ApplicationCard
        university="McGill University"
        status="offer accepted"
        course="MEng Software Engineering"
        country="Canada"
        intake="Fall 2025"
        submitted="8/20/2024"
      />

    </div>
  );
}

function ApplicationCard({
  university,
  status,
  course,
  country,
  intake,
  submitted,
}) {
  return (
    <div className="border rounded-xl p-4 flex flex-col gap-3">

      {/* Top row */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h3 className="font-semibold text-gray-900">
            {university}
          </h3>

          <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">
            {status}
          </span>
        </div>

        <button className="text-sm text-blue-600 hover:underline">
          View Details
        </button>
      </div>

      {/* Course */}
      <p className="text-sm text-gray-600">
        Course: {course}
      </p>

      {/* Info row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-y-2 text-sm text-gray-600">
        <p>
          <span className="text-gray-500">Country:</span>{" "}
          {country}
        </p>
        <p>
          <span className="text-gray-500">Intake:</span>{" "}
          {intake}
        </p>
        <p>
          <span className="text-gray-500">Submitted:</span>{" "}
          {submitted}
        </p>
      </div>

    </div>
  );
}
{/* ================= PAYMENT SECTION ================= */}
function PaymentsSection() {
    const [openPaymentModal, setOpenPaymentModal] = useState(false);

  return (
    <div className="space-y-6 mt-6">

      {/* ================= HEADER ================= */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">
          Payment History
        </h2>

        <button
        onClick={() => setOpenPaymentModal(true)} 
        className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700">
          + Add Payment
        </button>
      </div>

      {/* ================= SUMMARY CARDS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <PaymentSummary
          title="Total Paid"
          value="$2500"
          color="text-green-600"
          border="border-green-200"
        />
        <PaymentSummary
          title="Pending"
          value="$0"
          color="text-orange-500"
          border="border-orange-200"
        />
        <PaymentSummary
          title="Overdue"
          value="$0"
          color="text-red-600"
          border="border-red-200"
        />
      </div>

      {/* ================= TABLE ================= */}
      <div className="bg-white border rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-500">
            <tr>
              <th className="text-left px-4 py-3">Type</th>
              <th className="text-left px-4 py-3">Amount</th>
              <th className="text-left px-4 py-3">Status</th>
              <th className="text-left px-4 py-3">Due Date</th>
              <th className="text-left px-4 py-3">Paid Date</th>
              <th className="text-left px-4 py-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-t">
              <td className="px-4 py-3 text-gray-900">
                Service Fee
              </td>
              <td className="px-4 py-3 font-medium text-gray-900">
                $2500
              </td>
              <td className="px-4 py-3">
                <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">
                  paid
                </span>
              </td>
              <td className="px-4 py-3 text-gray-500">
                –
              </td>
              <td className="px-4 py-3 text-gray-900">
                10/15/2024
              </td>
              <td className="px-4 py-3">
                <button className="text-gray-500 hover:text-blue-600">
                  <Download size={18}/>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      {openPaymentModal && (
      <AddPaymentModal onClose={() => setOpenPaymentModal(false)} />
      )}


    </div>
  );
}

function PaymentSummary({ title, value, color, border }) {
  return (
    <div
      className={`bg-white border ${border} rounded-xl p-4`}
    >
      <p className="text-sm text-gray-500">
        {title}
      </p>
      <p className={`text-xl font-semibold mt-1 ${color}`}>
        {value}
      </p>
    </div>
  );
}
{/* ================= PAYMENT MODAL ================= */}
function AddPaymentModal({ onClose }) {
  const [payment, setPayment] = useState({
    amount: "",
    type: "",
    date: "",
  });

  function savePayment() {
    console.log("Payment saved:", payment);
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">

      <div className="bg-white rounded-xl w-full max-w-md shadow-lg p-6">

        {/* Title */}
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Add Payment
        </h2>

        {/* Amount */}
        <div className="mb-4">
          <label className="text-sm text-gray-500">Amount</label>
          <input
            type="number"
            placeholder="0.00"
            className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg text-sm text-black"
            value={payment.amount}
            onChange={(e) =>
              setPayment({ ...payment, amount: e.target.value })
            }
          />
        </div>

        {/* Payment Type */}
        <div className="mb-4">
          <label className="text-sm text-gray-500">
            Payment Type
          </label>
          <input
            placeholder="Service Fee"
            className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg text-sm text-black"
            value={payment.type}
            onChange={(e) =>
              setPayment({ ...payment, type: e.target.value })
            }
          />
        </div>

        {/* Payment Date */}
        <div className="mb-6">
          <label className="text-sm text-gray-500">
            Payment Date
          </label>
          <input
            type="date"
            className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg text-sm text-black"
            value={payment.date}
            onChange={(e) =>
              setPayment({ ...payment, date: e.target.value })
            }
          />
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="text-sm text-gray-600 broder-gray-300 border px-4 py-2 rounded-lg"
          >
            Cancel
          </button>
          <button
            onClick={savePayment}
            className="bg-blue-600 text-white px-4 py-1.5 rounded-lg text-sm hover:bg-blue-700"
          >
            Save Payment
          </button>
        </div>

      </div>
    </div>
  );
}

{/* ================= TASK NOTE SECTION ================= */}
function TasksNotesSection() {
    const [openTaskModal, setOpenTaskModal] = useState(false);
  return (
    <div className="bg-white border rounded-2xl p-6 mt-6">

      {/* ================= HEADER ================= */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">
          Tasks & Reminders
        </h2>

        <button
        onClick={() => setOpenTaskModal(true)} 
        className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700">
          + Add Task
        </button>
      </div>

      {/* ================= EMPTY STATE ================= */}
      <div className="h-40 flex items-center justify-center text-sm text-gray-400">
        No tasks or reminders added yet
      </div>
      {openTaskModal && (
      <AddTaskModal onClose={() => setOpenTaskModal(false)} />
      )}

    </div>
  );
}


/* ================= SMALL COMPONENTS ================= */

function Tab({ label, value, activeTab, setActiveTab }) {
  const isActive = activeTab === value;

  return (
    <button
      onClick={() => setActiveTab(value)}
      className={` text-sm transition ${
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
    <div className="bg-white border rounded-2xl p-4 flex items-center justify-between">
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
        className={`h-9 w-9 rounded-lg flex items-center justify-center
        ${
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




/* ================= DATA ================= */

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

const recentActivities = [
  {
    title: "Stage updated to Visa Applied",
    by: "Emily Chen",
    time: "2 days ago",
  },
  {
    title: "Document uploaded: Bank Statement",
    by: "Sarah Johnson",
    time: "5 days ago",
  },
  {
    title: "Application submitted to University of Toronto",
    by: "Emily Chen",
    time: "1 week ago",
  },
];
/* ================= MODAL ================= */
function AddTaskModal({ onClose }) {
  const [task, setTask] = useState({
    title: "",
    dueDate: "",
    priority: "",
    reminder: false,
  });

  function saveTask() {
    // later you can send this to API
    console.log("Task saved:", task);
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">

      <div className="bg-white rounded-xl w-full max-w-md shadow-lg overflow-hidden">

        {/* Header */}
        <div className="px-6 py-4 border-b">
          <h2 className="text-lg font-semibold text-gray-900">
            Add New Task
          </h2>
        </div>

        {/* Body */}
        <div className="px-6 py-4 space-y-4">

          {/* Task Title */}
          <div>
            <label className="text-sm text-gray-500">
              Task Title
            </label>
            <input
              placeholder="Enter task title"
              className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg text-sm text-black"
              value={task.title}
              onChange={(e) =>
                setTask({ ...task, title: e.target.value })
              }
            />
          </div>

          {/* Due Date + Priority */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-500">
                Due Date
              </label>
              <input
                type="date"
                className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg text-sm text-black"
                value={task.dueDate}
                onChange={(e) =>
                  setTask({ ...task, dueDate: e.target.value })
                }
              />
            </div>

            <div>
              <label className="text-sm text-gray-500">
                Priority
              </label>
              <select
                className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg text-sm text-black"
                value={task.priority}
                onChange={(e) =>
                  setTask({ ...task, priority: e.target.value })
                }
              >
                <option value="">Select</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="flex items-center justify-between bg-gray-50 px-6 py-3">

          <label className="flex items-center gap-2 text-sm text-gray-600">
            <input
              type="checkbox"
              checked={task.reminder}
              onChange={(e) =>
                setTask({ ...task, reminder: e.target.checked })
              }
            />
            Set reminder
          </label>

          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="text-sm text-gray-600 border border-gray-300 px-4 py-2 rounded-lg"
            >
              Cancel
            </button>
            <button
              onClick={saveTask}
              className="bg-blue-600 text-white px-4 py-1.5 rounded-lg text-sm hover:bg-blue-700"
            >
              Save Task
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
