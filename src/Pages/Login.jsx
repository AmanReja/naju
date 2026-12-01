import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  login,
  sendOtp,
  verify,
  clearAuthError,
  resetOtpState,
} from "../redux/actions/authActions";

// ── 6-Digit OTP Box Component ─────────────────────────────────────────────────
const OtpInput = ({ otp, setOtp }) => {
  const refs = [useRef(), useRef(), useRef(), useRef(), useRef(), useRef()];

  const handleKey = (e, i) => {
    if (e.key === "Backspace") {
      const next = [...otp];
      if (next[i]) {
        next[i] = "";
        setOtp(next);
      } else if (i > 0) {
        next[i - 1] = "";
        setOtp(next);
        refs[i - 1].current?.focus();
      }
      return;
    }
    if (!/^\d$/.test(e.key)) return;
    const next = [...otp];
    next[i] = e.key;
    setOtp(next);
    if (i < 5) refs[i + 1].current?.focus();
  };

  const handlePaste = (e) => {
    const digits = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6)
      .split("");
    if (!digits.length) return;
    const next = [...otp];
    digits.forEach((d, i) => {
      if (i < 6) next[i] = d;
    });
    setOtp(next);
    refs[Math.min(digits.length, 5)].current?.focus();
    e.preventDefault();
  };

  return (
    <div className="flex gap-2 sm:gap-2.5 justify-center">
      {otp.map((val, i) => (
        <input
          key={i}
          ref={refs[i]}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={val}
          onKeyDown={(e) => handleKey(e, i)}
          onPaste={handlePaste}
          onChange={() => {}}
          className={`w-11 h-13 sm:w-12 sm:h-14 text-center text-xl font-black rounded-2xl outline-none transition-all duration-200 border-2
            ${
              val
                ? "border-violet-500 bg-violet-50/70 text-violet-900 shadow-sm shadow-violet-200/50 scale-[1.03]"
                : "border-gray-200 bg-gray-50/70 text-gray-800 hover:border-gray-300"
            }
            focus:border-violet-600 focus:bg-white focus:ring-4 focus:ring-violet-500/15`}
        />
      ))}
    </div>
  );
};

