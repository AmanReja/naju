import Swal from "sweetalert2";
import api from "../../api/axiosInstance";
import {
  LOGIN,
  LOGIN_OTP_REQUIRED,
  SIGNUP,
  SEND_OTP,
  VERIFY_OTP,
  GET_ME,
  LOGOUT,
  RESET_OTP_STATE,
  CLEAR_AUTH_ERROR,
  CLEAR_SUCCESS_MESSAGE,
} from "../types/authTypes";

const USER_KEY = "novastore_user";
const ADMIN_KEY = "novastore_mainAdminId";

// Helper: Save only user profile in localStorage (No token needed, handled via cookie)
const persistUserSession = (user, mainAdminId) => {
  if (user && typeof user === "object") {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  }
  if (mainAdminId) localStorage.setItem(ADMIN_KEY, String(mainAdminId));
};

// Helper: Clear local storage on logout/failure
const clearUserSession = () => {
  localStorage.removeItem(USER_KEY);
  localStorage.removeItem(ADMIN_KEY);
};

// Toast Notification
const Toast = Swal.mixin({
  toast: true,
  position: "top-end",
  showConfirmButton: false,
  timer: 2500,
  timerProgressBar: true,
});

// Centralized Status-Code Error Handler
const handleErrorAlert = (error, defaultTitle = "Failed") => {
  if (error.response) {
    const status = error.response.status;
    const msg = error.response.data?.message;

    switch (status) {
      case 400:
        Swal.fire({
          icon: "warning",
          title: "Invalid Request (400)",
          text: msg || "Please check your inputs and try again.",
          confirmButtonColor: "#4f46e5",
        });
        break;
      case 401:
        Swal.fire({
          icon: "error",
          title: "Authentication Failed (401)",
          text: msg || "Invalid credentials or incorrect/expired OTP.",
          confirmButtonColor: "#4f46e5",
        });
        break;
      case 404:
        Swal.fire({
          icon: "info",
          title: "Account Not Found (404)",
          text: msg || "No user found. Please register first.",
          confirmButtonColor: "#4f46e5",
        });
        break;
      case 409:
        Swal.fire({
          icon: "warning",
          title: "Already Registered (409)",
          text: msg || "Mobile or email is already registered.",
          confirmButtonColor: "#4f46e5",
        });
        break;
      case 429:
        Swal.fire({
          icon: "warning",
          title: "Rate Limit Exceeded (429)",
          text: "Too many attempts. Please wait a minute.",
          confirmButtonColor: "#4f46e5",
        });
        break;
      case 500:
      default:
        Swal.fire({
          icon: "error",
          title: `Server Error (${status})`,
          text: msg || "Something went wrong on the server.",
          confirmButtonColor: "#4f46e5",
        });
        break;
    }
    return msg || `Error ${status}`;
  }

  if (error.request) {
    Swal.fire({
      icon: "error",
      title: "Network Error",
      text: "Unable to connect to the server. Check your internet connection.",
      confirmButtonColor: "#4f46e5",
    });
    return "Network error.";
  }

  Swal.fire({
    icon: "error",
    title: defaultTitle,
    text: error.message || "An unexpected error occurred.",
    confirmButtonColor: "#4f46e5",
  });
  return error.message;
};

// ==========================================
// 1. SEND OTP (For Registration or Login)
// ==========================================
export const sendOtp = (mobile, purpose = "Login",navigate) => async (dispatch) => {
  dispatch({ type: `${SEND_OTP}_PENDING` });

  try {
    const response = await api.post("/auth/send-otp", { mobile, purpose });
    const data = response?.data ?? response;

    dispatch({
      type: `${SEND_OTP}_FULFILLED`,
      payload: {
        mobile: data.mobile,
        message: data.message,
        devOtp: data.devOtp || null,
        purpose,
      },
    });

    Toast.fire({
      icon: "info",
      title: data.message || `OTP sent to +91-${data.mobile}`,
    });

    return { success: true, data };
  } catch (error) {
    const message = handleErrorAlert(error, "Failed to Send OTP");
    dispatch({ type: `${SEND_OTP}_REJECTED`, payload: message });
    return { success: false, error: message };
  }
};

// ==========================================
// 2. DIRECT OTP LOGIN (Calls /auth/verify-otp)
// ==========================================
export const verify = ({ mobile, otp }, navigate) => async (dispatch) => {
  dispatch({ type: `${VERIFY_OTP}_PENDING` });

  try {
    const response = await api.post("/auth/verify-otp", { mobile, otp });
    const data = response?.data ?? response;
    const { user, mainAdminId } = data;

    persistUserSession(user, mainAdminId);

    dispatch({
      type: `${VERIFY_OTP}_FULFILLED`,
      payload: { user, mainAdminId },
    });

    await Swal.fire({
      icon: "success",
      title: "Welcome Back! (200)",
      text: `Hello, ${user?.name || "Shopper"}!`,
      timer: 1500,
      showConfirmButton: false,
    });

    if (navigate) navigate("/home");
    else window.location.href = "/";

    return { success: true, user };
  } catch (error) {
    const message = handleErrorAlert(error, "OTP Login Failed");
    dispatch({ type: `${VERIFY_OTP}_REJECTED`, payload: message });
    return { success: false, error: message };
  }
};

