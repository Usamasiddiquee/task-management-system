import { useState } from "react";
import Breadcrumb from "../../components/common/Breadcrumb";
import FormInput from "../../components/common/FormInput";
import { RoleBadge } from "../../components/common/StatusBadge";
import useAuth from "../../hooks/useAuth";
import { getRoleInfo } from "../../services/userService";
import { formatDate } from "../../utils/dateFormatter";
import { validateProfile } from "../../utils/validation";
import { showError, showToast } from "../../utils/sweetAlert";

function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const [form, setForm] = useState({ name: user.name, email: user.email });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const roleInfo = getRoleInfo(user.role);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateProfile(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSaving(true);
    try {
      await updateProfile(form);
      showToast("success", "Profile updated");
    } catch (err) {
      showError("Update failed", err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <Breadcrumb title="My Profile" items={[{ label: "Profile" }]} />

      <div className="row g-3">
        {/* User information */}
        <div className="col-lg-4">
          <div className="card h-100">
            <div className="card-body text-center">
              <span className="avatar avatar-lg mb-3">{user.name.charAt(0)}</span>
              <h5 className="mb-1">{user.name}</h5>
              <p className="text-muted mb-2">{user.email}</p>
              <RoleBadge role={user.role} />
              {roleInfo && <p className="small text-muted mt-3 mb-1">{roleInfo.description}</p>}
              <p className="small text-muted mb-0">Member since {formatDate(user.created_at)}</p>
            </div>
          </div>
        </div>

        {/* Edit form */}
        <div className="col-lg-8">
          <div className="card h-100">
            <div className="card-header py-3">
              <h5 className="mb-0">Edit Profile</h5>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit} noValidate>
                <div className="row">
                  <div className="col-md-6">
                    <FormInput label="Full Name" name="name" value={form.name} onChange={handleChange} error={errors.name} />
                  </div>
                  <div className="col-md-6">
                    <FormInput label="Email" name="email" type="email" value={form.email} onChange={handleChange} error={errors.email} />
                  </div>
                  <div className="col-md-6">
                    <FormInput label="Role" name="role" value={user.role} onChange={() => {}} disabled />
                  </div>
                </div>
                <div className="d-flex justify-content-end">
                  <button type="submit" className="btn btn-primary" disabled={saving}>
                    {saving && <span className="spinner-border spinner-border-sm me-2"></span>}
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ProfilePage;
