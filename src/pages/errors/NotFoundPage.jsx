import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div className="card auth-card">
      <div className="card-body p-5 text-center">
        <div className="error-code">404</div>
        <h4 className="mt-3">Page not found</h4>
        <p className="text-muted">The page you are looking for does not exist or was moved.</p>
        <Link to="/dashboard" className="btn btn-primary">
          Back to dashboard
        </Link>
      </div>
    </div>
  );
}

export default NotFoundPage;
