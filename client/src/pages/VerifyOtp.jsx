import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate, Navigate } from "react-router-dom";
import { toast } from "react-toastify";
import { verifyOtp, resendOtp } from "../features/auth/authSlice";

const RESEND_WAIT = 30; // seconds

const VerifyOtp = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { loading } = useSelector((state) => state.auth);
  const [code, setCode] = useState("");
  const [secondsLeft, setSecondsLeft] = useState(RESEND_WAIT);
  const [resending, setResending] = useState(false);
  const email = location.state?.email;

  useEffect(() => {
    if (secondsLeft === 0) return;
    const timer = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  // Not reached via signup redirect - block direct/random access
  if (!email) return <Navigate to="/" replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(verifyOtp({ email, code }));
    if (verifyOtp.fulfilled.match(result)) {
      toast.success("Email verified. Please login.");
      navigate("/");
    } else {
      toast.error(result.payload);
    }
  };

  const handleResend = async () => {
    setResending(true);
    const result = await dispatch(resendOtp({ email }));
    setResending(false);
    if (resendOtp.fulfilled.match(result)) {
      toast.success("New code sent");
      setSecondsLeft(RESEND_WAIT);
    } else {
      toast.error(result.payload);
    }
  };

  return (
    <div className="max-w-sm mx-auto mt-16 p-6 border rounded-lg">
      <h2 className="text-xl font-semibold mb-4">Verify OTP</h2>
      <p className="text-sm text-gray-500 mb-4">Code sent to {email}</p>
      <form onSubmit={handleSubmit}>
        <input
          value={code}
          onChange={(e) => setCode(e.target.value)}
          maxLength={6}
          placeholder="6-digit code"
          className="form-control mb-3"
          required
        />
        <button type="submit" className="btn btn-primary w-100" disabled={loading}>
          {loading ? "Verifying..." : "Verify"}
        </button>
      </form>

      <div className="text-center mt-3">
        {secondsLeft > 0 ? (
          <span className="text-sm text-gray-500">Resend code in {secondsLeft}s</span>
        ) : (
          <button className="btn btn-link p-0" onClick={handleResend} disabled={resending}>
            {resending ? "Sending..." : "Resend Code"}
          </button>
        )}
      </div>
    </div>
  );
};

export default VerifyOtp;
