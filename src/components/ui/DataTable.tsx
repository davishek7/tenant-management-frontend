import React from "react"

type Column<T> = {
  header: string
  accessor: (row: T) => React.ReactNode
  className?: string
}

type DataTableProps<T> = {
  columns: Column<T>[]
  data: T[]
  emptyText?: string
}

export default function DataTable<T>({
  columns,
  data,
  emptyText = "No records found",
}: DataTableProps<T>) {
  return (
    <div className="table-responsive shadow">
      <table className="table table-hover align-middle table-striped table-borderless">
        <thead className="table-dark">
          <tr>
            {columns.map((col, idx) => (
              <th key={idx} className={col.className}>
                {col.header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="text-center py-4 text-muted">
                {emptyText}
              </td>
            </tr>
          ) : (
            data.map((row, idx) => (
              <tr key={idx}>
                {columns.map((col, cIdx) => (
                  <td key={cIdx} className={col.className}>
                    {col.accessor(row)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}