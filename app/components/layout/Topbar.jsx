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
import NotificationBell from "../notifications/NotificationBell";
import { useAuth } from "@/app/context/AuthContext";
import socket from "@/app/lib/socket";

export default function Topbar({ onMenuClick }) {
  const [searchQuery, setSearchQuery] = useState(""); // State to track search query
  const [searchResults, setSearchResults] = useState({ students: [], applications: [] });
 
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

const { user } = useAuth();

useEffect(() => {
  if (user?._id) {
    socket.emit("join", user._id);
    console.log("Joined socket room:", user._id);
  }
}, [user]);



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
        <NotificationBell/>
      </div>

      {/* Display Search Results */}
      {searchQuery && (
        <div className="mt-4 p-4 bg-white border border-gray-300 rounded-lg shadow-md">
          {/* Students Results */}
          {searchResults.students.length > 0 && (
            <div>
              <h4 className="text-blue-600">Students:</h4>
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
              <h4 className="text-blue-600">Applications:</h4>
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

