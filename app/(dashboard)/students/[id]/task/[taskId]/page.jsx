"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { apiFetch } from "@/app/lib/api";

export default function TaskDetailsPage() {
  const router = useRouter();
  const { id: studentId, taskId } = useParams();

  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    if (!studentId || !taskId) return;

    async function loadTask() {
      try {
        setLoading(true);
        const res = await apiFetch(
          `/api/students/${studentId}/tasks/${taskId}`
        );
        setTask(res.task);
      } catch (e) {
        setError(e.message || "Failed to load task");
      } finally {
        setLoading(false);
      }
    }

    loadTask();
  }, [studentId, taskId]);

  async function deleteTask() {
    if (!confirm("Are you sure you want to delete this task?")) return;

    try {
      setDeleting(true);
      await apiFetch(
        `/api/students/${studentId}/tasks/${taskId}`,
        { method: "DELETE" }
      );

      // Go back to student page → Tasks tab
      router.push(`/students/${studentId}?tab=tasks`);
    } catch (e) {
      alert("Failed to delete task");
    } finally {
      setDeleting(false);
    }
  }

  if (loading) {
    return <div className="p-6">Loading task…</div>;
  }

  if (error) {
    return <div className="p-6 text-red-600">{error}</div>;
  }

  if (!task) {
    return <div className="p-6">Task not found</div>;
  }

  return (
    <div className="p-6 space-y-4">
      <button
        onClick={() => router.back()}
        className="text-blue-600 text-sm"
      >
        ← Back
      </button>

      <h1 className="text-2xl font-semibold text-black">{task.title}</h1>

      <div className="bg-white border border-gray-300 rounded-xl p-4 space-y-2 text-black">
        <p><strong>Student:</strong> {task.studentId?.name || "—"}</p>
        <p><strong>Priority:</strong> {task.priority || "—"}</p>
        <p><strong>Status:</strong> {task.status || "—"}</p>
        <p><strong>Reminder:</strong> {task.reminder ? "Yes" : "No"}</p>
        <p><strong>Due Date:</strong> {task.dueDate || "—"}</p>
      </div>
      <button
          onClick={deleteTask}
          disabled={deleting}
          className="px-4 py-2 bg-red-600 rounded-lg text-white "
        >
          {deleting ? "Deleting..." : "Delete Task"}
      </button>
    </div>
  );
}

