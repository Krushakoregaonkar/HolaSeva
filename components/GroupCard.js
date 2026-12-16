"use client";
import { useState } from "react";
import { Button, Card, Field } from "./ui";

export default function GroupCard({ group, onJoin }) {
  const { id, title, village, pooled, target } = group;
  const [acres, setAcres] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    if (await onJoin(id, Number(acres))) setAcres("");
    setBusy(false);
  }

  return (
    <Card>
      <h2 className="font-semibold">{title} · {village}</h2>
      <p>{pooled} of {target} acres pooled</p>
      <progress className="my-2 h-3 w-full accent-green-700" value={Math.min(pooled, target)} max={target} />
      {pooled >= target ? (
        <p className="font-semibold text-green-700">✅ Target reached</p>
      ) : (
        <form onSubmit={submit} className="flex items-end gap-2">
          <Field label="Your acres" type="number" min="0.5" max="100" step="0.5" required value={acres} onChange={(e) => setAcres(e.target.value)} />
          <Button disabled={busy}>Join</Button>
        </form>
      )}
    </Card>
  );
}
