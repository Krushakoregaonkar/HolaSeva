import { Button, Card } from "./ui";

export default function ProviderCard({ provider, selected, onCompare }) {
  const { id, name, equipment, distance, rating, price, unit, available } = provider;
  return (
    <Card className="flex flex-col gap-2">
      <span className={`self-start rounded-full px-3 py-0.5 text-xs ${available ? "bg-green-100 text-green-800" : "bg-amber-100 text-amber-800"}`}>
        {available ? "Available now" : "Currently busy"}
      </span>
      <h3 className="text-lg font-semibold">{name}</h3>
      <p>{equipment}</p>
      <p className="text-sm">📍 {distance} km · ⭐ {rating}</p>
      <p className="text-lg font-bold">₹{price.toLocaleString("en-IN")} / {unit}</p>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={selected} onChange={() => onCompare(id)} /> Compare
      </label>
      <Button href={`/book?provider=${id}`}>Request</Button>
    </Card>
  );
}
