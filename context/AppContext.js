"use client";
import { createContext, useContext, useEffect, useState } from "react";

const AppContext = createContext(null);

export async function api(url, options) {
  const res = await fetch(url, { headers: { "Content-Type": "application/json" }, ...options });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(data.error || "Request failed"), { errors: data.errors });
  return data;
}

export function AppProvider({ children }) {
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [compare, setCompare] = useState([]);

  useEffect(() => {
    api("/api/providers")
      .then(setProviders)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const toggleCompare = (id) =>
    setCompare((list) =>
      list.includes(id) ? list.filter((x) => x !== id) : list.length < 3 ? [...list, id] : list
    );

  return (
    <AppContext.Provider value={{ providers, loading, error, compare, toggleCompare }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
