import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import FormInput from "../../components/common/FormInput";
import useAuth from "../../hooks/useAuth";
import appConfig from "../../config/appConfig";
import { validateRegister } from "../../utils/validation";
import { showError, showSuccess } from "../../utils/sweetAlert";

function RegisterPage() {
  const { register, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  if (isAuthenticated) return <Navigate to="/dashboard" replace />;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateRegister(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setLoading(true);
    try {
      await register(form); // always creates a normal "user" account
      await showSuccess("Account created", "You can now sign in.");
      navigate("/login");
    } catch (err) {
      showError("Registration failed", err.message);
      setLoading(false);
    }
  };

  return (
    <div className="card auth-card">
      <div className="card-body p-4">
        <div className="text-center mb-4">
          <i className="fa-solid fa-circle-check auth-logo"></i>
          <h4 className="mt-2 mb-1">{appConfig.appName}</h4>
          <p className="text-muted mb-0">Create your account</p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <FormInput label="Full Name" name="name" placeholder="John Carter" value={form.name} onChange={handleChange} error={errors.name} />
          <FormInput label="Email" name="email" type="email" placeholder="you@example.com" value={form.email} onChange={handleChange} error={errors.email} />
          <FormInput label="Password" name="password" type="password" placeholder="At least 6 characters" value={form.password} onChange={handleChange} error={errors.password} />
          <FormInput label="Confirm Password" name="confirmPassword" type="password" placeholder="Repeat your password" value={form.confirmPassword} onChange={handleChange} error={errors.confirmPassword} />

          <button type="submit" className="btn btn-primary w-100" disabled={loading}>
            {loading && <span className="spinner-border spinner-border-sm me-2"></span>}
            Create Account
          </button>
        </form>

        <p className="text-center mt-3 mb-0">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
}

export default RegisterPage;
