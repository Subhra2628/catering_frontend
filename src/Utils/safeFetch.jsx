// src/utils/safeFetch.js

const safeFetch = async (url, options = {}) => {
  try {
    const token = localStorage.getItem("token");

    const res = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {}),
        Authorization: token ? `Bearer ${token}` : "",
      },
    });

    const text = await res.text();

    if (res.status === 401 || res.status === 403) {
      localStorage.removeItem("token");
      alert("Session expired. Please login again.");
      window.location.href = "/admin-login";
      return;
    }

    if (!res.ok) {
      throw new Error(text || "Request failed");
    }

    return JSON.parse(text);

  } catch (err) {
    console.error("Fetch error:", err.message);
    throw err;
  }
};

export default safeFetch;