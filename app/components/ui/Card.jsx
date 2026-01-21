export function Card({ children, className = "" }) {
  return (
    <div
      className={`
        bg-white
        border border-gray-200
        rounded-2xl
        shadow-sm
        ${className}
      `}
    >
      {children}
    </div>
  );
}

export function CardContent({ children, className = "" }) {
  return (
    <div className={`p-4 ${className}`}>
      {children}
    </div>
  );
}
export function CardHeader({ children, className = "" }) {
  return (
    <div
      className={`flex items-start justify-between gap-3 mb-3 ${className}`}
    >
      {children}
    </div>
  );
}
