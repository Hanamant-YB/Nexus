
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  UserRound,
  Mail,
  LockKeyhole,
  ArrowRight,
  Loader2,
  AlertCircle,
  CircleCheck,
  Circle,
} from "lucide-react";
import toast from "react-hot-toast";

import api from "../api/axios";
import useAuthStore from "../store/authStore";
import AuthLayout from "../components/AuthLayout";
import AuthInput from "../components/AuthInput";

const PasswordStrength = ({ password }) => {
  const rules = [
    {
      label: "At least 6 characters",
      passed: password.length >= 6,
    },
    {
      label: "10 or more characters",
      passed: password.length >= 10,
    },
    {
      label: "Uppercase and lowercase letters",
      passed:
        /[A-Z]/.test(password) &&
        /[a-z]/.test(password),
    },
    {
      label: "Numbers and special characters",
      passed:
        /[0-9]/.test(password) &&
        /[^A-Za-z0-9]/.test(password),
    },
  ];

  const strength = rules.filter(
    (rule) => rule.passed
  ).length;

  const labels = [
    "Very weak",
    "Weak",
    "Fair",
    "Good",
    "Strong",
  ];

  const colors = [
    "bg-danger",
    "bg-danger",
    "bg-warning",
    "bg-info",
    "bg-success",
  ];

  const textColors = [
    "text-danger",
    "text-danger",
    "text-warning",
    "text-info",
    "text-success",
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="mt-3 space-y-2.5"
    >
      <div className="flex gap-1.5">
        {[1, 2, 3, 4].map((level) => (
          <div
            key={level}
            className={`h-1 flex-1 rounded-full
              transition-colors duration-300
              ${
                strength >= level
                  ? colors[strength]
                  : "bg-surface-hover"
              }`}
          />
        ))}
      </div>

      <div className="flex justify-between text-xs">
        <span className="text-muted">
          Password strength
        </span>

        <span className={textColors[strength]}>
          {labels[strength]}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2
        gap-2 pt-1">
        {rules.map((rule) => (
          <div
            key={rule.label}
            className="flex items-center gap-1.5"
          >
            {rule.passed ? (
              <CircleCheck
                size={13}
                className="text-success shrink-0"
              />
            ) : (
              <Circle
                size={13}
                className="text-muted shrink-0"
              />
            )}

            <span
              className={`text-[11px]
                ${
                  rule.passed
                    ? "text-success"
                    : "text-muted"
                }`}
            >
              {rule.label}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

const RegisterPage = () => {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);

  const [form, setForm] = useState({
    name: "",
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

  const isValid =
    form.name.trim() &&
    form.email.trim() &&
    form.password.length >= 6;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading || !isValid) return;

    setError("");
    setLoading(true);

    let accountCreated = false;

    try {
      const payload = {
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
      };

      // Step 1: Register account
      await api.post("/auth/register", payload);

      accountCreated = true;

      // Step 2: Automatically sign in
      const loginRes = await api.post("/auth/login", {
        email: payload.email,
        password: payload.password,
      });

      // Same response structure as LoginPage
      const { token, user } = loginRes.data.data || {};

      if (!token || !user) {
        throw new Error("Invalid authentication response");
      }

      // Step 3: Update authentication store
      login(token, user);

      toast.success("Account created successfully!");
      navigate("/dashboard", { replace: true });

    } catch (err) {
      if (accountCreated) {
        toast.success("Account created. Please sign in.");
        navigate("/login", { replace: true });
        return;
      }

      const msg =
        err.response?.data?.message ||
        "Unable to create your account. Please try again.";

      setError(msg);
      toast.error(msg);

    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Create your account."
      subtitle="Your next great project starts here."
      footer={
        <>
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-primary font-medium
              hover:underline"
          >
            Sign in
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
          id="register-name"
          label="Full name"
          icon={UserRound}
          name="name"
          placeholder="Your full name"
          autoComplete="name"
          value={form.name}
          onChange={handleChange}
          disabled={loading}
          required
        />

        <AuthInput
          id="register-email"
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

        <div>
          <AuthInput
            id="register-password"
            label="Password"
            icon={LockKeyhole}
            name="password"
            type="password"
            placeholder="Minimum 6 characters"
            autoComplete="new-password"
            minLength={6}
            value={form.password}
            onChange={handleChange}
            disabled={loading}
            required
          />

          <AnimatePresence>
            {form.password.length > 0 && (
              <PasswordStrength
                password={form.password}
              />
            )}
          </AnimatePresence>
        </div>

        <motion.button
          type="submit"
          whileTap={{ scale: 0.98 }}
          disabled={loading || !isValid}
          className="group w-full flex items-center
            justify-center gap-2 bg-primary
            hover:bg-primary-hover text-white
            rounded-lg py-3 text-sm font-medium
            transition disabled:opacity-50
            disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <Loader2
                size={17}
                className="animate-spin"
              />
              Creating account...
            </>
          ) : (
            <>
              Create account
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

export default RegisterPage;
