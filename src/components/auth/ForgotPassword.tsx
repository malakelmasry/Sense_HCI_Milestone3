import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Mail, CheckCircle } from "lucide-react";

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#2AAE9A] flex items-center justify-center p-8">
        <div className="max-w-md w-full">
          <div className="bg-white rounded-3xl shadow-xl p-10 text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-[#2AAE9A] to-[#1F8575] rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-8 h-8 text-white" />
            </div>

            <h2 className="text-3xl text-gray-900 mb-3">
              Check Your Email
            </h2>
            <p className="text-gray-600 mb-8">
              We've sent a password reset link to{" "}
              <span className="font-semibold">{email}</span>.
              Please check your inbox and follow the
              instructions.
            </p>

            <button
              onClick={() => navigate("/login")}
              className="w-full bg-gradient-to-r from-[#2AAE9A] to-[#1F8575] text-white py-4 rounded-xl hover:from-[#1F8575] hover:to-[#2AAE9A] transition-all"
            >
              Back to Login
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#2AAE9A] flex items-center justify-center p-8">
      <div className="max-w-md w-full">
        {/* Back arrow ONLY, white */}
        <button
          onClick={() => navigate("/login")}
          className="flex items-center gap-2 text-white hover:opacity-80 mb-8"
        >
          <ArrowLeft className="w-6 h-6 text-white" />
        </button>

        <div className="bg-white rounded-3xl shadow-xl p-10">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-[#2AAE9A] to-[#1F8575] rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Mail className="w-8 h-8 text-white" />
            </div>

            <h2 className="text-3xl text-gray-900 mb-3">
              Forgot Password?
            </h2>
            <p className="text-gray-600">
              No worries! Enter your email address and we'll
              send you a link to reset your password.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[#1F8575] focus:outline-none"
                placeholder="parent@example.com"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#2AAE9A] to-[#1F8575] text-white py-4 rounded-xl hover:from-[#1F8575] hover:to-[#2AAE9A] transition-all"
            >
              Send Reset Link
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}