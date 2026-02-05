export default function ResponsiveList({
  mobile,
  desktop,
}) {
  return (
    <>
      {/* Mobile */}
      <div className="md:hidden">{mobile}</div>

      {/* Desktop */}
      <div className="hidden md:block">{desktop}</div>
    </>
  );
}
