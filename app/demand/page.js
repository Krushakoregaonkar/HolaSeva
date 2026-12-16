"use client";
import { useEffect, useState } from "react";
import { api } from "@/context/AppContext";
import GroupCard from "@/components/GroupCard";
import { ErrorMessage, Loader } from "@/components/ui";

export default function DemandPage() {
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/api/demand")
      .then(setGroups)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  async function join(id, acres) {
    setError("");
    try {
      const updated = await api("/api/demand", { method: "PATCH", body: JSON.stringify({ id, acres }) });
      setGroups((list) => list.map((g) => (g.id === id ? updated : g)));
      return true;
    } catch (e) {
      setError(e.message);
      return false;
    }
  }

  return (
    <>
      <h1 className="text-2xl font-bold">Village group demand</h1>
      <p className="mb-4">Pool your land so one machine visit serves many fields.</p>
      <ErrorMessage message={error} />
      {loading ? <Loader /> : (
        <div className="grid gap-4 md:grid-cols-2">
          {groups.map((g) => <GroupCard key={g.id} group={g} onJoin={join} />)}
        </div>
      )}
    </>
  );
}
