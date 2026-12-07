import { LogOut } from "lucide-react";
import { motion } from "motion/react";
import { Link, useNavigate } from "react-router-dom";
import Button from "../UI/Button";
import Logo from "../UI/Logo";
import ThemeToggle from "../UI/ThemeToggle";
import { clearAuthTokens } from "../../Helpers/Auth/tokens";

/** Frame for signed-in admin pages: top bar with wordmark, theme toggle and log out. */
export default function AdminShell({ children }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    clearAuthTokens();
    navigate("/admin/login");
  };

  return (
    <div className="min-h-screen bg-uc-background">
      <header className="sticky top-0 z-40 border-b border-uc-border-base bg-uc-surface-layer-1/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-content items-center justify-between gap-4 px-5 sm:px-8">
          <Link to="/admin/consultations" className="flex items-center gap-3">
            <Logo />
            <span className="hidden rounded-ui border border-uc-border-interactive px-1.5 py-0.5 text-label-caps uppercase text-uc-text-muted sm:inline">
              Admin
            </span>
          </Link>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="h-4 w-4" aria-hidden="true" />
              Log out
            </Button>
          </div>
        </div>
      </header>
      <motion.main
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-content px-5 py-8 sm:px-8 lg:py-10"
      >
        {children}
      </motion.main>
    </div>
  );
}
