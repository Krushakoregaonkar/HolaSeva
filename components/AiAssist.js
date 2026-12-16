"use client";
import { useState } from "react";
import { api } from "@/context/AppContext";
import { Button, Card, ErrorMessage, inputClass } from "./ui";

export default function AiAssist({ onResult }) {
  const [query, setQuery] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [reason, setReason] = useState("");

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    setReason("");
    try {
      const result = await api("/api/ai", { method: "POST", body: JSON.stringify({ query }) });
      onResult(result);
      setReason(result.reason);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <Card className="mb-6 bg-amber-50">
      <form onSubmit={submit}>
        <label className="font-semibold">
          ✨ Describe what you need
          <textarea className={inputClass} rows={3} maxLength={500} value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="I need to harvest 3 acres of paddy in Village 1 next Friday" />
        </label>
        <Button variant="accent" className="mt-2" disabled={busy || query.trim().length < 10}>
          {busy ? "Thinking…" : "Fill form with AI"}
        </Button>
      </form>
      <ErrorMessage message={error} />
      {reason && <p className="mt-3 text-sm"><strong>AI suggestion:</strong> {reason} Please check the details before submitting.</p>}
    </Card>
  );
}
