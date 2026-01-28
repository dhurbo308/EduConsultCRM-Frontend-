"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { apiFetch } from "@/app/lib/api";
import { ArrowLeft } from "lucide-react";

export default function ApplicationDetailsPage() {
  const { id } = useParams();

  const [appData, setAppData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  async function load() {
    setErr("");
    setLoading(true);
    try {
      const data = await apiFetch(`/api/applications/${id}`);
      setAppData(data.application);
    } catch (e) {
      setErr(e.message || "Failed to load application");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (id) load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (loading) {
    return <div className="text-gray-500">Loading...</div>;
  }

  if (err) {
    return (
      <div className="space-y-3">
        <p className="text-red-600">{err}</p>
        <Link href="/applications" className="text-blue-600 underline">
          Back to Applications
        </Link>
      </div>
    );
  }

  if (!appData) return null;

  const student = appData.studentId;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link href="/applications" className="text-gray-500 hover:text-gray-700">
          <ArrowLeft />
        </Link>

        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            Application Details
          </h1>
          <p className="text-sm text-gray-500">
            {student?.name || "Unknown Student"} • {student?.email || "-"}
          </p>
        </div>
      </div>

      {/* Card */}
      <div className="bg-white border border-gray-300 rounded-2xl p-6 space-y-4">
        <Row label="Student" value={student?.name || "-"} />
        <Row label="Email" value={student?.email || "-"} />
        <Row label="Country" value={appData.country || "-"} />
        <Row label="University" value={appData.university || "-"} />
        <Row label="Course" value={appData.course || "-"} />
        <Row label="Intake" value={appData.intake || "-"} />
        <Row label="Status" value={appData.status || "-"} />
        <Row
          label="Submitted"
          value={
            appData.submittedAt
              ? new Date(appData.submittedAt).toLocaleDateString()
              : appData.createdAt
              ? new Date(appData.createdAt).toLocaleDateString()
              : "-"
          }
        />
      </div>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex items-start justify-between gap-6 border-b border-gray-300 last:border-b-0 pb-3 last:pb-0">
      <p className="text-sm text-gray-500">{label}</p>
      <p className="text-sm font-medium text-gray-900 text-right">{value}</p>
    </div>
  );
}
