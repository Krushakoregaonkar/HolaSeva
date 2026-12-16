"use client";
import { useEffect, useState } from "react";
import { api, useApp } from "@/context/AppContext";
import { Button, Card, ErrorMessage, Loader } from "@/components/ui";

export default function BookingsPage() {
  const { providers } = useApp();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/api/bookings")
      .then(setBookings)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  async function remove(id) {
    if (!confirm("Cancel this request?")) return;
    try {
      await api(`/api/bookings/${id}`, { method: "DELETE" });
      setBookings((list) => list.filter((b) => b.id !== id));
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">Service requests</h1>
      <ErrorMessage message={error} />
      {loading ? <Loader /> : bookings.length === 0 && !error ? (
        <Card>No requests yet. <Button href="/book" className="ml-2">Book a service</Button></Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {bookings.map(({ id, name, phone, village, service, acres, date, providerId }) => (
            <Card key={id}>
              <h2 className="font-semibold">{service} · {acres} acres</h2>
              <p>{name}, {village} · {phone}</p>
              <p className="text-sm">{date} · {providers.find((p) => p.id === providerId)?.name ?? "Any provider"}</p>
              <div className="mt-3 flex gap-2">
                <Button variant="outline" href={`/book?edit=${id}`}>Edit</Button>
                <Button variant="danger" onClick={() => remove(id)}>Cancel</Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </>
  );
}
