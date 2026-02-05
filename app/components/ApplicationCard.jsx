
import Link from "next/link";
import { Eye, Pencil, Trash2 } from "lucide-react";

export default function ApplicationCard({
  app,
  onEdit,
  onDelete,
}) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 space-y-3">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-medium">
            {(app.studentId?.name?.[0] || "S").toUpperCase()}
          </div>
          <div>
            <p className="font-medium text-gray-900">
              {app.studentId?.name || "-"}
            </p>
            <p className="text-xs text-gray-500">
              {app.studentId?.email || "-"}
            </p>
          </div>
        </div>

        <StatusBadge status={app.status} />
      </div>

      {/* Details */}
      <div className="text-sm text-gray-700 space-y-1">
        <p><b>University:</b> {app.university || "-"}</p>
        <p><b>Course:</b> {app.course || "-"}</p>
        <p><b>Country:</b> {app.country || "-"}</p>
        <p className="text-xs text-gray-500">
          Submitted:{" "}
          {app.createdAt
            ? new Date(app.createdAt).toLocaleDateString()
            : "-"}
        </p>
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-4 pt-2">
        <Link href={`/applications/${app._id}`}>
          <Eye size={18} className="text-gray-500 hover:text-blue-600" />
        </Link>

        <button onClick={() => onEdit(app)}>
          <Pencil size={18} className="text-gray-500 hover:text-blue-600" />
        </button>

        <button onClick={() => onDelete(app._id)}>
          <Trash2 size={18} className="text-red-500 hover:text-red-600" />
        </button>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    "offer accepted": "bg-green-100 text-green-700",
    "offer received": "bg-yellow-100 text-yellow-700",
    applied: "bg-blue-100 text-blue-600",
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-medium ${
        styles[status] || "bg-gray-100 text-gray-700"
      }`}
    >
      {status || "-"}
    </span>
  );
}