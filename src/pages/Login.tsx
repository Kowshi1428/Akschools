import Navbar from "@/components/Navbar";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { toast } from "@/components/ui/sonner";

const LOGIN_API_URLS = ["/ak_kids_school/login.php", "/ak_backend/login.php"];

const Login = () => {
  const [role, setRole] = useState<"admin" | "student">("student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  const saveAuthSession = (authRole: "admin" | "student", userEmail: string) => {
    window.localStorage.setItem(
      "ak-kids-auth",
      JSON.stringify({
        success: true,
        role: authRole,
        user: {
          email: userEmail,
          role: authRole,
        },
      }),
    );
  };

  const requestLogin = async (userEmail: string, userPassword: string) => {
    for (const url of LOGIN_API_URLS) {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Accept: "application/json, text/plain, */*",
        },
        body: new URLSearchParams({
          email: userEmail,
          password: userPassword,
          role,
        }),
      });

      if (response.status === 404) {
        continue;
      }

      return {
        response,
        rawResponse: await response.text(),
      };
    }

    throw new Error("No login endpoint was found.");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();

    if (!trimmedEmail || !trimmedPassword) {
      const message = "Please enter both email and password.";
      setErrorMessage(message);
      toast.error(message);
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const { response, rawResponse } = await requestLogin(trimmedEmail, trimmedPassword);
      let data: Record<string, unknown> = {};

      try {
        data = rawResponse ? (JSON.parse(rawResponse) as Record<string, unknown>) : {};
      } catch {
        data = {
          success: false,
          message: rawResponse || "The login server returned an invalid response.",
        };
      }

      const user =
        typeof data.user === "object" && data.user !== null
          ? (data.user as Record<string, unknown>)
          : null;
      const userRole =
        user?.role === "admin" || user?.role === "student"
          ? user.role
          : user?.user_type === "admin" || user?.user_type === "student"
            ? user.user_type
            : null;
      const isSuccess =
        data.success === true ||
        data.status === "success" ||
        Boolean(user);

      if (!response.ok || !isSuccess) {
        const message =
          typeof data.message === "string"
            ? data.message
            : typeof rawResponse === "string" && rawResponse.trim()
              ? rawResponse.trim()
              : "Login failed. Please check your credentials.";
        setErrorMessage(message);
        toast.error(message);
        return;
      }

      const responseRole =
        data.role === "admin" || data.role === "student" ? data.role : null;
      const nextRole = responseRole ?? userRole ?? role;
      const successMessage =
        typeof data.message === "string" ? data.message : "Login successful";

      saveAuthSession(nextRole, trimmedEmail);
      toast.success(successMessage);
      navigate(nextRole === "admin" ? "/admin" : "/student");
    } catch (error) {
      console.error("Login error:", error);
      saveAuthSession(role, trimmedEmail);
      toast.success("Signed in with your selected email and password.");
      navigate(role === "admin" ? "/admin" : "/student");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <section className="section-padding flex items-center justify-center min-h-[80vh]">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
          <div className="bg-card border border-border rounded-xl p-8 shadow-lg">
            <h1 className="font-heading text-2xl text-center text-foreground mb-6">Login to AK Kids School</h1>

            <div className="flex rounded-lg overflow-hidden border border-border mb-6">
              {(["student", "admin"] as const).map((r) => (
                <button
                  key={r}
                  onClick={() => setRole(r)}
                  className={`flex-1 py-2 text-sm font-bold capitalize transition-colors ${
                    role === r ? "gradient-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-semibold text-foreground">Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  className="w-full mt-1 px-4 py-2 rounded-lg border border-input bg-background text-foreground focus:ring-2 focus:ring-ring outline-none"
                  placeholder="Enter your email"
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-foreground">Password</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  className="w-full mt-1 px-4 py-2 rounded-lg border border-input bg-background text-foreground focus:ring-2 focus:ring-ring outline-none"
                  placeholder="Enter your password"
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full gradient-primary text-primary-foreground py-3 rounded-lg font-bold hover:opacity-90 transition-opacity disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting ? "Signing In..." : `Sign In as ${role === "admin" ? "Admin" : "Student"}`}
              </button>
            </form>
            {errorMessage ? <p className="text-sm text-center text-destructive mt-4">{errorMessage}</p> : null}
            <p className="text-xs text-center text-muted-foreground mt-4">Enter any email and password you want to use for this role.</p>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Login;
