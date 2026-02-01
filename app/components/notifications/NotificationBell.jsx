// "use client";

// import { useEffect, useState } from "react";
// import { Bell } from "lucide-react";
// import socket from "@/app/lib/socket";
// import { apiFetch } from "@/app/lib/api";
// import toast from "react-hot-toast";

// export default function NotificationBell() {
//   const [open, setOpen] = useState(false);
//   const [notifications, setNotifications] = useState([]);
//   // const toast = Toaster();
//   // Load unread notifications from backend
//   async function loadNotifications() {
//     const data = await apiFetch("/api/notifications");
//     setNotifications(data.notifications || []);
//   }

//   useEffect(() => {
//     // Listen realtime reminder alerts
//     // socket.on("reminderAlert", (data) => {
//     //   loadNotifications();
//     // });
//     socket.on("reminderAlert", (data) => {
//       toast.success(data.message);
//       loadNotifications();
//     });


//     return () => socket.off("reminderAlert");
//   }, []);

//   useEffect(() => {
//     async function checkUnread() {
//       const data = await apiFetch("/api/notifications");
  
//       if (data.notifications.length > 0) {
//         toast(`You have ${data.notifications.length} new reminders`);
//       }
//     }
  
//     checkUnread();
//   }, []);

//   // Mark as read
//   async function markAsRead(id) {
//     await apiFetch(`/api/notifications/${id}/read`, {
//       method: "PATCH",
//     });

//     loadNotifications();
//   }

//   return (
//     <div className="relative">
//       {/* Bell Icon */}
//       <button
//         onClick={() => setOpen(!open)}
//         className="relative p-2 rounded-full hover:bg-gray-100"
//       >
        
//         <Bell size={22} className="text-blue-600"/>
       
        
//         {/* Badge */}
//         {notifications.length > 0 && (
//           <span className="absolute top-0 right-0 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
//             {notifications.length}
//           </span>
//         )}
//       </button>

//       {/* Dropdown */}
//       {open && (
//         <div className="absolute right-0 mt-2 w-80 bg-white shadow-lg border border-gray-300 rounded-xl z-50">
//           <h3 className="p-3 font-semibold border-b border-gray-300">
//             Notifications
//           </h3>

//           {notifications.length === 0 ? (
//             <p className="p-4 text-gray-400 text-sm">
//               No new reminders
//             </p>
//           ) : (
//             notifications.map((n) => (
//               <div
//                 key={n._id}
//                 className="p-3 border-b border-gray-300 hover:bg-gray-50 flex justify-between"
//               >
//                 <div>
//                   <p className="text-sm font-medium">
//                     {n.studentId?.name}
//                   </p>
//                   <p className="text-xs text-gray-500">
//                     {n.purpose}
//                   </p>
//                 </div>

//                 <div className="p-1">
//                     <button
//                     onClick={() => markAsRead(n._id)}
//                     className="text-white text-xs bg-blue-600 px-2 py-1 rounded-2xl"
//                     >
//                     Mark Read
//                     </button>
//                 </div>
                
//               </div>
//             ))
//           )}
//         </div>
//       )}
//     </div>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import { Bell } from "lucide-react";
import socket from "@/app/lib/socket";
import { apiFetch } from "@/app/lib/api";
import toast from "react-hot-toast";

export default function NotificationBell() {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);

  // Load unread notifications from backend
  async function loadNotifications() {
    const data = await apiFetch("/api/notifications");
    setNotifications(data.notifications || []);
  }

  // Load notifications + realtime updates
  useEffect(() => {
    loadNotifications(); // IMPORTANT

    socket.on("reminderAlert", (data) => {
      toast.success(data.message);
      loadNotifications();
    });

    return () => socket.off("reminderAlert");
  }, []);

  // Show toast if unread reminders exist at login
  useEffect(() => {
    async function checkUnread() {
      const data = await apiFetch("/api/notifications");

      setNotifications(data.notifications || []); // IMPORTANT

      if (data.notifications.length > 0) {
        toast(`You have ${data.notifications.length} new reminders`);
      }
    }

    checkUnread();
  }, []);

  // Mark as read
  async function markAsRead(id) {
    await apiFetch(`/api/notifications/${id}/read`, {
      method: "PATCH",
    });

    loadNotifications();
  }

  return (
    <div className="relative">
      {/* Bell Icon */}
      <button
        onClick={() => setOpen(!open)}
        className="relative p-2 rounded-full hover:bg-gray-100"
      >
        <Bell size={22} className="text-blue-600" />

        {/* Badge */}
        {notifications.length > 0 && (
          <span className="absolute top-0 right-0 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
            {notifications.length}
          </span>
        )}
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute right-0 mt-2 w-80 bg-white shadow-lg border border-gray-300 rounded-xl z-50">
          <h3 className="p-3 font-semibold border-b border-gray-300">
            Notifications
          </h3>

          {notifications.length === 0 ? (
            <p className="p-4 text-gray-400 text-sm">No new reminders</p>
          ) : (
            notifications.map((n) => (
              <div
                key={n._id}
                className="p-3 border-b border-gray-300 hover:bg-gray-100 flex justify-between"
              >
                <div>
                  <p className="text-sm font-medium">{n.studentId?.name}</p>
                  <p className="text-xs text-gray-500">{n.purpose}</p>
                </div>

                <div className="my-auto">
                  <button
                    onClick={() => markAsRead(n._id)}
                    className="text-white text-xs bg-blue-600 px-2 py-1 rounded-2xl"
                  >
                    Mark Read
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
