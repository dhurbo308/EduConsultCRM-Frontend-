// "use client";

// import {
//   Users,
//   UserCheck,
//   FileText,
//   CheckCircle,
//   DollarSign,
//   AlertCircle,
//   Check,
//   Calendar,
//   Funnel
// } from "lucide-react";

// import StatCard from "@/app/components/dashboard/StatCard";
// import { Card, CardContent } from "@/app/components/ui/Card";

// export default function DashboardPage() {
//   return (
//     <div className=" space-y-8">

//       {/* ================= HEADER ================= */}
//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//         <div>
//           <h1 className="text-3xl font-semibold text-gray-900">
//             Dashboard
//           </h1>
//           <p className="text-sm text-gray-500 mt-1">
//             Welcome back! Here's what's happening today.
//           </p>
//         </div>

//         <div className="flex items-center gap-3">
//           <button className="flex items-center gap-2 px-3 py-1 rounded-lg border border-gray-200 text-sm text-black bg-gray-200">
//             <Funnel size={16} />
//             Filters
//           </button>

//           <button className=" items-center gap-2 px-3 py-1 rounded-lg border border-gray-200 text-sm text-black/70 bg-white">
//             This month
            
//           </button>
//         </div>
//       </div>

//       {/* ================= STAT CARDS ================= */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
//         <StatCard title="Total Leads" value="156" change="+12.5%" icon={<Users size={18} />} iconBg="bg-blue-50" iconColor="text-blue-600" />
//         <StatCard title="Active Students" value="89" change="+8.2%" icon={<UserCheck size={18} />} iconBg="bg-green-50" iconColor="text-green-600" />
//         <StatCard title="Applied" value="34" change="+15.3%" icon={<FileText size={18} />} iconBg="bg-purple-50" iconColor="text-purple-600" />
//         <StatCard title="Visa Approved" value="28" change="+5.1%" icon={<CheckCircle size={18} />} iconBg="bg-emerald-50" iconColor="text-emerald-600" />
//         <StatCard title="Revenue This Month" value="$45.0k" change="+18.7%" icon={<DollarSign size={18} />} iconBg="bg-yellow-50" iconColor="text-yellow-600" />
//         <StatCard title="Pending Dues" value="$12.8k" icon={<AlertCircle size={18} />} iconBg="bg-red-50" iconColor="text-red-600" />
//       </div>

//       {/* ================= STUDENT PIPELINE ================= */}
//      <Card>
//       <CardContent>
//         <h2 className="text-lg font-semibold text-gray-900 mb-6">
//           Student Pipeline Funnel
//         </h2>

//         <div className="space-y-4">
//           {pipeline.map((item) => (
//             <div key={item.label} className="grid grid-cols-[120px_1fr] gap-4 items-center">
              
//               {/* Left label */}
//               <span className="text-sm text-gray-600 font-medium">
//                 {item.label}
//               </span>

//               {/* Progress track */}
//               <div className="relative w-full h-9 bg-gray-100 rounded-lg overflow-hidden">
                
//                 {/* Filled bar */}
//                 <div
//                   className={`h-full ${item.color} rounded-lg flex items-center justify-between px-3 text-white text-sm font-medium`}
//                   style={{ width: item.width }}
//                 >
//                   {/* Value (left) */}
//                   <span>{item.value}</span>

//                   {/* Percentage (right) */}
//                   {item.percent && <span>{item.percent}</span>}
//                 </div>

//               </div>
//             </div>
//           ))}
//         </div>
//       </CardContent>
//     </Card>

//       {/* ================= ACTIVITY + TASKS ================= */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

//         {/* Recent Activity */}
//         <Card>
//           <CardContent>
//             <h2 className="text-lg font-semibold mb-4 text-black">
//               Recent Activity
//             </h2>

//             <div className="space-y-4">
//               {activities.map((item) => (
//                 <div key={item.title} className="flex gap-3">
//                   <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center text-green-600">
//                     <Check size={16} />
//                   </div>
//                   <div>
//                     <p className="font-semibold text-sm text-black ">{item.title}</p>
//                     <p className="text-sm text-gray-500 ">{item.desc}</p>
//                     <p className="text-xs text-gray-400">{item.time}</p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </CardContent>
//         </Card>

//         {/* Upcoming Tasks */}
//         <Card>
//           <CardContent>
//             <h2 className="text-lg font-semibold mb-2 text-black">
//               Upcoming Tasks
//             </h2>
//             <div className="border-1 border-black "></div>

