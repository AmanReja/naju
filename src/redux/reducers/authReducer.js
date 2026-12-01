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

const getStoredUser = () => {
  try {
    const stored = localStorage.getItem(USER_KEY);
    if (!stored || stored === "undefined" || stored === "null") return null;
    return JSON.parse(stored);
  } catch {
    return null;
  }
};

const user = getStoredUser();
const mainAdminId = localStorage.getItem(ADMIN_KEY) || null;

const initialState = {
  user,
  mainAdminId,
  isAuthenticated: !!user,
  loading: false,
  error: null,
  successMessage: null,

  // OTP Flow States
  otpSent: false,
  otpMobile: null,
  devOtp: null,
  otpPurpose: null,
  otpRequiredForLogin: false, // True when Step 1 of password login succeeds
};

export default function authReducer(state = initialState, action) {
  switch (action.type) {
    case `${LOGIN}_PENDING`:
    case `${SIGNUP}_PENDING`:
    case `${SEND_OTP}_PENDING`:
    case `${VERIFY_OTP}_PENDING`:
    case `${GET_ME}_PENDING`:
      return { ...state, loading: true, error: null };

    // Step 1 of Login: Password is valid, backend triggered OTP
    case LOGIN_OTP_REQUIRED:
      return {
        ...state,
        loading: false,
        otpRequiredForLogin: true,
        otpSent: true,
        otpMobile: action.payload.mobile,
        devOtp: action.payload.devOtp,
        successMessage: action.payload.message,
        error: null,
      };

    // Generic OTP Sent (via sendOtp action)
    case `${SEND_OTP}_FULFILLED`:
      return {
        ...state,
        loading: false,
        otpSent: true,
        otpMobile: action.payload.mobile,
        devOtp: action.payload.devOtp,
        otpPurpose: action.payload.purpose,
        successMessage: action.payload.message,
        error: null,
      };

    // Full authentication complete
    case `${LOGIN}_FULFILLED`:
    case `${SIGNUP}_FULFILLED`:
    case `${VERIFY_OTP}_FULFILLED`:
    case `${GET_ME}_FULFILLED`:
      return {
        ...state,
        loading: false,
        isAuthenticated: true,
        user: action.payload.user,
        mainAdminId: action.payload.mainAdminId,
        error: null,
        otpSent: false,
        otpRequiredForLogin: false,
        devOtp: null,
      };

    // Rejections
    case `${LOGIN}_REJECTED`:
    case `${SIGNUP}_REJECTED`:
    case `${SEND_OTP}_REJECTED`:
    case `${VERIFY_OTP}_REJECTED`:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    case `${GET_ME}_REJECTED`:
    case `${LOGOUT}_FULFILLED`:
      return {
        ...state,
        user: null,
        mainAdminId: null,
        isAuthenticated: false,
        loading: false,
        error: null,
        successMessage: null,
        otpSent: false,
        otpRequiredForLogin: false,
      };

    case RESET_OTP_STATE:
      return {
        ...state,
        otpSent: false,
        otpMobile: null,
        devOtp: null,
        otpRequiredForLogin: false,
      };

    case CLEAR_AUTH_ERROR:
      return { ...state, error: null };

    case CLEAR_SUCCESS_MESSAGE:
      return { ...state, successMessage: null };

    default:
      return state;
  }
}