// ==========================================
// 3. REGISTER (Requires Name, Mobile, Password & OTP)
// ==========================================
export const signup = (form, navigate) => async (dispatch) => {
  dispatch({ type: `${SIGNUP}_PENDING` });

  try {
    // Backend strictly verifies OTP before creating the user
    const response = await api.post("/auth/register", {
      name: form.name,
      email: form.email,
      mobile: form.mobile,
      password: form.password,
      otp: form.otp, // Mandatory
    });

    const data = response?.data ?? response;
    const { user, mainAdminId } = data;

    persistUserSession(user, mainAdminId);

    dispatch({
      type: `${SIGNUP}_FULFILLED`,
      payload: { user, mainAdminId },
    });

    await Swal.fire({
      icon: "success",
      title: "Account Created! (201)",
      text: "Registration successful. Welcome to NovaStore!",
      timer: 1800,
      showConfirmButton: false,
    });

    if (navigate) navigate("/");
    else window.location.href = "/";

    return { success: true, user, mainAdminId };
  } catch (error) {
    const message = handleErrorAlert(error, "Signup Failed");
    dispatch({ type: `${SIGNUP}_REJECTED`, payload: message });
    return { success: false, error: message };
  }
};

// ==========================================
// 4. 2-STEP LOGIN (Password + OTP Verification)
// ==========================================
export const login = (form, navigate) => async (dispatch) => {
  dispatch({ type: `${LOGIN}_PENDING` });

  try {
    const response = await api.post("/auth/login", {
      identifier: form.identifier || form.email || form.mobile,
      email: form.email,
      mobile: form.mobile,
      password: form.password,
      otp: form.otp, // Null on Step 1, provided on Step 2
    });

    const data = response?.data ?? response;

    // STEP 1: Password verified, backend automatically sent OTP to mobile
    if (data.otpRequired) {
      dispatch({
        type: LOGIN_OTP_REQUIRED,
        payload: {
          mobile: data.mobile,
          devOtp: data.devOtp || null,
          message: data.message,
        },
      });

      Toast.fire({
        icon: "info",
        title: `OTP sent to +91-${data.mobile}`,
      });

      return { success: true, otpRequired: true, mobile: data.mobile, devOtp: data.devOtp };
    }

    // STEP 2: OTP verified -> Cookie issued by backend
    const { user, mainAdminId } = data;
    persistUserSession(user, mainAdminId);

    dispatch({
      type: `${LOGIN}_FULFILLED`,
      payload: { user, mainAdminId },
    });

    await Swal.fire({
      icon: "success",
      title: "Welcome Back! (200)",
      text: `Hello, ${user?.name || "Shopper"}!`,
      timer: 1500,
      showConfirmButton: false,
    });

    if (navigate) navigate("/");
    else window.location.href = "/";

    return { success: true, user, mainAdminId };
  } catch (error) {
    const message = handleErrorAlert(error, "Login Failed");
    dispatch({ type: `${LOGIN}_REJECTED`, payload: message });
    return { success: false, error: message };
  }
};

// ==========================================
// 5. GET CURRENT USER (/auth/me checks cookie)
// ==========================================
export const getCurrentUser = () => async (dispatch) => {
  dispatch({ type: `${GET_ME}_PENDING` });

  try {
    const response = await api.get("/auth/me");
    const data = response?.data ?? response;

    persistUserSession(data.user, data.mainAdminId);

    dispatch({
      type: `${GET_ME}_FULFILLED`,
      payload: {
        user: data.user,
        mainAdminId: data.mainAdminId,
      },
    });

    return { success: true, user: data.user };
  } catch (error) {
    clearUserSession();
    dispatch({ type: `${GET_ME}_REJECTED`, payload: null });
    return { success: false };
  }
};

// ==========================================
// 6. LOGOUT
// ==========================================
export const logout = (navigate) => async (dispatch) => {
  try {
    await api.post("/auth/logout");
  } catch (err) {
    console.warn("Backend logout error:", err.message);
  } finally {
    clearUserSession();
    dispatch({ type: `${LOGOUT}_FULFILLED` });

    Toast.fire({
      icon: "success",
      title: "Logged out successfully",
    });

    if (navigate) navigate("/login");
  }

  return { success: true };
};

// ==========================================
// 7. CLEANUP
// ==========================================
export const resetOtpState = () => ({ type: RESET_OTP_STATE });
export const clearAuthError = () => ({ type: CLEAR_AUTH_ERROR });
export const clearSuccessMessage = () => ({ type: CLEAR_SUCCESS_MESSAGE });