import { Card, CardContent, CardHeader } from "../ui/Card";
export default function StatCard({
  title,
  value,
  change,
  icon,
  iconBg = "bg-blue-50",
  iconColor = "text-blue-600",
  changeColor = "text-green-600",
}) {
  return (
    <Card>
      <CardContent>
        <CardHeader>
          <div>
            <p className="text-sm text-gray-500">{title}</p>
            <h3 className="text-2xl font-semibold text-gray-900">
              {value}
            </h3>
          </div>

          <div
            className={`h-9 w-9 rounded-lg flex items-center justify-center ${iconBg} ${iconColor}`}
          >
            {icon}
          </div>
        </CardHeader>

        {change && (
          <p className={`text-sm font-medium ${changeColor}`}>
            ↑ {change}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
