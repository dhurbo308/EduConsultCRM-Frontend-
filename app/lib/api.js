// const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// export async function apiFetch(path, options = {}) {
//   const res = await fetch(`${BASE_URL}${path}`, {
//     method: options.method || "GET",
//     headers: {
//       "Content-Type": "application/json",
//       ...(options.headers || {}),
//     },
//     body: options.body,
//     credentials: "include", // IMPORTANT for cookie auth
//   });

//   const data = await res.json().catch(() => ({}));

//   if (!res.ok) {
//     throw new Error(data?.message || "Request failed");
//   }
//   return data;
// }

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export async function apiFetch(path, options = {}) {
  const url = path.startsWith("http") ? path : `${BASE_URL}${path}`;

  const isFormData = options.body instanceof FormData;

  const headers = {
    ...(options.headers || {}),
  };

  // Only set JSON content-type when NOT using FormData
  if (!isFormData) {
    headers["Content-Type"] = "application/json";
  }

  const res = await fetch(url, {
    method: options.method || "GET",
    headers,
    body: options.body,
    credentials: "include",
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data?.message || "Request failed");
  }
  return data;
}


