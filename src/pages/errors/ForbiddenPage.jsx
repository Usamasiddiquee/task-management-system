import { Link } from "react-router-dom";

function ForbiddenPage() {
  return (
    <div className="card auth-card">
      <div className="card-body p-5 text-center">
        <div className="error-code">403</div>
        <h4 className="mt-3">Access forbidden</h4>
        <p className="text-muted">You do not have permission to open this page.</p>
        <Link to="/dashboard" className="btn btn-primary">
          Back to dashboard
        </Link>
      </div>
    </div>
  );
}

export default ForbiddenPage;