//             <table className="w-full text-sm">
//               <thead>
//                 <tr className="text-left text-gray-500 border-b">
//                   <th className="pb-2">Task</th>
//                   <th className="pb-2">Due Date</th>
//                   <th className="pb-2">Priority</th>
//                   <th className="pb-2">Action</th>
//                 </tr>
//               </thead>

//               <tbody className="divide-y">
//                 {tasks.map((task) => (
//                   <tr key={task.title}>
//                     <td className="py-3">
//                       <p className="font-medium text-black">{task.title}</p>
//                       <p className="text-gray-500 text-xs">{task.user}</p>
//                     </td>
//                     <td className="py-3 flex items-center gap-1 text-gray-500">
//                       <Calendar size={14} />
//                       {task.date}
//                     </td>
//                     <td className="py-3">
//                       <span className={`px-2 py-1 rounded-full text-xs ${task.badge}`}>
//                         {task.priority}
//                       </span>
//                     </td>
//                     <td className="py-3 text-blue-600 cursor-pointer">
//                       View
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </CardContent>
//         </Card>

//       </div>
//     </div>
//   );
// }

// /* ================= DATA ================= */

// const pipeline = [
//   { label: "Lead", value: "156", width: "10%", color: "bg-blue-500" },
//   { label: "Counseling", value: "156", width: "76.9%", percent: "76.9%", color: "bg-indigo-500" },
//   { label: "Eligible", value: "95", width: "79.2%", percent: "79.2%", color: "bg-purple-500" },
//   { label: "Applied", value: "72", width: "70.8%", percent: "75.8%", color: "bg-pink-500" },
//   { label: "Offer", value: "58", width: "60.6%", percent: "80.6%", color: "bg-rose-500" },
//   { label: "Visa Applied", value: "45", width: "45.6%", percent: "77.6%", color: "bg-orange-500" },
//   { label: "Visa Approved", value: "38", width: "35.4%", percent: "84.4%", color: "bg-green-500" },
//   { label: "Departed", value: "28", width: "20.7%", percent: "73.7%", color: "bg-emerald-500" },
// ];

// const activities = [
//   { title: "status update", desc: "Updated visa status to Interview Scheduled", time: "12/18/2024, 4:30 PM" },
//   { title: "document upload", desc: "Uploaded offer letter from Imperial College", time: "12/17/2024, 8:20 PM" },
//   { title: "task created", desc: "Complete IELTS score verification", time: "12/15/2024, 3:15 PM" },
//   { title: "application submitted", desc: "Submitted application to MIT", time: "12/14/2024, 10:45 PM" },
//   { title: "payment received", desc: "Payment received from Sarah Johnson - $2000", time: "12/13/2024, 5:00 PM" },
// ];

// const tasks = [
//   { title: "Interview preparation session", user: "Emily Chen", date: "12/25/2024", priority: "high", badge: "bg-red-100 text-red-600" },
//   { title: "Follow up on offer letter acceptance", user: "David Wilson", date: "12/22/2024", priority: "high", badge: "bg-red-100 text-red-600" },
//   { title: "Complete IELTS score verification", user: "Emily Chen", date: "12/28/2024", priority: "medium", badge: "bg-yellow-100 text-yellow-600" },
//   { title: "Check application status with university", user: "David Wilson", date: "12/24/2024", priority: "medium", badge: "bg-yellow-100 text-yellow-600" },
// ];

"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Users,
  UserCheck,
  FileText,
  CheckCircle,
  DollarSign,
  AlertCircle,
  Check,
  Calendar,
  Funnel,
} from "lucide-react";

