"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { apiFetch } from "@/app/lib/api";

export default function VisaDetailsPage() {
  const { id } = useParams();
  const [visa, setVisa] = useState(null);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    try {
      const data = await apiFetch(`/api/visa/${id}`);
      setVisa(data.visa || null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (id) load().catch(console.error);
  }, [id]);

  if (loading) return <div className="p-6 text-gray-500">Loading visa...</div>;

  if (!visa) {
    return (
      <div className="p-6">
        <p className="text-red-600">Visa not found</p>
        <Link href="/visa" className="text-blue-600 underline">
          Back
        </Link>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-4">
      <Link href="/visa-processing" className="text-blue-600">
        ← Back
      </Link>

      <h1 className="text-2xl font-semibold text-gray-900">Visa Details</h1>

      <div className="bg-white border border-gray-300 rounded-xl p-4 space-y-2">
        <p className="text-gray-800">
          <span className="text-gray-500">Student:</span>{" "}
          {visa.studentId?.name || "-"} ({visa.studentId?.email || "-"})
        </p>

        <p className="text-gray-800">
          <span className="text-gray-500">Embassy:</span> {visa.embassy || "-"}
        </p>

        <p className="text-gray-800">
          <span className="text-gray-500">Biometrics Date:</span>{" "}
          {visa.biometricsDate ? new Date(visa.biometricsDate).toLocaleDateString() : "-"}
        </p>

        <p className="text-gray-800">
          <span className="text-gray-500">Interview Date:</span>{" "}
          {visa.interviewDate ? new Date(visa.interviewDate).toLocaleDateString() : "-"}
        </p>

        <p className="text-gray-800">
          <span className="text-gray-500">Status:</span> {visa.status || "-"}
        </p>
      </div>
    </div>
  );
}
