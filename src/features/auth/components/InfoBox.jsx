export default function InfoBox({ title, children }) {
  return (
    <div className="rounded-lg border border-blue-200 bg-brand-light p-3 text-xs">
      <p className="font-semibold text-brand">{title}</p>
      <p className="mt-1">{children}</p>
    </div>
  )
}
