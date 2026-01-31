// "use client";

// import { useState, useEffect } from "react";
// import { useParams, useRouter } from "next/navigation";
// import { ArrowLeft } from "lucide-react";
// import { apiFetch } from "@/app/lib/api"; // IMPORTANT

// export default function AddReminderPage() {
//   const router = useRouter();
//   const { id } = useParams(); // studentId

//   const [student, setStudent] = useState(null);

//   const [selectedDate, setSelectedDate] = useState(null);
//   const [selectedTime, setSelectedTime] = useState("");
//   const [selectedPurpose, setSelectedPurpose] = useState("");
//   const [notes, setNotes] = useState("");

//   const [loading, setLoading] = useState(false);

//   const dates = Array.from({ length: 31 }, (_, i) => i + 1);

//   const timeSlots = [
//     "10:00 AM - 1:00 PM",
//     "1:00 PM - 4:00 PM",
//     "4:00 PM - 8:00 PM",
//   ];

//   const purposes = [
//     "Document Collection",
//     "Visa Update",
//     "Payment",
//     "Interview",
//     "Offer Letter",
//     "Other",
//   ];

//   // Load student info dynamically
//   async function loadStudent() {
//     try {
//       const data = await apiFetch(`/api/students/${id}`);
//       setStudent(data.student);
//     } catch (err) {
//       console.log("Failed to load student", err);
//     }
//   }

//   useEffect(() => {
//     if (id) loadStudent();
//   }, [id]);

//   // Save Reminder into MongoDB
//   async function handleConfirm() {
//     if (!selectedDate || !selectedTime || !selectedPurpose) {
//       alert("Please select Date, Time and Purpose");
//       return;
//     }

//     setLoading(true);

//     try {
//       await apiFetch(`/api/students/${id}/reminders`, {
//         method: "POST",
//         body: JSON.stringify({
//           date: selectedDate,
//           timeSlot: selectedTime,
//           purpose: selectedPurpose,
//           notes,
//         }),
//       });

//       alert("Reminder Saved Successfully ");

//       router.push(`/students/${id}`);
//     } catch (err) {
//       alert("Failed to save reminder ");
//       console.log(err);
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <div className="p-8 bg-white min-h-screen rounded-xl">
//       {/* Header */}
//       <div className="flex items-center gap-3 mb-8">
//         <button
//           onClick={() => router.back()}
//           className="text-gray-600 hover:text-black"
//         >
//           <ArrowLeft size={22} />
//         </button>

//         <div>
//           <h1 className="text-2xl font-semibold text-black">
//             Add Reminder
//           </h1>
//           <p className="text-sm text-gray-500">
//             Track student communication dates
//           </p>
//         </div>
//       </div>

//       {/* Student Info */}
//       {student && (
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
//           <InfoBox label="Student Name" value={student.name} />
//           <InfoBox label="Mobile Number" value={student.phone || "-"} />
//           <InfoBox label="Email" value={student.email || "-"} />
//         </div>
//       )}

//       {/* Main Layout */}
//       <div className="flex gap-10">
//         {/* Date Picker */}
//         <div className="bg-[#edfbff] rounded-2xl p-6 flex-1">
//           <h2 className="font-semibold text-lg text-black mb-4">
//             Date Picker
//           </h2>

//           <div className="grid grid-cols-8 gap-3">
//             {dates.map((d) => (
//               <button
//                 key={d}
//                 onClick={() => setSelectedDate(d)}
//                 className={`w-12 h-12 rounded-lg border border-gray-300 text-sm font-semibold
//                   ${
//                     selectedDate === d
//                       ? "bg-blue-600 text-white"
//                       : "bg-white text-black hover:bg-gray-100"
//                   }`}
//               >
//                 {d}
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* Time + Purpose */}
//         <div className="space-y-6 flex-1">
//           {/* Time Picker */}
//           <div>
//             <h2 className="font-semibold text-lg text-black mb-3">
//               Time Picker
//             </h2>

//             <div className="grid grid-cols-2 gap-3">
//               {timeSlots.map((t) => (
//                 <button
//                   key={t}
//                   onClick={() => setSelectedTime(t)}
//                   className={`border border-gray-300 px-4 py-2 rounded-lg text-sm
//                     ${
//                       selectedTime === t
//                         ? "bg-blue-600 text-white"
//                         : "bg-white hover:bg-gray-100"
//                     }`}
//                 >
//                   {t}
//                 </button>
//               ))}
//             </div>
//           </div>

//           {/* Purpose */}
//           <div>
//             <h2 className="font-semibold text-lg text-black mb-3">
//               Purpose
//             </h2>

//             <div className="grid grid-cols-2 gap-3">
//               {purposes.map((p) => (
//                 <button
//                   key={p}
//                   onClick={() => setSelectedPurpose(p)}
//                   className={`border border-gray-300 px-4 py-2 rounded-lg text-sm
//                     ${
//                       selectedPurpose === p
//                         ? "bg-blue-600 text-white"
//                         : "bg-white hover:bg-gray-100"
//                     }`}
//                 >
//                   {p}
//                 </button>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Notes */}
//       <div className="mt-10">
//         <h2 className="font-semibold text-lg text-black mb-2">
//           Notes
//         </h2>

//         <textarea
//           value={notes}
//           onChange={(e) => setNotes(e.target.value)}
//           placeholder="Write notes..."
//           className="w-full md:w-1/2 h-28 bg-gray-200 rounded-xl p-3 text-sm"
//         />
//       </div>

//       {/* Confirm Button */}
//       <div className="flex justify-end mt-10">
//         <button
//           onClick={handleConfirm}
//           disabled={loading}
//           className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-medium disabled:opacity-60"
//         >
//           {loading ? "Saving..." : "Confirm Reminder"}
//         </button>
//       </div>
//     </div>
//   );
// }

