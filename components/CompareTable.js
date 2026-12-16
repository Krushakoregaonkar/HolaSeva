const rows = [
  ["Equipment", (p) => p.equipment],
  ["Rate", (p) => `₹${p.price} / ${p.unit}`],
  ["Distance", (p) => `${p.distance} km`],
  ["Rating", (p) => p.rating],
  ["Status", (p) => (p.available ? "Available" : "Busy")],
];

export default function CompareTable({ items }) {
  if (items.length < 2) return <p className="mt-6 text-sm">Tick two or three providers to compare them.</p>;
  return (
    <div className="mt-6 overflow-x-auto">
      <table className="w-full bg-white text-left text-sm">
        <thead className="bg-green-800 text-white">
          <tr>
            <th className="p-3">Feature</th>
            {items.map((p) => <th key={p.id} className="p-3">{p.name}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, get]) => (
            <tr key={label} className="border-b">
              <th className="p-3">{label}</th>
              {items.map((p) => <td key={p.id} className="p-3">{get(p)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
