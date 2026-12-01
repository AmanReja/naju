import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { sendOtp, signup } from "../redux/actions/authActions";

// ── Mobile OTP Input (6-digit) ────────────────────────────────────────────────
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

// ── Progress Steps Config ───────────────────────────────────────────────────
const STEPS = [
  { id: 1, label: "Mobile" },
  { id: 2, label: "Profile" },
  { id: 3, label: "Verify" },
];

const SignUp = () => {
  const [step, setStep] = useState(1);
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [timer, setTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Redux Auth State
  const { loading, devOtp } = useSelector((state) => state.auth);

  // Countdown timer for Mobile OTP Verification (Step 3)
  useEffect(() => {
    if (step !== 3) return;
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
  }, [step]);

  // Step 1: Send Mobile OTP
  const handleSendOtp = async (e) => {
    e.preventDefault();
    const cleanMobile = mobile.replace(/\D/g, "").slice(0, 10);
    if (cleanMobile.length < 10) return;

    const result = await dispatch(sendOtp(cleanMobile, "Registration"));
    if (result?.success) {
      setStep(2);
    }
  };

  // Step 2: Save Student Profile and advance to OTP
  const handleProfileSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setStep(3);
  };

  // Step 3: Verify OTP & Register
  const handleVerifyOtp = (e) => {
    e.preventDefault();
    const mobileOtpStr = otp.join("");
    if (mobileOtpStr.length < 6) return;

    const userdata = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      mobile: mobile.replace(/\D/g, "").slice(0, 10),
      password: password,
      otp: mobileOtpStr,
    };

    dispatch(signup(userdata, navigate));
  };

  // Resend OTP Handler
  const handleResendMobileOtp = async () => {
    if (!canResend) return;
    setOtp(["", "", "", "", "", ""]);
    setTimer(30);
    setCanResend(false);
    await dispatch(sendOtp(mobile, "Registration"));
  };

  const mobileOtpFilled = otp.join("").length === 6;

  return (
    <div
      className="min-h-screen w-full flex flex-col lg:flex-row bg-[#fbfaff]"
      style={{ fontFamily: "'DM Sans', system-ui, -apple-system, sans-serif" }}
    >
      {/* ── Left Hero Panel (NajuMagic Academy Mystical Theme) ── */}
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
          {/* Subtle Starlight Grid Pattern */}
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
                Academy Portal
              </span>
            </div>
          </div>

          <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-violet-500/20 bg-violet-500/10 text-[11px] font-semibold text-violet-300">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            Admissions Open
          </span>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 flex flex-col gap-6 my-auto py-10 lg:py-4">
          <div className="inline-flex items-center gap-2 w-fit px-3.5 py-1.5 rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 backdrop-blur-md">
            <span className="text-amber-300 text-xs">✨</span>
            <span className="text-fuchsia-200 text-xs font-semibold tracking-wide">
              Step Into The Extraordinary
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-black text-white leading-[1.12] tracking-tight">
            Master the Craft.
            <br />
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-amber-300 bg-clip-text text-transparent">
              Ignite Your Magic.
            </span>
          </h1>

          <p className="text-gray-300/90 text-sm sm:text-[15px] leading-relaxed max-w-md">
            Enroll with your phone number to access elite illusion masterclasses,
            exclusive student workshops, and step-by-step mentor guidance.
          </p>

          {/* Stepper Timeline Overview */}
          <div className="flex flex-col gap-3.5 mt-1 bg-white/[0.03] border border-white/5 rounded-2xl p-4 backdrop-blur-md">
            {[
              {
                n: 1,
                title: "Mobile Verification",
                desc: "Instant 6-digit SMS code delivery",
              },
              {
                n: 2,
                title: "Student Profile",
                desc: "Choose your academy name & secure key",
              },
              {
                n: 3,
                title: "Enter The Academy",
                desc: "Immediate unlock of learning materials",
              },
            ].map(({ n, title, desc }) => (
              <div
                key={n}
                className={`flex items-start gap-3.5 transition-all duration-300 ${
                  step >= n ? "opacity-100" : "opacity-35"
                }`}
              >
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black flex-shrink-0 mt-0.5 transition-all duration-300
                  ${
                    step > n
                      ? "bg-gradient-to-r from-emerald-500 to-teal-400 text-white shadow-md shadow-emerald-500/30"
                      : step === n
                      ? "bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white shadow-md shadow-fuchsia-500/30 ring-2 ring-violet-400/30 scale-110"
                      : "bg-white/10 text-gray-400 border border-white/5"
                  }`}
                >
                  {step > n ? "✓" : n}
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
            
            {/* Top Accent Gradient Bar */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-violet-600 via-fuchsia-500 to-indigo-600" />

            {/* Stepper Interactive Capsule */}
            <div className="flex items-center justify-between mb-8 pb-5 border-b border-gray-100">
              {STEPS.map((s, idx) => (
                <React.Fragment key={s.id}>
                  <div
                    onClick={() => {
                      if (s.id < step) setStep(s.id);
                    }}
                    className={`flex items-center gap-2 cursor-pointer group ${
                      s.id > step ? "pointer-events-none opacity-40" : ""
                    }`}
                  >
                    <div
                      className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-black transition-all duration-200
                        ${
                          step > s.id
                            ? "bg-emerald-500 text-white shadow-sm shadow-emerald-300"
                            : step === s.id
                            ? "bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-md shadow-violet-300 scale-105"
                            : "bg-gray-100 text-gray-400"
                        }
                      `}
                    >
                      {step > s.id ? "✓" : s.id}
                    </div>
                    <span
                      className={`text-xs font-bold tracking-tight ${
                        step === s.id
                          ? "text-violet-950 font-extrabold"
                          : step > s.id
                          ? "text-emerald-700"
                          : "text-gray-400"
                      }`}
                    >
                      {s.label}
                    </span>
                  </div>
                  {idx < STEPS.length - 1 && (
                    <div
                      className={`flex-1 h-0.5 mx-2 rounded-full transition-all duration-300 ${
                        step > s.id ? "bg-emerald-400" : "bg-gray-100"
                      }`}
                    />
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* ── STEP 1: Mobile ── */}
            {step === 1 && (
              <>
                <div className="mb-6">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-violet-600 bg-violet-50 px-2.5 py-1 rounded-md">
                    Step 1 of 3
                  </span>
                  <h2 className="text-2xl font-black text-gray-900 tracking-tight mt-2.5">
                    Start Your Enrollment
                  </h2>
                  <p className="text-xs sm:text-sm text-gray-500 mt-1">
                    Enter your active WhatsApp or mobile number to receive your passkey.
                  </p>
                </div>

                <form onSubmit={handleSendOtp} className="space-y-5">
                  <div className="space-y-2">
                    <label className="text-[11px] font-bold text-gray-600 uppercase tracking-wider block">
                      Student Mobile Number <span className="text-rose-500">*</span>
                    </label>

                    <div className="flex border-2 border-gray-200 rounded-2xl overflow-hidden bg-gray-50/60 focus-within:border-violet-600 focus-within:ring-4 focus-within:ring-violet-500/10 focus-within:bg-white transition-all duration-200">
                      <div className="flex items-center gap-1.5 px-3.5 border-r border-gray-200 bg-white/90">
                        <span className="text-base">🇮🇳</span>
                        <span className="text-xs font-bold text-gray-700">+91</span>
                      </div>
                      <input
                        type="tel"
                        value={mobile}
                        onChange={(e) =>
                          setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))
                        }
                        placeholder="98765 43210"
                        className="flex-1 h-12 px-3.5 text-sm font-semibold outline-none bg-transparent text-gray-900 placeholder:text-gray-400"
                        required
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
                        Dispatches OTP...
                      </span>
                    ) : (
                      <>
                        <span>Send 6-Digit Passkey</span>
                        <span>→</span>
                      </>
                    )}
                  </button>

                  <div className="text-center pt-2">
                    <p className="text-xs text-gray-500">
                      Already registered at NajuMagic?{" "}
                      <button
                        type="button"
                        onClick={() => navigate("/login")}
                        className="text-violet-700 hover:text-violet-900 font-extrabold hover:underline cursor-pointer ml-1"
                      >
                        Sign in here
                      </button>
                    </p>
                  </div>
                </form>
              </>
            )}

            {/* ── STEP 2: Profile (Name + Email + Password) ── */}
            {step === 2 && (
              <>
                <div className="mb-6">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md">
                    Step 2 of 3
                  </span>
                  <h2 className="text-2xl font-black text-gray-900 tracking-tight mt-2.5">
                    Student Information
                  </h2>
                  <p className="text-xs sm:text-sm text-gray-500 mt-1">
                    Set up your academy portal identity and password.
                  </p>
                </div>

                <form onSubmit={handleProfileSubmit} className="space-y-4">
                  {/* Full Name */}
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-gray-600 uppercase tracking-wider block">
                      Full Student Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Ayesha Sharma"
                      className="w-full h-11 px-4 text-sm font-semibold border-2 border-gray-200 rounded-2xl bg-gray-50/60
                                 focus:bg-white focus:border-violet-600 focus:ring-4 focus:ring-violet-500/10
                                 outline-none transition-all text-gray-900 placeholder:text-gray-400"
                      required
                      autoFocus
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-gray-600 uppercase tracking-wider block">
                      Student Email Address <span className="text-gray-400 text-[10px]">(Optional)</span>
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="student@example.com"
                      className="w-full h-11 px-4 text-sm font-semibold border-2 border-gray-200 rounded-2xl bg-gray-50/60
                                 focus:bg-white focus:border-violet-600 focus:ring-4 focus:ring-violet-500/10
                                 outline-none transition-all text-gray-900 placeholder:text-gray-400"
                    />
                  </div>

                  {/* Password */}
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-gray-600 uppercase tracking-wider block">
                      Portal Password <span className="text-gray-400 text-[10px]">(Min 6 chars)</span>
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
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

                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="w-1/3 h-12 rounded-2xl border-2 border-gray-200 bg-white text-xs font-bold text-gray-700 
                                 hover:bg-gray-50 hover:border-gray-300 transition-all cursor-pointer"
                    >
                      ← Back
                    </button>

                    <button
                      type="submit"
                      disabled={!name.trim()}
                      className="w-2/3 h-12 rounded-2xl font-bold text-sm text-white flex items-center justify-center gap-2
                                 bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400
                                 shadow-md shadow-emerald-500/20 active:scale-[0.98] transition-all disabled:opacity-40 
                                 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <span>Continue</span>
                      <span>→</span>
                    </button>
                  </div>

                  <p className="text-center text-xs text-gray-400 pt-1">
                    Have an account?{" "}
                    <button
                      type="button"
                      onClick={() => navigate("/login")}
                      className="text-violet-700 hover:text-violet-900 font-bold hover:underline"
                    >
                      Log in
                    </button>
                  </p>
                </form>
              </>
            )}

            {/* ── STEP 3: Mobile OTP Verification ── */}
            {step === 3 && (
              <>
                <div className="mb-6">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-fuchsia-600 bg-fuchsia-50 px-2.5 py-1 rounded-md">
                    Step 3 of 3
                  </span>
                  <h2 className="text-2xl font-black text-gray-900 tracking-tight mt-2.5">
                    Confirm OTP Passkey
                  </h2>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-gray-500">
                      Dispatched to: <strong className="text-gray-900 font-bold">+91 {mobile}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="text-violet-600 hover:text-violet-800 text-xs font-bold underline cursor-pointer"
                    >
                      Edit
                    </button>
                  </div>
                </div>

                {/* Dev OTP Chip (for quick testing) */}
                {devOtp && (
                  <div className="mb-4 px-3 py-2 rounded-xl bg-amber-50 border border-amber-200/80 flex items-center justify-between">
                    <span className="text-xs text-amber-800 font-medium">
                      Dev Code: <strong className="font-mono font-bold tracking-widest">{devOtp}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => setOtp(String(devOtp).split("").slice(0, 6))}
                      className="text-xs font-bold text-amber-900 underline cursor-pointer hover:text-amber-950"
                    >
                      Fill
                    </button>
                  </div>
                )}

                <form onSubmit={handleVerifyOtp} className="space-y-6">
                  <div className="space-y-3">
                    <OtpInput otp={otp} setOtp={setOtp} />
                  </div>

                  {/* Resend Cooldown */}
                  <div className="text-center">
                    {canResend ? (
                      <button
                        type="button"
                        onClick={handleResendMobileOtp}
                        className="text-xs font-bold text-violet-700 hover:text-violet-900 underline cursor-pointer"
                      >
                        Resend New OTP Code
                      </button>
                    ) : (
                      <span className="text-xs font-medium text-gray-400">
                        Resend code in{" "}
                        <strong className="text-gray-700 font-bold font-mono">{timer}s</strong>
                      </span>
                    )}
                  </div>

                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="w-1/3 h-12 rounded-2xl border-2 border-gray-200 bg-white text-xs font-bold text-gray-700 
                                 hover:bg-gray-50 hover:border-gray-300 transition-all cursor-pointer"
                    >
                      ← Back
                    </button>

                    <button
                      type="submit"
                      disabled={!mobileOtpFilled || loading}
                      className="w-2/3 h-12 rounded-2xl font-bold text-sm text-white flex items-center justify-center gap-2
                                 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-indigo-600 
                                 hover:from-violet-500 hover:to-indigo-500 shadow-lg shadow-violet-500/25 
                                 active:scale-[0.98] transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                    >
                      {loading ? (
                        <span className="inline-flex items-center gap-2">
                          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Enrolling...
                        </span>
                      ) : (
                        <span>Complete Enrollment ✦</span>
                      )}
                    </button>
                  </div>
                </form>
              </>
            )}

            {/* Footer Notice */}
            <p className="text-center text-[11px] text-gray-400 mt-6 pt-4 border-t border-gray-100">
              By joining, you agree to NajuMagic's Terms & Student Code.
            </p>
          </div>

          <p className="text-center text-xs text-gray-400 mt-5">
            © {new Date().getFullYear()} NajuMagic Academy. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUp;