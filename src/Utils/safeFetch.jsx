// const safeFetch = async (url, options = {}) => {
//   const token = localStorage.getItem("token");

//   try {
//     const response = await fetch(url, {
//       ...options,
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: token ? `Bearer ${token}` : "",
//         ...(options.headers || {}),
//       },
//     });

//     // Handle empty responses (like DELETE 204)
//     const text = await response.text();
//     const data = text ? JSON.parse(text) : null;

//     if (!response.ok) {
//       throw new Error(
//         data?.message ||
//         `Error ${response.status}: ${response.statusText}`
//       );
//     }

//     return data;

//   } catch (error) {
//     console.error("API ERROR:", error);

//     // Friendly error message
//     throw new Error(
//       error.message || "Something went wrong. Please try again."
//     );
//   }
// };

// export default safeFetch;
const safeFetch = async (url, options = {}) => {
  const token = localStorage.getItem("token");

  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        Authorization: token ? `Bearer ${token}` : "",
        ...(options.headers || {}),
      },
    });

    const text = await response.text();

    let data;
    try {
      data = text ? JSON.parse(text) : null;
    } catch {
      // ❌ Not JSON (probably HTML error)
      throw new Error(text || "Invalid server response");
    }

    if (!response.ok) {
      throw new Error(data?.message || "Request failed");
    }

    return data;

  } catch (error) {
    console.error("API ERROR:", error);
    throw new Error(error.message || "Something went wrong");
  }
};

export default safeFetch;