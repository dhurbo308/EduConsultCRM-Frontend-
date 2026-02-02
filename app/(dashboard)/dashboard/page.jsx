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
import { useRouter } from "next/navigation";
import socket from "@/app/lib/socket";
// import NotificationBell from "@/app/components/notifications/NotificationBell";

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1); 
  const router = useRouter();

  const [cards, setCards] = useState({
    totalLeads: 0,
    activeStudents: 0,
    applied: 0,
    visaApproved: 0,
    revenueThisMonth: 0,
    pendingDues: 0,
  });

  const [pipeline, setPipeline] = useState([]); 
  const [activities, setActivities] = useState([]); 
  const [tasks, setTasks] = useState([]); 

  async function loadDashboard() {
    setLoading(true);
    try {
      const [s, p, a, t] = await Promise.all([
        apiFetch("/api/dashboard/summary?month=${selectedMonth}"),
        apiFetch("/api/dashboard/pipeline?month=${selectedMonth}"),
        apiFetch("/api/dashboard/activity?month=${selectedMonth}"),
        apiFetch("/api/dashboard/tasks?month=${selectedMonth}"),
      ]);

      setCards(s.cards || s?.cards || s?.cards?.cards || s?.cards); 
      
      setCards(s.cards || {});

      
      setPipeline(p.pipeline || []);

      
      setActivities(a.activities || []);

      
      setTasks(t.tasks || []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
  socket.on("reminderAlert", (data) => {
    alert(data.message);
  });

  return () => socket.off("reminderAlert");
  }, []);

  useEffect(() => {
    loadDashboard().catch(console.error);
  }, [selectedMonth]);

  


    // Convert backend pipeline -> your UI format
  const pipelineUi = useMemo(() => {
    const lead = pipeline.find((x) => x.stage === "lead")?.value || 0;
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
      const pct = lead ? Math.round((x.value / lead) * 100) / 10 : 0;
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
          {/* <NotificationBell/> */}
        </div>

        <div className="flex items-center gap-3">
          {/* <button className="flex items-center gap-2 px-3 py-1 rounded-lg border border-gray-200 text-sm text-black bg-gray-200">
            <Funnel size={16} />
            Filters
          </button> */}
          <select
            className="px-3 py-1 rounded-lg border border-gray-200 text-sm text-black bg-gray-200"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
          >
            <option>Filter</option>
            {Array.from({ length: 12 }, (_, index) => {
              const month = index + 1;
              return (
                <option key={month} value={month}>
                  {new Date(0, month - 1).toLocaleString("default", { month: "long" })}
                </option>
              );
            })}
          </select>

          {/* <button className="items-center gap-2 px-3 py-1 rounded-lg border border-gray-200 text-sm text-black/70 bg-white">
            This month
          </button> */}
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
          value={loading ? "..." : `Tk ${formatMoney(cards.revenueThisMonth)}`}
          change=""
          icon={<DollarSign size={18} />}
          iconBg="bg-yellow-50"
          iconColor="text-yellow-600"
        />
        <StatCard
          title="Pending Dues"
          value={loading ? "..." : `Tk ${formatMoney(cards.pendingDues)}`}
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
                      className={`h-full ${item.color} rounded-lg flex items-center justify-between pr-10 px-2 lg:px-3 text-white text-sm font-medium`}
                      style={{ width: item.width }}
                    >
                      <span className="text-black pr-1 lg:pr-2">{item.value}</span>
                      {item.percent && <span className="text-white">{item.percent}</span>}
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
                  <tr className="text-left text-gray-500 border-b border-gray-300">
                    <th className="pb-2">Task</th>
                    <th className="pb-2">Due Date</th>
                    <th className="pb-2">Priority</th>
                    <th className="pb-2">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y">
                  
                  {tasks.map((task) => (
                    <tr key={task._id} className="border-b border-gray-300">
                      <td className="py-3">
                        <p className="font-medium text-black">{task.title}</p>
                        <p className="text-gray-500 text-xs">
                          {task.student?.name}
                          {task.student?.email ? ` • ${task.student.email}` : ""}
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
                          {task.priority}
                        </span>
                      </td>

                      <td>
                        <button
                          className="py-3 text-blue-600 cursor-pointer"
                          onClick={() =>
                            router.push(
                              `/students/${task.student?._id}/task/${task._id}`
                            )
                          }
                        >
                          View
                        </button>
                      </td>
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

