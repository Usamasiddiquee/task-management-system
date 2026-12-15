// Spinner for full sections
function Loader({ text = "Loading..." }) {
  return (
    <div className="text-center py-5">
      <div className="spinner-border text-primary" role="status"></div>
      <p className="text-muted mt-2 mb-0">{text}</p>
    </div>
  );
}

// Grey animated rows shown while a table is loading
export function TableSkeleton({ rows = 5, columns = 5 }) {
  return (
    <div className="table-responsive">
      <table className="table mb-0">
        <tbody>
          {Array.from({ length: rows }).map((_, row) => (
            <tr key={row}>
              {Array.from({ length: columns }).map((_, col) => (
                <td key={col}>
                  <div className="skeleton"></div>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Grey animated block shown while a stat card is loading
export function CardSkeleton() {
  return (
    <div className="card">
      <div className="card-body">
        <div className="skeleton w-50 mb-3"></div>
        <div className="skeleton skeleton-lg w-25"></div>
      </div>
    </div>
  );
}

export default Loader;
