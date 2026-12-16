import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import FormInput from "../../components/common/FormInput";
import useAuth from "../../hooks/useAuth";
import appConfig from "../../config/appConfig";
import { validateLogin } from "../../utils/validation";
import { showError, showToast } from "../../utils/sweetAlert";

function LoginPage() {

    const { login, isAuthenticated } = useAuth();

    const location = useLocation();

    const [form, setForm] = useState({
        email: "",
        password: ""
    });

    const [errors, setErrors] = useState({});

    const [loading, setLoading] = useState(false);

    // Redirect Logged-in User

    if (isAuthenticated) {

        const from =
            location.state?.from?.pathname || "/dashboard";

        return <Navigate to={from} replace />;
    }

    // Handle Input

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

        setErrors({
            ...errors,
            [e.target.name]: ""
        });
    };

    // Submit Login Form

    const handleSubmit = async (e) => {

        e.preventDefault();

        const validationErrors = validateLogin(form);

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length > 0) {
            return;
        }

        setLoading(true);

        try {

            const user = await login(form);

            showToast(
                "success",
                `Welcome back, ${user.name}`
            );

        } catch (error) {

            showError("Login failed", error.message);

            setLoading(false);
        }
    };

    return (
        <div className="card auth-card">

            <div className="card-body p-4">

                <div className="text-center mb-4">

                    <i className="fa-solid fa-circle-check auth-logo"></i>

                    <h4 className="mt-2 mb-1">
                        {appConfig.appName}
                    </h4>

                    <p className="text-muted mb-0">
                        Sign in to your account
                    </p>

                </div>

                <form onSubmit={handleSubmit} noValidate>

                    <FormInput
                        label="Email"
                        name="email"
                        type="email"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={handleChange}
                        error={errors.email}
                    />

                    <FormInput
                        label="Password"
                        name="password"
                        type="password"
                        placeholder="Enter your password"
                        value={form.password}
                        onChange={handleChange}
                        error={errors.password}
                    />

                    <button
                        type="submit"
                        className="btn btn-primary w-100"
                        disabled={loading}
                    >

                        {loading && (
                            <span className="spinner-border spinner-border-sm me-2"></span>
                        )}

                        Sign In

                    </button>

                </form>

                <p className="text-center mt-3 mb-0">

                    New here?{" "}

                    <Link to="/register">
                        Create an account
                    </Link>

                </p>

            </div>

        </div>
    );
}

export default LoginPage;