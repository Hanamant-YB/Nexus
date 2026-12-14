
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  LockKeyhole,
  ArrowRight,
  Loader2,
  AlertCircle,
} from "lucide-react";
import toast from "react-hot-toast";

import api from "../api/axios";
import userAuthStore from "../store/authStore";
import AuthLayout from "../components/AuthLayout";
import AuthInput from "../components/AuthInput";

const LoginPage = () => {
  const navigate = useNavigate();
  const login = userAuthStore((state) => state.login);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading || !form.email.trim() || !form.password) {
      return;
    }

    setError("");
    setLoading(true);

    try {
      const res = await api.post("/auth/login", {
        email: form.email.trim(),
        password: form.password,
      });

      const { token, user } = res.data.data || {};

      if (!token || !user) {
        throw new Error("Invalid authentication response");
      }

      login(token, user);

      toast.success("Welcome back!");
      navigate("/dashboard", { replace: true });
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        "Unable to sign in. Please try again.";

      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome back."
      subtitle="Enter your details to access your workspace."
      footer={
        <>
          New to Nexus?{" "}
          <Link
            to="/register"
            className="text-primary font-medium
              hover:underline"
          >
            Create an account
          </Link>
        </>
      }
    >
      <AnimatePresence>
        {error && (
          <motion.div
            role="alert"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex items-start gap-2.5
              bg-danger/10 border border-danger/20
              text-danger text-sm p-3 rounded-lg mb-5"
          >
            <AlertCircle
              size={17}
              className="shrink-0 mt-0.5"
            />
            {error}
          </motion.div>
        )}
      </AnimatePresence>

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >
        <AuthInput
          id="login-email"
          label="Email address"
          icon={Mail}
          name="email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          value={form.email}
          onChange={handleChange}
          disabled={loading}
          required
        />

        <AuthInput
          id="login-password"
          label="Password"
          icon={LockKeyhole}
          name="password"
          type="password"
          placeholder="Enter your password"
          autoComplete="current-password"
          value={form.password}
          onChange={handleChange}
          disabled={loading}
          required
        />

        <motion.button
          type="submit"
          whileTap={{ scale: 0.98 }}
          disabled={
            loading ||
            !form.email.trim() ||
            !form.password
          }
          className="group w-full flex items-center
            justify-center gap-2 bg-primary
            hover:bg-primary-hover text-white
            rounded-lg py-3 text-sm font-medium
            transition disabled:opacity-50
            disabled:cursor-not-allowed mt-2"
        >
          {loading ? (
            <>
              <Loader2
                size={17}
                className="animate-spin"
              />
              Signing in...
            </>
          ) : (
            <>
              Sign in
              <ArrowRight
                size={17}
                className="group-hover:translate-x-1
                  transition-transform"
              />
            </>
          )}
        </motion.button>
      </form>
    </AuthLayout>
  );
};

export default LoginPage;
