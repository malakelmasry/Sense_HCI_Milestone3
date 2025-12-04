import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../../context/AppContext";
import { ArrowLeft, CheckCircle } from "lucide-react";

export default function ParentSignup() {
  const navigate = useNavigate();
  const { signup } = useAppContext();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [agreed, setAgreed] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    if (!agreed) {
      alert("Please agree to the terms and conditions");
      return;
    }
    await signup(
      formData.email,
      formData.password,
      formData.name,
    );
    navigate("/onboarding");
  };

  return (
    <div className="min-h-screen bg-[#2AAE9A] flex items-center justify-center p-8">
      <div className="max-w-2xl w-full">
        <div className="bg-white rounded-3xl shadow-xl p-10">
          <div className="text-center mb-8">
            <h2 className="text-4xl text-[#1C2B28] mb-3">
              Create Parent Account
            </h2>
            <p className="text-[#6E7A7A]">
              Set up your account to start monitoring your
              child's learning journey
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-[#1C2B28] mb-2">
                Full Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    name: e.target.value,
                  })
                }
                className="w-full px-4 py-3 rounded-xl border-2 border-[#E6EBEA] focus:border-[#2AAE9A] focus:outline-none"
                placeholder="Sarah Johnson"
                required
              />
            </div>

            <div>
              <label className="block text-[#1C2B28] mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    email: e.target.value,
                  })
                }
                className="w-full px-4 py-3 rounded-xl border-2 border-[#E6EBEA] focus:border-[#2AAE9A] focus:outline-none"
                placeholder="parent@example.com"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[#1C2B28] mb-2">
                  Password
                </label>
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      password: e.target.value,
                    })
                  }
                  className="w-full px-4 py-3 rounded-xl border-2 border-[#E6EBEA] focus:border-[#2AAE9A] focus:outline-none"
                  placeholder="••••••••"
                  required
                />
              </div>

              <div>
                <label className="block text-[#1C2B28] mb-2">
                  Confirm Password
                </label>
                <input
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      confirmPassword: e.target.value,
                    })
                  }
                  className="w-full px-4 py-3 rounded-xl border-2 border-[#E6EBEA] focus:border-[#2AAE9A] focus:outline-none"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <div className="bg-[#D4F5F0] p-4 rounded-xl">
              <p className="text-sm text-[#1F8575]">
                <span className="font-semibold">
                  Important:
                </span>{" "}
                This platform is designed for educational
                purposes. Please do not use it to collect
                personally identifiable information (PII) or
                store sensitive data.
              </p>
            </div>

            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="mt-1 w-5 h-5 rounded border-[#E6EBEA] text-[#2AAE9A] focus:ring-[#2AAE9A]"
              />
              <span className="text-[#6E7A7A]">
                I agree to the Terms of Service and Privacy
                Policy, and understand this platform is for
                educational use only.
              </span>
            </label>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#2AAE9A] to-[#1F8575] text-white py-4 rounded-xl hover:from-[#1F8575] hover:to-[#2AAE9A] transition-all flex items-center justify-center gap-2"
            >
              <CheckCircle className="w-5 h-5" />
              Create Account
            </button>
          </form>

          <div className="mt-6 text-center">
            <span className="text-[#6E7A7A]">
              Already have an account?{" "}
            </span>
            <button
              onClick={() => navigate("/login")}
              className="text-[#2AAE9A] hover:text-[#1F8575]"
            >
              Log in here
            </button>
          </div>
        </div>

        {/* Back to Home - centered & white */}
        <div className="mt-8 text-center">
          <button
            onClick={() => navigate("/")}
            className="flex items-center justify-center gap-2 text-white text-lg underline underline-offset-4 hover:opacity-80 mx-auto"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}