// /* Small UI Component */
// function InfoBox({ label, value }) {
//   return (
//     <div className="border border-gray-300 rounded-xl px-4 py-3">
//       <p className="text-xs text-gray-500">{label}</p>
//       <p className="text-sm font-semibold text-black">{value}</p>
//     </div>
//   );
// }


"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { apiFetch } from "@/app/lib/api";

// Calendar
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { format } from "date-fns";

export default function AddReminderPage() {
  const router = useRouter();
  const { id } = useParams(); // studentId

  const [student, setStudent] = useState(null);

  //  Date object from calendar
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedPurpose, setSelectedPurpose] = useState("");
  const [notes, setNotes] = useState("");

  const [loading, setLoading] = useState(false);

  const timeSlots = [
    "10:00 AM - 1:00 PM",
    "1:00 PM - 4:00 PM",
    "4:00 PM - 8:00 PM",
  ];

  const purposes = [
    "Document Collection",
    "Visa Update",
    "Payment",
    "Interview",
    "Offer Letter",
    "Other",
  ];

  // Load student info dynamically
  async function loadStudent() {
    try {
      const data = await apiFetch(`/api/students/${id}`);
      setStudent(data.student);
    } catch (err) {
      console.log("Failed to load student", err);
    }
  }

  useEffect(() => {
    if (id) loadStudent();
  }, [id]);

  // Save Reminder into MongoDB
  async function handleConfirm() {
    if (!selectedDate || !selectedTime || !selectedPurpose) {
      alert("Please select Date, Time and Purpose");
      return;
    }

    setLoading(true);

    try {
      await apiFetch(`/api/students/${id}/reminders`, {
        method: "POST",
        body: JSON.stringify({
          //  store as YYYY-MM-DD
          date: format(selectedDate, "yyyy-MM-dd"),
          timeSlot: selectedTime,
          purpose: selectedPurpose,
          notes,
        }),
      });

      alert("Reminder Saved Successfully");
      router.push(`/students/${id}`);
    } catch (err) {
      alert("Failed to save reminder");
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-8 bg-white min-h-screen rounded-xl">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <button
          onClick={() => router.back()}
          className="text-gray-600 hover:text-black"
        >
          <ArrowLeft size={22} />
        </button>

        <div>
          <h1 className="text-2xl font-semibold text-black">Add Reminder</h1>
          <p className="text-sm text-gray-500">
            Track student communication dates
          </p>
        </div>
      </div>

      {/* Student Info */}
      {student && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <InfoBox label="Student Name" value={student.name} />
          <InfoBox label="Mobile Number" value={student.phone || "-"} />
          <InfoBox label="Email" value={student.email || "-"} />
        </div>
      )}

      {/* Main Layout */}
      <div className="flex flex-col lg:flex-row gap-10">
        {/*  Calendar Date Picker */}
        <div className="bg-[#edfbff] rounded-2xl p-6 flex-1">
          <h2 className="font-semibold text-lg text-black mb-4">Date Picker</h2>

          <div className="bg-white p-3 rounded-xl border border-gray-200 w-full max-w-[330px] mx-auto overflow-hidden">
            <DayPicker
              className="rdp-fit"
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              disabled={{ before: new Date() }}
            />
          </div>

          {selectedDate ? (
            <p className="text-sm text-gray-700 mt-3">
              Selected:{" "}
              <span className="font-semibold">
                {format(selectedDate, "yyyy-MM-dd")}
              </span>
            </p>
          ) : (
            <p className="text-sm text-gray-500 mt-3">No date selected</p>
          )}
        </div>

        {/* Time + Purpose */}
        <div className="space-y-6 flex-1">
          {/* Time Picker */}
          <div>
            <h2 className="font-semibold text-lg text-black mb-3">
              Time Picker
            </h2>

            <div className="grid grid-cols-2 gap-3">
              {timeSlots.map((t) => (
                <button
                  key={t}
                  onClick={() => setSelectedTime(t)}
                  className={`border border-gray-300 px-4 py-2 rounded-lg text-sm
                    ${
                      selectedTime === t
                        ? "bg-blue-600 text-white"
                        : "bg-white hover:bg-gray-100"
                    }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Purpose */}
          <div>
            <h2 className="font-semibold text-lg text-black mb-3">Purpose</h2>

            <div className="grid grid-cols-2 gap-3">
              {purposes.map((p) => (
                <button
                  key={p}
                  onClick={() => setSelectedPurpose(p)}
                  className={`border border-gray-300 px-4 py-2 rounded-lg text-sm
                    ${
                      selectedPurpose === p
                        ? "bg-blue-600 text-white"
                        : "bg-white hover:bg-gray-100"
                    }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Notes */}
      <div className="mt-10">
        <h2 className="font-semibold text-lg text-black mb-2">Notes</h2>

        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Write notes..."
          className="w-full md:w-1/2 h-28 bg-gray-200 rounded-xl p-3 text-sm"
        />
      </div>

      {/* Confirm Button */}
      <div className="flex justify-end mt-10">
        <button
          onClick={handleConfirm}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-medium disabled:opacity-60"
        >
          {loading ? "Saving..." : "Confirm Reminder"}
        </button>
      </div>
    </div>
  );
}

/* Small UI Component */
function InfoBox({ label, value }) {
  return (
    <div className="border border-gray-300 rounded-xl px-4 py-3">
      <p className="text-xs text-gray-500">{label}</p>
      <p className="text-sm font-semibold text-black">{value}</p>
    </div>
  );
}
