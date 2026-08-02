const Table = ({ columns = [], rows = [] }) => (
  <div className="overflow-x-auto rounded-[28px] border border-card-border bg-white shadow-card">
    <table className="min-w-full border-separate border-spacing-0 text-left">
      <thead className="bg-slate-50">
        <tr>
          {columns.map((column) => (
            <th key={column.key} className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-secondary-text">
              {column.title}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, rowIndex) => (
          <tr key={rowIndex} className="border-t border-card-border hover:bg-slate-50">
            {columns.map((column) => (
              <td key={column.key} className="px-5 py-4 text-sm text-primary-text">
                {column.render ? column.render(row) : row[column.key]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)

export default Table
