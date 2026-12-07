import { useEffect, useState } from "react";
import { ArrowRight, Eye, EyeOff, Lock, Mail } from "lucide-react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import Alert from "../Components/UI/Alert";
import Button from "../Components/UI/Button";
import Field from "../Components/UI/Field";
import Logo from "../Components/UI/Logo";
import ThemeToggle from "../Components/UI/ThemeToggle";
import useAdmin from "../Hooks/useAdmin";
import { validateAdminLogin } from "../Helpers/Validation/adminLoginValidation";
import { setAccessToken, setRefreshToken } from "../Helpers/Auth/tokens";

export default function AdminLoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [formErrors, setFormErrors] = useState({});

  const navigate = useNavigate();
  const { loading, error, data, login } = useAdmin();

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setFormErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = validateAdminLogin(formData);
    setFormErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    // useAdmin rethrows after storing the error; the error is shown from state.
    login({ email: formData.email.trim(), password: formData.password.trim() }).catch(() => {});
  };

  useEffect(() => {
    if (data?.success) {
      const { accessToken, refreshToken } = data?.tokens || {};
      setAccessToken(accessToken);
      setRefreshToken(refreshToken);
      navigate("/admin/consultations");
    }
  }, [data, navigate]);

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center bg-uc-background px-5 py-12">
      <ThemeToggle className="absolute right-5 top-5" />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-[25rem]"
      >
        <div className="flex flex-col items-center text-center">
          <Logo />
          <h1 className="mt-8 font-display text-display-md text-uc-text-primary">Admin sign in</h1>
          <p className="mt-2 text-body-md text-uc-text-secondary">Manage consultation requests.</p>
        </div>

        <form
          noValidate
          onSubmit={handleSubmit}
          className="mt-8 flex flex-col gap-5 rounded-card border border-uc-border-base bg-uc-surface-layer-1 p-6 sm:p-8"
        >
          {error && <Alert tone="error">{error}</Alert>}

          <Field
            label="Email address"
            name="email"
            type="email"
            autoComplete="username"
            placeholder="name@ultimateconsult.com"
            icon={Mail}
            value={formData.email}
            onChange={handleInputChange}
            error={formErrors.email}
          />

          <Field
            label="Password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            icon={Lock}
            value={formData.password}
            onChange={handleInputChange}
            error={formErrors.password}
            trailing={
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
                className="grid h-9 w-9 place-items-center rounded-ui text-uc-text-muted hover:text-uc-text-primary"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            }
          />

          <Button type="submit" size="lg" fullWidth loading={loading} loadingText="Signing in…" className="mt-1">
            Sign in
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </form>

        <p className="mt-8 text-center text-body-sm text-uc-text-muted">© {new Date().getFullYear()} Ultimate Consult</p>
      </motion.div>
    </main>
  );
}
