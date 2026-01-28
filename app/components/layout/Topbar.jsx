// "use client";

// import { Search, Menu } from "lucide-react";

// export default function Topbar({ onMenuClick }) {
//   return (
//     <div className="sticky top-0 z-10  bg-gray-100 pb-2 pt-4">
//       <div className="flex items-center justify-between gap-3 mb-6">
//         {/* Mobile menu button */}
//         <button
//           type="button"
//           onClick={onMenuClick}
//           className="md:hidden p-2 rounded-md border border-gray-300 bg-white"
//           aria-label="Open menu"
//         >
//           <Menu size={18} className="text-gray-700" />
//         </button>

//         {/* Search */}
//         <div className="relative flex-1 max-w-md ml-10">
//           <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
//           <input
//             className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm text-black bg-white"
//             placeholder="Search students, applications..."
//           />
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";

import { useState,useEffect } from "react";
import { Search,Menu} from "lucide-react";
import { apiFetch } from "@/app/lib/api";  // Assuming you have an apiFetch function to handle API calls.

export default function Topbar({ onMenuClick }) {
  const [searchQuery, setSearchQuery] = useState(""); // State to track search query
  const [searchResults, setSearchResults] = useState({ students: [], applications: [] });
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    apiFetch("/api/dashboard/notifications").then((data) =>
      setNotifications(data.reminders)
    );
  }, []);


  // Function to handle the search query and fetch results
  const handleSearch = async (e) => {
  const query = e.target.value;

  setSearchQuery(query);

  if (query.trim()) {
    try {
      // Fetch search results for both students and applications
      const [studentsRes, applicationsRes] = await Promise.all([
        apiFetch(`/api/students/search?q=${query}`),
        apiFetch(`/api/applications/search?q=${query}`)
      ]);

      // Update the search results state
      setSearchResults({
        students: studentsRes.students,
        applications: applicationsRes.applications,
      });
    } catch (error) {
      console.error("Search error:", error);
    }
  } else {
    setSearchResults({ students: [], applications: [] });
  }
};



  return (
    <div className="sticky top-0 z-10 bg-gray-100 pb-2 pt-4">
      <div className="flex items-center justify-between gap-3 mb-6">
        {/* Mobile menu button */}
        <button
          type="button"
          onClick={onMenuClick}
          className="md:hidden p-2 rounded-md border border-gray-300 bg-white"
          aria-label="Open menu"
        >
          <Menu size={18} className="text-gray-700" />
        </button>

        {/* Search Input */}
        <div className="relative flex-1 max-w-md ml-10">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
          <input
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm text-black bg-white"
            placeholder="Search students, applications..."
            value={searchQuery}
            onChange={handleSearch}
          />
        </div>

        <div className="relative">
            <button className="p-2 rounded-lg bg-gray-100">
              🔔
            </button>

            <div className="absolute right-0 mt-1 w-50 bg-white shadow rounded-xl p-1">
              <h3 className="font-semibold mb-1">Reminders</h3>

              {notifications.length === 0 ? (
                <p className="text-gray-400 text-sm">
                  No upcoming reminders
                </p>
              ) : (
                notifications.map((n) => (
                  <div key={n._id} className="border-b border-gray-300 py-2">
                    <p className="text-sm font-medium">{n.purpose}</p>
                    <p className="text-xs text-gray-500">
                      {n.date} • {n.timeSlot}
                    </p>
                  </div>
                ))
              )}
            </div>
        </div>

      </div>

      {/* Display Search Results */}
      {searchQuery && (
        <div className="mt-4 p-4 bg-white border rounded-lg shadow-md">
          <h3 className="font-semibold text-gray-700">Search Results:</h3>

          {/* Students Results */}
          {searchResults.students.length > 0 && (
            <div>
              <h4 className="text-gray-600">Students:</h4>
              <ul>
                {searchResults.students.map((student) => (
                  <li key={student._id} className="text-sm text-gray-700">
                    {student.name} - {student.email}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Applications Results */}
          {searchResults.applications.length > 0 && (
            <div className="mt-2">
              <h4 className="text-gray-600">Applications:</h4>
              <ul>
                {searchResults.applications.map((application) => (
                  <li key={application._id} className="text-sm text-gray-700">
                    {application.university} - {application.course}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* If no results found */}
          {searchResults.students.length === 0 && searchResults.applications.length === 0 && (
            <div className="mt-2 text-gray-500">No results found</div>
          )}
        </div>
      )}

      


    </div>
  );
}

