"use client";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { api, useApp } from "@/context/AppContext";
import { SERVICES } from "@/lib/data";
import { validateBooking } from "@/lib/validate";
import AiAssist from "./AiAssist";
import { Button, Card, ErrorMessage, Field, Loader } from "./ui";

const empty = { name: "", phone: "", village: "", service: "", acres: "", date: "", providerId: "" };

export default function BookingForm() {
  const router = useRouter();
  const params = useSearchParams();
  const editId = params.get("edit");
  const providerParam = params.get("provider");
  const { providers } = useApp();
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(!!editId);

  // Pre-select the provider chosen on the Providers page
  useEffect(() => {
    const p = providers.find((x) => x.id === providerParam);
    if (p) setForm((f) => ({ ...f, providerId: p.id, service: p.services[0] }));
  }, [providers, providerParam]);

  // Load the existing booking when editing
  useEffect(() => {
    if (!editId) {
      setLoading(false);
      return;
    }
    setLoading(true);
    api("/api/bookings")
      .then((list) => {
        const found = list.find((b) => b.id === editId);
        if (!found) throw new Error("Booking not found");
        setForm({ ...empty, ...found, phone: "" });
      })
      .catch((e) => setMessage(e.message))
      .finally(() => setLoading(false));
  }, [editId]);

  function change(e) {
    const { name, value } = e.target;
    setErrors((current) => ({ ...current, [name]: undefined }));
    setForm((f) => ({ ...f, [name]: value, ...(name === "service" && { providerId: "" }) }));
  }

  function applyAi({ service, village, acres, date, providerId }) {
    setErrors({});
    setForm((f) => ({
      ...f,
      service: service || f.service,
      village: village || f.village,
      acres: acres || f.acres,
      date: date || f.date,
      providerId,
    }));
  }

  async function submit(e) {
    e.preventDefault();
    const found = validateBooking(form);
    setErrors(found);
    setMessage("");
    if (Object.keys(found).length) return;
    setBusy(true);
    try {
      await api(editId ? `/api/bookings/${editId}` : "/api/bookings", {
        method: editId ? "PUT" : "POST",
        body: JSON.stringify(form),
      });
      router.push("/bookings");
    } catch (err) {
      setErrors(err.errors || {});
      setMessage(err.message);
      setBusy(false);
    }
  }

  if (loading) return <Loader />;

  const bind = (name) => ({ name, value: form[name], onChange: change, error: errors[name] });
  const matching = providers.filter((p) => p.services.includes(form.service));

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-4 text-2xl font-bold">{editId ? "Edit request" : "Request a service"}</h1>
      <AiAssist onResult={applyAi} />
      <Card>
        <form onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
          <Field label="Farmer name" {...bind("name")} />
          <Field label={editId ? "Mobile number (enter again)" : "Mobile number"} type="tel" {...bind("phone")} />
          <Field label="Village" {...bind("village")} />
          <Field label="Service" as="select" {...bind("service")}>
            <option value="">Select</option>
            {SERVICES.map((s) => <option key={s}>{s}</option>)}
          </Field>
          <Field label="Land area (acres)" type="number" step="0.5" min="0.5" {...bind("acres")} />
          <Field label="Preferred date" type="date" {...bind("date")} />
          <div className="sm:col-span-2">
            <Field label="Provider (optional)" as="select" {...bind("providerId")}>
              <option value="">Any available provider</option>
              {matching.map((p) => <option key={p.id} value={p.id}>{p.name} · ₹{p.price}/{p.unit}</option>)}
            </Field>
          </div>
          <div className="sm:col-span-2">
            <ErrorMessage message={message} />
            <Button className="w-full" disabled={busy}>{busy ? "Saving…" : editId ? "Update request" : "Submit request"}</Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