import StatCard from "@/app/components/dashboard/StatCard";
import { Card, CardContent } from "@/app/components/ui/Card";
import { apiFetch } from "@/app/lib/api";

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);

  const [cards, setCards] = useState({
    totalLeads: 0,
    activeStudents: 0,
    applied: 0,
    visaApproved: 0,
    revenueThisMonth: 0,
    pendingDues: 0,
  });

  const [pipeline, setPipeline] = useState([]); // from backend
  const [activities, setActivities] = useState([]); // from backend
  const [tasks, setTasks] = useState([]); // from backend

  async function loadDashboard() {
    setLoading(true);
    try {
      const [s, p, a, t] = await Promise.all([
        apiFetch("/api/dashboard/summary"),
        apiFetch("/api/dashboard/pipeline"),
        apiFetch("/api/dashboard/activity"),
        apiFetch("/api/dashboard/tasks"),
      ]);

      setCards(s.cards || s?.cards || s?.cards?.cards || s?.cards); // safe fallback
      // your controller returns { cards: {...} }
      setCards(s.cards || {});

      // your controller returns { pipeline: [...] }
      setPipeline(p.pipeline || []);

      // your controller returns { activities: [...] }
      setActivities(a.activities || []);

      // your controller returns { tasks: [...] }
      setTasks(t.tasks || []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDashboard().catch(console.error);
  }, []);

  // Convert backend pipeline -> your UI format
  const pipelineUi = useMemo(() => {
    if (!pipeline?.length) return [];

    // base is lead count
    const lead = pipeline.find((x) => x.stage === "lead")?.value || 0;

    // colors from your old UI
    const colorMap = {
      lead: "bg-blue-500",
      counseling: "bg-indigo-500",
      eligible: "bg-purple-500",
      applied: "bg-pink-500",
      offer: "bg-rose-500",
      "visa applied": "bg-orange-500",
      "visa approved": "bg-green-500",
      departed: "bg-emerald-500",
    };

    // label casing like your UI
    const labelMap = {
      lead: "Lead",
      counseling: "Counseling",
      eligible: "Eligible",
      applied: "Applied",
      offer: "Offer",
      "visa applied": "Visa Applied",
      "visa approved": "Visa Approved",
      departed: "Departed",
    };

    return pipeline.map((x) => {
      const pct = lead ? Math.round((x.value / lead) * 1000) / 10 : 0;
      return {
        label: labelMap[x.stage] || x.stage,
        value: String(x.value || 0),
        percent: x.stage === "lead" ? undefined : `${pct}%`,
        width: `${Math.min(100, pct)}%`,
        color: colorMap[x.stage] || "bg-gray-500",
      };
    });
  }, [pipeline]);

  function formatMoney(n) {
    return Number(n || 0).toLocaleString();
  }

  function formatActivityTime(date) {
    const d = new Date(date);
    if (Number.isNaN(d.getTime())) return "";
    return d.toLocaleString();
  }

  return (
    <div className="space-y-8">
      {/* ================= HEADER ================= */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-gray-900">Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">
            Welcome back! Here's what's happening today.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-3 py-1 rounded-lg border border-gray-200 text-sm text-black bg-gray-200">
            <Funnel size={16} />
            Filters
          </button>

          <button className="items-center gap-2 px-3 py-1 rounded-lg border border-gray-200 text-sm text-black/70 bg-white">
            This month
          </button>
        </div>
      </div>

      {/* ================= STAT CARDS ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
        <StatCard
          title="Total Leads"
          value={loading ? "..." : String(cards.totalLeads ?? 0)}
          change=""
          icon={<Users size={18} />}
          iconBg="bg-blue-50"
          iconColor="text-blue-600"
        />
        <StatCard
          title="Active Students"
          value={loading ? "..." : String(cards.activeStudents ?? 0)}
          change=""
          icon={<UserCheck size={18} />}
          iconBg="bg-green-50"
          iconColor="text-green-600"
        />
        <StatCard
          title="Applied"
          value={loading ? "..." : String(cards.applied ?? 0)}
          change=""
          icon={<FileText size={18} />}
          iconBg="bg-purple-50"
          iconColor="text-purple-600"
        />
        <StatCard
          title="Visa Approved"
          value={loading ? "..." : String(cards.visaApproved ?? 0)}
          change=""
          icon={<CheckCircle size={18} />}
          iconBg="bg-emerald-50"
          iconColor="text-emerald-600"
        />
        <StatCard
          title="Revenue This Month"
          value={loading ? "..." : `৳${formatMoney(cards.revenueThisMonth)}`}
          change=""
          icon={<DollarSign size={18} />}
          iconBg="bg-yellow-50"
          iconColor="text-yellow-600"
        />
        <StatCard
          title="Pending Dues"
          value={loading ? "..." : `৳${formatMoney(cards.pendingDues)}`}
          change=""
          icon={<AlertCircle size={18} />}
          iconBg="bg-red-50"
          iconColor="text-red-600"
        />
      </div>

      {/* ================= STUDENT PIPELINE ================= */}
      <Card>
        <CardContent>
          <h2 className="text-lg font-semibold text-gray-900 mb-6">
            Student Pipeline Funnel
          </h2>

          {loading ? (
            <div className="text-sm text-gray-500 py-6">Loading pipeline...</div>
          ) : (
            <div className="space-y-4">
              {pipelineUi.map((item) => (
                <div
                  key={item.label}
                  className="grid grid-cols-[120px_1fr] gap-4 items-center"
                >
                  <span className="text-sm text-gray-600 font-medium">
                    {item.label}
                  </span>

                  <div className="relative w-full h-9 bg-gray-100 rounded-lg overflow-hidden">
                    <div
                      className={`h-full ${item.color} rounded-lg flex items-center justify-between px-3 text-white text-sm font-medium`}
                      style={{ width: item.width }}
                    >
                      <span>{item.value}</span>
                      {item.percent && <span>{item.percent}</span>}
                    </div>
                  </div>
                </div>
              ))}

              {pipelineUi.length === 0 && (
                <div className="text-sm text-gray-500 py-6">
                  No pipeline data found
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* ================= ACTIVITY + TASKS ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <Card>
          <CardContent>
            <h2 className="text-lg font-semibold mb-4 text-black">
              Recent Activity
            </h2>

            {loading ? (
              <div className="text-sm text-gray-500 py-6">Loading activity...</div>
            ) : (
              <div className="space-y-4">
                {/* {activities.map((item, idx) => (
                  <div key={item._id || idx} className="flex gap-3">
                    <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                      <Check size={16} />
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-black">
                        {item.title || "activity"}
                      </p>
                      <p className="text-sm text-gray-500">
                        {item.desc || item.description || "-"}
                      </p>
                      <p className="text-xs text-gray-400">
                        {formatActivityTime(item.at || item.createdAt || item.time)}
                      </p>
                    </div>
                  </div>
                ))} */}

                {activities.map((item) => (
                  <div key={item._id} className="flex gap-3">
                    <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                      <Check size={16} />
                    </div>

                    <div>
                      <p className="font-semibold text-sm text-black">
                        {item.title}
                        {item.student?.name ? (
                          <span className="font-normal text-gray-500"> • {item.student.name}</span>
                        ) : null}
                      </p>

                      <p className="text-sm text-gray-500">{item.description || "-"}</p>

                      <p className="text-xs text-gray-400">
                        {new Date(item.at).toLocaleString()}
                        {item.by?.name ? ` • by ${item.by.name}` : ""}
                      </p>
                    </div>
                  </div>
                ))}


                {activities.length === 0 && (
                  <div className="text-sm text-gray-500 py-6">
                    No recent activity found
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Upcoming Tasks */}
        <Card>
          <CardContent>
            <h2 className="text-lg font-semibold mb-2 text-black">
              Upcoming Tasks
            </h2>

            {loading ? (
              <div className="text-sm text-gray-500 py-6">Loading tasks...</div>
            ) : (
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-gray-500 border-b">
                    <th className="pb-2">Task</th>
                    <th className="pb-2">Due Date</th>
                    <th className="pb-2">Priority</th>
                    <th className="pb-2">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y">
                  {/* {tasks.map((task, idx) => (
                    <tr key={task._id || idx}>
                      <td className="py-3">
                        <p className="font-medium text-black">
                          {task.title || "-"}
                        </p>
                        <p className="text-gray-500 text-xs">
                          {task.userName || task.assignedToName || ""}
                        </p>
                      </td>

                      <td className="py-3 flex items-center gap-1 text-gray-500">
                        <Calendar size={14} />
                        {task.dueDate
                          ? new Date(task.dueDate).toLocaleDateString()
                          : "-"}
                      </td>

                      <td className="py-3">
                        <span
                          className={`px-2 py-1 rounded-full text-xs ${
                            task.priority === "high"
                              ? "bg-red-100 text-red-600"
                              : task.priority === "medium"
                              ? "bg-yellow-100 text-yellow-600"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {task.priority || "low"}
                        </span>
                      </td>

                      <td className="py-3 text-blue-600 cursor-pointer">
                        View
                      </td>
                    </tr>
                  ))} */}

                  {tasks.map((task) => (
                    <tr key={task._id}>
                      <td className="py-3">
                        <p className="font-medium text-black">{task.title}</p>
                        <p className="text-gray-500 text-xs">
                          {task.student?.name ? task.student.name : ""}
                          {task.student?.email ? ` • ${task.student.email}` : ""}
                        </p>
                      </td>

                      <td className="py-3 flex items-center gap-1 text-gray-500">
                        <Calendar size={14} />
                        {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "-"}
                      </td>

                      <td className="py-3">
                        <span
                          className={`px-2 py-1 rounded-full text-xs ${
                            task.priority === "high"
                              ? "bg-red-100 text-red-600"
                              : task.priority === "medium"
                              ? "bg-yellow-100 text-yellow-600"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {task.priority}
                        </span>
                      </td>

                      <td className="py-3 text-blue-600 cursor-pointer">View</td>
                    </tr>
                  ))}


                  {tasks.length === 0 && (
                    <tr>
                      <td colSpan={4} className="py-6 text-sm text-gray-500">
                        No upcoming tasks found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