export default function Login({ onSwitchToSignup }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Redux Auth State
  const {
    loading,
    error,
    otpSent,
    devOtp,
    otpMobile,
    otpRequiredForLogin,
  } = useSelector((state) => state.auth);

  // Tab Mode: 'password' | 'otp'
  const [loginMode, setLoginMode] = useState("password");

  // Password Login State
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [passwordOtp, setPasswordOtp] = useState(["", "", "", "", "", ""]);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  // Quick OTP Login State
  const [mobile, setMobile] = useState("");
  const [directOtp, setDirectOtp] = useState(["", "", "", "", "", ""]);

  const [clientError, setClientError] = useState("");
  const [timer, setTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);

  // Cleanup on unmount or tab switch
  useEffect(() => {
    return () => {
      dispatch(clearAuthError());
      dispatch(resetOtpState());
    };
  }, [dispatch, loginMode]);

  // Resend Countdown Timer
  useEffect(() => {
    if (!otpSent && !otpRequiredForLogin) return;
    setTimer(30);
    setCanResend(false);
    const id = setInterval(() => {
      setTimer((t) => {
        if (t <= 1) {
          clearInterval(id);
          setCanResend(true);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [otpSent, otpRequiredForLogin]);

  const handleModeChange = (mode) => {
    setLoginMode(mode);
    setClientError("");
    setPasswordOtp(["", "", "", "", "", ""]);
    setDirectOtp(["", "", "", "", "", ""]);
    dispatch(clearAuthError());
    dispatch(resetOtpState());
  };

  // ==========================================
  // HANDLERS: PASSWORD LOGIN (2 STEPS)
  // ==========================================
  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    setClientError("");

    if (!identifier.trim()) {
      setClientError("Please enter your email or mobile number.");
      return;
    }
    if (!password) {
      setClientError("Please enter your password.");
      return;
    }

    dispatch(login({ identifier: identifier.trim(), password }));
  };

  const handlePasswordOtpSubmit = (e) => {
    e.preventDefault();
    setClientError("");

    const otpStr = passwordOtp.join("");
    if (otpStr.length < 6) {
      setClientError("Please enter the 6-digit OTP.");
      return;
    }

    dispatch(
      login(
        {
          identifier: identifier.trim(),
          password,
          otp: otpStr,
        },
        navigate
      )
    );
  };

  // ==========================================
  // HANDLERS: QUICK OTP LOGIN
  // ==========================================
  const handleSendDirectOtp = (e) => {
    e.preventDefault();
    setClientError("");

    const cleanMobile = mobile.replace(/\D/g, "").slice(0, 10);
    if (cleanMobile.length !== 10) {
      setClientError("Please enter a valid 10-digit mobile number.");
      return;
    }

    dispatch(sendOtp(cleanMobile, "Login"));
  };

  const handleVerifyDirectOtp = (e) => {
    e.preventDefault();
    setClientError("");

    const otpStr = directOtp.join("");
    if (otpStr.length < 6) {
      setClientError("Please enter the 6-digit OTP.");
      return;
    }

    const cleanMobile = mobile.replace(/\D/g, "").slice(0, 10);
    dispatch(verify({ mobile: cleanMobile, otp: otpStr }, navigate));
  };

  const displayError = clientError || error;
  const isPasswordOtpFilled = passwordOtp.join("").length === 6;
  const isDirectOtpFilled = directOtp.join("").length === 6;

  return (
    <div
      className="min-h-screen w-full flex flex-col lg:flex-row bg-[#fbfaff]"
      style={{ fontFamily: "'DM Sans', system-ui, -apple-system, sans-serif" }}
    >
      {/* ── Left Hero Panel (NajuMagic Academy Theme) ── */}
      <div
        className="relative lg:w-[48%] xl:w-[45%] flex flex-col justify-between overflow-hidden
                   bg-[#060411] px-8 py-10 sm:px-14 sm:py-14 lg:py-16
                   min-h-[300px] lg:min-h-screen"
      >
        {/* Ambient Aurora Glows */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div
            className="absolute -top-32 -left-28 w-[540px] h-[540px] rounded-full opacity-35 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, #7c3aed 0%, #4338ca 40%, transparent 70%)",
            }}
          />
          <div
            className="absolute -bottom-24 -right-24 w-[460px] h-[460px] rounded-full opacity-30 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, #d946ef 0%, #7e22ce 40%, transparent 70%)",
            }}
          />
          <div
            className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[340px] h-[340px] rounded-full opacity-20 blur-2xl"
            style={{
              background:
                "radial-gradient(circle, #38bdf8 0%, transparent 65%)",
            }}
          />
          {/* Starlight Grid Pattern */}
          <div
            className="absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage:
                "radial-gradient(circle, #ffffff 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />
        </div>

        {/* Brand Header */}
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative group">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-violet-600 via-fuchsia-600 to-indigo-600 opacity-75 blur-sm group-hover:opacity-100 transition duration-300" />
              <div className="relative w-11 h-11 rounded-xl bg-[#0e0a24] border border-white/10 flex items-center justify-center text-white font-black text-lg shadow-xl">
                <span className="bg-gradient-to-tr from-violet-400 via-fuchsia-300 to-amber-200 bg-clip-text text-transparent">
                  ✦
                </span>
              </div>
            </div>
            <div>
              <span className="text-white text-lg font-black tracking-tight block leading-none">
                NajuMagic
              </span>
              <span className="text-[10px] uppercase font-bold tracking-widest text-violet-400/90 block mt-1">
                Student Portal
              </span>
            </div>
          </div>

          <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-violet-500/20 bg-violet-500/10 text-[11px] font-semibold text-violet-300">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Portal Active
          </span>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 flex flex-col gap-6 my-auto py-10 lg:py-4">
          <div className="inline-flex items-center gap-2 w-fit px-3.5 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 backdrop-blur-md">
            <span className="text-amber-300 text-xs">✨</span>
            <span className="text-purple-200 text-xs font-semibold tracking-wide">
              Welcome Back Apprentice
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-black text-white leading-[1.12] tracking-tight">
            Resume Your
            <br />
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-amber-300 bg-clip-text text-transparent">
              Magical Journey.
            </span>
          </h1>

          <p className="text-gray-300/90 text-sm sm:text-[15px] leading-relaxed max-w-md">
            Sign in to access your enrolled masterclasses, live practice sessions,
            downloadable secret notes, and mentor feedback.
          </p>

          {/* Features Highlights */}
          <div className="flex flex-col gap-3.5 mt-1 bg-white/[0.03] border border-white/5 rounded-2xl p-4 backdrop-blur-md">
            {[
              {
                title: "Two-Factor Protected",
                desc: "Bank-grade OTP verification safeguarding your account",
              },
              {
                title: "Seamless Course Sync",
                desc: "Resume your lessons right where you paused",
              },
              {
                title: "Direct Mentor Access",
                desc: "Ask questions and submit videos for review",
              },
            ].map(({ title, desc }, i) => (
              <div key={i} className="flex items-start gap-3.5">
                <div className="w-6 h-6 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white flex items-center justify-center text-[10px] font-black flex-shrink-0 mt-0.5 shadow-md shadow-fuchsia-500/20">
                  ✓
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-semibold text-white leading-tight">
                    {title}
                  </p>
                  <p className="text-[11px] text-gray-400 mt-0.5">{desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Student Community Proof Card */}
          <div className="flex items-center justify-between p-3.5 rounded-2xl border border-white/10 bg-gradient-to-r from-white/[0.05] to-transparent backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {["#a855f7", "#ec4899", "#3b82f6", "#10b981"].map((bg, i) => (
                  <div
                    key={i}
                    style={{ backgroundColor: bg }}
                    className="w-7 h-7 rounded-full border-2 border-[#09061a] flex items-center justify-center text-[9px] font-bold text-white shadow-sm"
                  >
                    {["A", "R", "S", "M"][i]}
                  </div>
                ))}
              </div>
              <div>
                <p className="text-white text-xs font-bold leading-tight">
                  12,500+ Active Students
                </p>
                <p className="text-[11px] text-amber-300/90 font-medium">
                  ★★★★★ <span className="text-gray-300">4.9 / 5 Rating</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="relative z-10 grid grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-md overflow-hidden text-center">
          {[
            { val: "Certified", sub: "Curriculum" },
            { val: "Lifetime", sub: "Portal Access" },
            { val: "Live Mentors", sub: "24/7 Guidance" },
          ].map(({ val, sub }) => (
            <div key={sub} className="py-3 px-2">
              <p className="text-white text-xs sm:text-sm font-extrabold tracking-tight">
                {val}
              </p>
              <p className="text-[10px] text-gray-400 mt-0.5">{sub}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Right Action Card Panel ── */}
      <div className="lg:w-[52%] xl:w-[55%] flex items-center justify-center px-5 py-12 sm:px-10 lg:px-14">
        <div className="w-full max-w-[420px]">
          <div className="bg-white rounded-[28px] border border-violet-100 shadow-2xl shadow-violet-900/10 p-6 sm:p-9 relative overflow-hidden">
            
            {/* Top Accent Gradient Line */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-violet-600 via-fuchsia-500 to-indigo-600" />

            {/* Header */}
            <div className="mb-6">
              <span className="text-[11px] font-bold uppercase tracking-wider text-violet-600 bg-violet-50 px-2.5 py-1 rounded-md">
                Student Login
              </span>
              <h2 className="text-2xl font-black text-gray-900 tracking-tight mt-2.5">
                Sign in to NajuMagic
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                Choose your preferred authentication mode below
              </p>
            </div>

            {/* Mode Switcher Tabs */}
            <div className="flex bg-gray-100/80 p-1 rounded-2xl mb-6">
              <button
                type="button"
                onClick={() => handleModeChange("password")}
                className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition-all duration-200 cursor-pointer ${
                  loginMode === "password"
                    ? "bg-white text-violet-950 shadow-sm shadow-gray-200"
                    : "text-gray-500 hover:text-gray-800"
                }`}
              >
                Password Login
              </button>
              <button
                type="button"
                onClick={() => handleModeChange("otp")}
                className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition-all duration-200 cursor-pointer ${
                  loginMode === "otp"
                    ? "bg-white text-violet-950 shadow-sm shadow-gray-200"
                    : "text-gray-500 hover:text-gray-800"
                }`}
              >
                Quick Mobile OTP
              </button>
            </div>

            {/* ERROR ALERT */}
            {displayError && (
              <div className="mb-5 p-3.5 bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm rounded-2xl flex items-center gap-2">
                <span className="text-red-500 font-bold">✕</span>
                <span>{displayError}</span>
              </div>
            )}

            {/* DEV OTP CHIP */}
            {devOtp && (
              <div className="mb-4 px-3 py-2 rounded-xl bg-amber-50 border border-amber-200/80 flex items-center justify-between">
                <span className="text-xs text-amber-800 font-medium">
                  Dev Code: <strong className="font-mono font-bold tracking-widest">{devOtp}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const otpArr = String(devOtp).split("").slice(0, 6);
                    if (loginMode === "password") setPasswordOtp(otpArr);
                    else setDirectOtp(otpArr);
                  }}
                  className="text-xs font-bold text-amber-900 underline cursor-pointer hover:text-amber-950"
                >
                  Fill
                </button>
              </div>
            )}

            {/* ==================================================== */}
            {/* METHOD 1: PASSWORD LOGIN WITH 2-STEP OTP CHALLENGE   */}
            {/* ==================================================== */}
            {loginMode === "password" && (
              <>
                {!otpRequiredForLogin ? (
                  // Step 1: Credentials Form
                  <form onSubmit={handlePasswordSubmit} className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-gray-600 uppercase tracking-wider block">
                        Email or Mobile Number <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={identifier}
                        onChange={(e) => setIdentifier(e.target.value)}
                        placeholder="student@example.com or 9876543210"
                        className="w-full h-11 px-4 text-sm font-semibold border-2 border-gray-200 rounded-2xl bg-gray-50/60
                                   focus:bg-white focus:border-violet-600 focus:ring-4 focus:ring-violet-500/10
                                   outline-none transition-all text-gray-900 placeholder:text-gray-400"
                        autoFocus
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-gray-600 uppercase tracking-wider block">
                        Password <span className="text-rose-500">*</span>
                      </label>
                      <div className="relative">
                        <input
                          type={showPassword ? "text" : "password"}
                          required
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="••••••••"
                          className="w-full h-11 pl-4 pr-12 text-sm font-semibold border-2 border-gray-200 rounded-2xl bg-gray-50/60
                                     focus:bg-white focus:border-violet-600 focus:ring-4 focus:ring-violet-500/10
                                     outline-none transition-all text-gray-900 placeholder:text-gray-400"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-violet-600 text-xs font-bold cursor-pointer"
                        >
                          {showPassword ? "Hide" : "Show"}
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs pt-1">
                      <label className="flex items-center gap-2 cursor-pointer text-gray-600 font-medium">
                        <input
                          type="checkbox"
                          checked={rememberMe}
                          onChange={(e) => setRememberMe(e.target.checked)}
                          className="w-4 h-4 text-violet-600 border-gray-300 rounded focus:ring-violet-500 cursor-pointer"
                        />
                        Remember me
                      </label>

                      <a href="#" className="font-bold text-violet-700 hover:text-violet-900 hover:underline">
                        Forgot password?
                      </a>
                    </div>

                    <button
                      type="submit"
                      disabled={loading || !identifier.trim() || !password}
                      className="w-full h-12 rounded-2xl font-bold text-sm text-white flex items-center justify-center gap-2
                                 shadow-lg shadow-violet-500/25 bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 
                                 hover:from-violet-500 hover:to-fuchsia-500 active:scale-[0.98] transition-all duration-200
                                 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                    >
                      {loading ? (
                        <span className="inline-flex items-center gap-2">
                          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Verifying...
                        </span>
                      ) : (
                        <>
                          <span>Continue to OTP</span>
                          <span>→</span>
                        </>
                      )}
                    </button>
                  </form>
                ) : (
                  // Step 2: 2-Factor OTP Challenge
                  <form onSubmit={handlePasswordOtpSubmit} className="space-y-6">
                    <div className="text-center">
                      <p className="text-xs text-gray-500">
                        Security passkey sent to registered mobile:
                      </p>
                      <strong className="text-sm text-gray-900 font-bold block mt-0.5">
                        +91 {otpMobile?.slice(-10)}
                      </strong>
                    </div>

                    <div className="space-y-3">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block text-center">
                        Enter 6-Digit Code
                      </label>
                      <OtpInput otp={passwordOtp} setOtp={setPasswordOtp} />
                    </div>

                    <div className="text-center">
                      {canResend ? (
                        <button
                          type="button"
                          onClick={handlePasswordSubmit}
                          className="text-xs font-bold text-violet-700 hover:text-violet-900 underline cursor-pointer"
                        >
                          Resend Code
                        </button>
                      ) : (
                        <span className="text-xs font-medium text-gray-400">
                          Resend code in <strong className="text-gray-700 font-bold font-mono">{timer}s</strong>
                        </span>
                      )}
                    </div>

                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={() => dispatch(resetOtpState())}
                        className="w-1/3 h-12 rounded-2xl border-2 border-gray-200 bg-white text-xs font-bold text-gray-700 
                                   hover:bg-gray-50 hover:border-gray-300 transition-all cursor-pointer"
                      >
                        ← Back
                      </button>

                      <button
                        type="submit"
                        disabled={!isPasswordOtpFilled || loading}
                        className="w-2/3 h-12 rounded-2xl font-bold text-sm text-white flex items-center justify-center gap-2
                                   bg-gradient-to-r from-violet-600 via-fuchsia-600 to-indigo-600 
                                   hover:from-violet-500 hover:to-indigo-500 shadow-lg shadow-violet-500/25 
                                   active:scale-[0.98] transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                      >
                        {loading ? (
                          <span className="inline-flex items-center gap-2">
                            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Signing in...
                          </span>
                        ) : (
                          <span>Complete Sign In ✦</span>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </>
            )}

            {/* ==================================================== */}
            {/* METHOD 2: DIRECT QUICK OTP LOGIN VIA MSG91           */}
            {/* ==================================================== */}
            {loginMode === "otp" && (
              <>
                {!otpSent ? (
                  // Step A: Mobile Number Form
                  <form onSubmit={handleSendDirectOtp} className="space-y-5">
                    <div className="space-y-2">
                      <label className="text-[11px] font-bold text-gray-600 uppercase tracking-wider block">
                        Registered Student Mobile <span className="text-rose-500">*</span>
                      </label>
                      <div className="flex border-2 border-gray-200 rounded-2xl overflow-hidden bg-gray-50/60 focus-within:border-violet-600 focus-within:ring-4 focus-within:ring-violet-500/10 focus-within:bg-white transition-all duration-200">
                        <div className="flex items-center gap-1.5 px-3.5 border-r border-gray-200 bg-white/90">
                          <span className="text-base">🇮🇳</span>
                          <span className="text-xs font-bold text-gray-700">+91</span>
                        </div>
                        <input
                          type="tel"
                          required
                          value={mobile}
                          onChange={(e) =>
                            setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))
                          }
                          placeholder="98765 43210"
                          className="flex-1 h-12 px-3.5 text-sm font-semibold outline-none bg-transparent text-gray-900 placeholder:text-gray-400"
                          autoFocus
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={mobile.length < 10 || loading}
                      className="w-full h-12 rounded-2xl font-bold text-sm text-white flex items-center justify-center gap-2
                                 shadow-lg shadow-violet-500/25 bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 
                                 hover:from-violet-500 hover:to-fuchsia-500 active:scale-[0.98] transition-all duration-200
                                 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                    >
                      {loading ? (
                        <span className="inline-flex items-center gap-2">
                          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Sending Code...
                        </span>
                      ) : (
                        <>
                          <span>Send Quick Passkey</span>
                          <span>→</span>
                        </>
                      )}
                    </button>
                  </form>
                ) : (
                  // Step B: Enter Direct OTP Form
                  <form onSubmit={handleVerifyDirectOtp} className="space-y-6">
                    <div className="text-center">
                      <p className="text-xs text-gray-500">
                        Quick code sent to:
                      </p>
                      <strong className="text-sm text-gray-900 font-bold block mt-0.5">
                        +91 {mobile}
                      </strong>
                    </div>

                    <div className="space-y-3">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block text-center">
                        Enter 6-Digit OTP
                      </label>
                      <OtpInput otp={directOtp} setOtp={setDirectOtp} />
                    </div>

                    <div className="text-center">
                      {canResend ? (
                        <button
                          type="button"
                          onClick={handleSendDirectOtp}
                          className="text-xs font-bold text-violet-700 hover:text-violet-900 underline cursor-pointer"
                        >
                          Resend Code
                        </button>
                      ) : (
                        <span className="text-xs font-medium text-gray-400">
                          Resend code in <strong className="text-gray-700 font-bold font-mono">{timer}s</strong>
                        </span>
                      )}
                    </div>

                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={() => dispatch(resetOtpState())}
                        className="w-1/3 h-12 rounded-2xl border-2 border-gray-200 bg-white text-xs font-bold text-gray-700 
                                   hover:bg-gray-50 hover:border-gray-300 transition-all cursor-pointer"
                      >
                        ← Back
                      </button>

                      <button
                        type="submit"
                        disabled={!isDirectOtpFilled || loading}
                        className="w-2/3 h-12 rounded-2xl font-bold text-sm text-white flex items-center justify-center gap-2
                                   bg-gradient-to-r from-violet-600 via-fuchsia-600 to-indigo-600 
                                   hover:from-violet-500 hover:to-indigo-500 shadow-lg shadow-violet-500/25 
                                   active:scale-[0.98] transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                      >
                        {loading ? (
                          <span className="inline-flex items-center gap-2">
                            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Verifying...
                          </span>
                        ) : (
                          <span>Verify & Sign In ✦</span>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </>
            )}

            {/* Switch to Sign Up */}
            <p className="text-center text-xs text-gray-500 mt-6 pt-4 border-t border-gray-100">
              Not yet enrolled at NajuMagic?{" "}
              <button
                type="button"
                onClick={() => {
                  if (onSwitchToSignup) onSwitchToSignup();
                  else navigate("/signup");
                }}
                className="text-violet-700 hover:text-violet-900 font-extrabold hover:underline cursor-pointer"
              >
                Enroll as Student
              </button>
            </p>
          </div>

          <p className="text-center text-xs text-gray-400 mt-5">
            © {new Date().getFullYear()} NajuMagic Academy. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}