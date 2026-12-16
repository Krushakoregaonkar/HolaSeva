import Link from "next/link";

const styles = {
  primary: "bg-green-800 text-white hover:bg-green-700",
  accent: "bg-amber-400 text-green-950 hover:bg-amber-300",
  outline: "border border-green-800 text-green-800 hover:bg-green-50",
  danger: "border border-red-700 text-red-700 hover:bg-red-50",
};

export function Button({ variant = "primary", href, className = "", ...props }) {
  const cls = `inline-block rounded-lg px-4 py-2 text-center font-semibold cursor-pointer disabled:opacity-50 ${styles[variant]} ${className}`;
  return href ? <Link href={href} className={cls} {...props} /> : <button className={cls} {...props} />;
}

export function Card({ className = "", children }) {
  return <div className={`rounded-2xl bg-white p-5 shadow-sm ring-1 ring-green-900/10 ${className}`}>{children}</div>;
}

export const inputClass = "mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900";

export function Field({ label, error, as: Tag = "input", children, ...props }) {
  return (
    <label className="block text-sm font-medium">
      {label}
      <Tag className={inputClass} aria-invalid={!!error} {...props}>{children}</Tag>
      {error && <span className="text-red-700">{error}</span>}
    </label>
  );
}

export const Loader = () => <p role="status" className="animate-pulse py-6 text-center">Loading…</p>;

export function ErrorMessage({ message }) {
  if (!message) return null;
  return <p role="alert" className="my-3 rounded-lg bg-red-50 p-3 text-red-800">{message}</p>;
}
