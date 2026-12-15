import Swal from "sweetalert2";

// All SweetAlert2 settings live here. Pages only call the functions below.
// Styling is in assets/css/sweetalert.css (class names: swal-popup, swal-title, swal-toast).
const baseClasses = {
  popup: "swal-popup",
  title: "swal-title",
  cancelButton: "btn btn-outline-secondary mx-1",
};

const Alert = Swal.mixin({
  buttonsStyling: false,
  customClass: { ...baseClasses, confirmButton: "btn btn-primary mx-1" },
});

const DangerAlert = Swal.mixin({
  buttonsStyling: false,
  customClass: { ...baseClasses, confirmButton: "btn btn-danger mx-1" },
});

const Toast = Swal.mixin({
  toast: true,
  position: "top-end",
  showConfirmButton: false,
  timer: 3000,
  timerProgressBar: true,
  customClass: { popup: "swal-toast" },
});

export const showSuccess = (title, text = "") => Alert.fire({ icon: "success", title, text });

export const showError = (title, text = "") => Alert.fire({ icon: "error", title, text });

export const showWarning = (title, text = "") => Alert.fire({ icon: "warning", title, text });

// Returns true if the user clicked "Yes, delete it"
export const confirmDelete = async (itemName = "this item") => {
  const result = await DangerAlert.fire({
    icon: "warning",
    title: "Delete task?",
    text: `"${itemName}" will be removed permanently.`,
    showCancelButton: true,
    confirmButtonText: "Yes, delete it",
    cancelButtonText: "Cancel",
    reverseButtons: true,
  });
  return result.isConfirmed;
};

// Returns true if the user clicked "Logout"
export const confirmLogout = async () => {
  const result = await Alert.fire({
    icon: "question",
    title: "Log out?",
    text: "You will need to sign in again.",
    showCancelButton: true,
    confirmButtonText: "Logout",
    cancelButtonText: "Stay",
    reverseButtons: true,
  });
  return result.isConfirmed;
};

// icon: "success" | "error" | "warning" | "info"
export const showToast = (icon, title) => Toast.fire({ icon, title });
