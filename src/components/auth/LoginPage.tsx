import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../../context/AppContext";
import { User, GraduationCap, ArrowLeft } from "lucide-react";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAppContext();
  const [selectedRole, setSelectedRole] = useState<
    "parent" | "student" | null
  >(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedRole) {
      await login(email, password, selectedRole);
      if (selectedRole === "parent") {
        navigate("/parent/dashboard");
      } else {
        navigate("/student/home");
      }
    }
  };

  if (!selectedRole) {
    return (
      <div className="min-h-screen bg-[#2AAE9A] flex items-center justify-center p-8">
        <div className="max-w-4xl w-full">
          {/* REMOVED the original Back to Home here */}

          <div className="text-center mb-12">
            <h1 className="text-4xl text-white mb-4">
              Welcome Back!
            </h1>
            <p className="text-xl text-white">
              Who's logging in today?
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8">
            {/* Parent Login */}
            <button
              onClick={() => setSelectedRole("parent")}
              className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105 text-left group"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-[#224634] to-[#4E6A5C] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <User className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl text-[#1C2B28] mb-3">
                Parent Login
              </h2>
              <p className="text-[#6E7A7A]">
                Access your dashboard to monitor progress,
                schedule lessons, and manage settings.
              </p>
            </button>

            {/* Student Login */}
            <button
              onClick={() => setSelectedRole("student")}
              className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105 text-left group"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-[#FFC94C] to-[#FF8E6E] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <GraduationCap className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl text-[#1C2B28] mb-3">
                Student Login
              </h2>
              <p className="text-[#6E7A7A]">
                Continue your cultural learning adventure with
                fun lessons and activities!
              </p>
            </button>
          </div>

          {/* NEW Back to Home (centered, white) */}
          <div className="mt-10 text-center">
            <button
              onClick={() => navigate("/")}
              className="text-white text-lg underline underline-offset-4 hover:opacity-80"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
  <div className="min-h-screen bg-[#2AAE9A] flex items-center justify-center p-8">
    <div className="max-w-md w-full">

      {/* Arrow only — white */}
      <button
        onClick={() => setSelectedRole(null)}
        className="flex items-center gap-2 text-white hover:opacity-80 mb-8"
      >
        <ArrowLeft className="w-5 h-5 text-white" />
      </button>

      <div className="bg-white rounded-3xl shadow-xl p-8">
        <div className="text-center mb-8">
          <div
            className={`w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center ${
              selectedRole === "parent"
                ? "bg-gradient-to-br from-[#224634] to-[#4E6A5C]"
                : "bg-gradient-to-br from-[#FFC94C] to-[#FF8E6E]"
            }`}
          >
            {selectedRole === "parent" ? (
              <User className="w-8 h-8 text-white" />
            ) : (
              <GraduationCap className="w-8 h-8 text-white" />
            )}
          </div>
          <h2 className="text-3xl text-[#1C2B28] mb-2">
            {selectedRole === "parent" ? "Parent" : "Student"} Login
          </h2>
          <p className="text-[#6E7A7A]">Enter your credentials to continue</p>
        </div>

        {/* form unchanged */}
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-[#1C2B28] mb-2">
              {selectedRole === "parent" ? "Email" : "Username"}
            </label>
            <input
              type={selectedRole === "parent" ? "email" : "text"}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border-2 border-[#E6EBEA] focus:border-[#2AAE9A] focus:outline-none"
              placeholder={selectedRole === "parent" ? "parent@example.com" : "emma"}
              required
            />
          </div>

          <div>
            <label className="block text-[#1C2B28] mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border-2 border-[#E6EBEA] focus:border-[#2AAE9A] focus:outline-none"
              placeholder="••••••••"
              required
            />
          </div>

          {selectedRole === "parent" && (
            <div className="text-right">
              <button
                type="button"
                onClick={() => navigate("/forgot-password")}
                className="text-[#2AAE9A] hover:text-[#1F8575]"
              >
                Forgot Password?
              </button>
            </div>
          )}

          <button
            type="submit"
            className={`w-full py-4 rounded-xl text-white transition-all ${
              selectedRole === "parent"
                ? "bg-gradient-to-r from-[#224634] to-[#4E6A5C] hover:from-[#4E6A5C] hover:to-[#224634]"
                : "bg-gradient-to-r from-[#FFC94C] to-[#FF8E6E] hover:from-[#FF8E6E] hover:to-[#FFC94C]"
            }`}
          >
            Log In
          </button>
        </form>

        {selectedRole === "parent" && (
          <div className="mt-6 text-center">
            <span className="text-[#6E7A7A]">Don't have an account? </span>
            <button
              onClick={() => navigate("/signup")}
              className="text-[#2AAE9A] hover:text-[#1F8575]"
            >
              Sign up here
            </button>
          </div>
        )}
      </div>

      {/* NEW — Back to Home */}
      {/* Back to Home */}
      <div className="mt-8 text-center">
        <button
          onClick={() => navigate("/")}
          className="text-white text-lg underline underline-offset-4 hover:opacity-80"
        >
          Back to Home
        </button>
      </div>
    </div>
  </div>
);

}