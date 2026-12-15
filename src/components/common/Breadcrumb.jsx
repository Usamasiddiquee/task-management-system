import { Link } from "react-router-dom";

// Page title + breadcrumb. items = [{ label, to }]  (last item has no "to")
function Breadcrumb({ title, items = [] }) {
  return (
    <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
      <h4 className="mb-0">{title}</h4>
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb mb-0">
          <li className="breadcrumb-item">
            <Link to="/dashboard">
              <i className="fa-solid fa-house"></i>
            </Link>
          </li>
          {items.map((item) =>
            item.to ? (
              <li className="breadcrumb-item" key={item.label}>
                <Link to={item.to}>{item.label}</Link>
              </li>
            ) : (
              <li className="breadcrumb-item active" key={item.label}>
                {item.label}
              </li>
            )
          )}
        </ol>
      </nav>
    </div>
  );
}

export default Breadcrumb;
