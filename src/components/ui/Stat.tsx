export default function Stat({
  label,
  value,
}: {
  label: string
  value: string | number
}) {
  return (
    <div className="col-6 col-md-4">
      <div className="card text-center shadow-sm">
        <div className="card-body py-3">
          <small className="text-muted">
            {label}
          </small>
          <h5 className="mb-0">{value}</h5>
        </div>
      </div>
    </div>
  )
}
