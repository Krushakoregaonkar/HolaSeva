"use client";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useApp } from "@/context/AppContext";
import ProviderCard from "@/components/ProviderCard";
import CompareTable from "@/components/CompareTable";
import { ErrorMessage, Loader, inputClass } from "@/components/ui";
import { SERVICES } from "@/lib/data";

function ProviderList() {
  const initial = useSearchParams().get("service") || "";
  const { providers, loading, error, compare, toggleCompare } = useApp();
  const [search, setSearch] = useState("");
  const [service, setService] = useState(initial);
  const [sort, setSort] = useState("distance");

  const shown = providers
    .filter((p) => !service || p.services.includes(service))
    .filter((p) => `${p.name} ${p.equipment}`.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => (sort === "rating" ? b.rating - a.rating : a.distance - b.distance));

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <>
      <div className="mb-5 grid gap-3 sm:grid-cols-3">
        <input aria-label="Search" placeholder="Search equipment" className={inputClass} value={search} onChange={(e) => setSearch(e.target.value)} />
        <select aria-label="Service" className={inputClass} value={service} onChange={(e) => setService(e.target.value)}>
          <option value="">All services</option>
          {SERVICES.map((s) => <option key={s}>{s}</option>)}
        </select>
        <select aria-label="Sort by" className={inputClass} value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="distance">Nearest first</option>
          <option value="rating">Top rated</option>
        </select>
      </div>
      {shown.length === 0 ? (
        <p>No providers match your search.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p) => (
            <ProviderCard key={p.id} provider={p} selected={compare.includes(p.id)} onCompare={toggleCompare} />
          ))}
        </div>
      )}
      <CompareTable items={providers.filter((p) => compare.includes(p.id))} />
    </>
  );
}

export default function ProvidersPage() {
  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">Providers</h1>
      <Suspense fallback={<Loader />}><ProviderList /></Suspense>
    </>
  );
}
