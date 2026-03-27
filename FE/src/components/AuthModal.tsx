import { useState, FormEvent } from "react";
import { useAuthContext } from "@/context/AuthContext";
import { useLogin, useRegister } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

type Tab = "login" | "register";

export function AuthModal() {
    const { isAuthModalOpen, setIsAuthModalOpen, setAuth } = useAuthContext();
    const { toast } = useToast();
    const [tab, setTab] = useState<Tab>("login");

    const loginMutation = useLogin();
    const registerMutation = useRegister();

    const [loginForm, setLoginForm] = useState({ email: "", password: "" });
    const [registerForm, setRegisterForm] = useState({
        name: "",
        phone: "",
        email: "",
        password: "",
    });

    const inputClass =
        "w-full border border-border bg-background text-foreground font-body text-sm px-3 py-2.5 focus:outline-none focus:border-foreground transition-colors placeholder:text-muted-foreground";

    const handleLogin = (e: FormEvent) => {
        e.preventDefault();
        loginMutation.mutate(loginForm, {
            onSuccess: (data) => {
                if (data.token) {
                    setAuth(data.data, data.token);
                    toast({ title: "Welcome back!", description: `Logged in as ${data.data.name}` });
                    setIsAuthModalOpen(false);
                    setLoginForm({ email: "", password: "" });
                }
            },
            onError: (err: Error) => {
                toast({ title: "Login failed", description: err.message, variant: "destructive" });
            },
        });
    };

    const handleRegister = (e: FormEvent) => {
        e.preventDefault();
        registerMutation.mutate(registerForm, {
            onSuccess: (data) => {
                toast({ title: "Account created!", description: "You can now log in." });
                setTab("login");
                setLoginForm({ email: registerForm.email, password: registerForm.password });
                setRegisterForm({ name: "", phone: "", email: "", password: "" });
            },
            onError: (err: Error) => {
                toast({ title: "Registration failed", description: err.message, variant: "destructive" });
            },
        });
    };

    return (
        <Dialog open={isAuthModalOpen} onOpenChange={setIsAuthModalOpen}>
            <DialogContent className="sm:max-w-[400px] bg-background">
                <DialogHeader>
                    <DialogTitle className="font-display text-xl tracking-wide text-center">
                        {tab === "login" ? "Sign In" : "Create Account"}
                    </DialogTitle>
                </DialogHeader>

                {/* Tab switcher */}
                <div className="flex border-b border-border mb-4">
                    {(["login", "register"] as const).map((t) => (
                        <button
                            key={t}
                            onClick={() => setTab(t)}
                            className={`flex-1 font-body text-xs tracking-[0.15em] uppercase py-2.5 transition-colors border-b-2 ${tab === t
                                    ? "text-foreground border-foreground"
                                    : "text-muted-foreground border-transparent hover:text-foreground"
                                }`}
                        >
                            {t === "login" ? "Sign In" : "Register"}
                        </button>
                    ))}
                </div>

                {tab === "login" ? (
                    <form onSubmit={handleLogin} className="space-y-4">
                        <input
                            name="email"
                            type="email"
                            placeholder="Email"
                            required
                            value={loginForm.email}
                            onChange={(e) => setLoginForm((p) => ({ ...p, email: e.target.value }))}
                            className={inputClass}
                        />
                        <input
                            name="password"
                            type="password"
                            placeholder="Password"
                            required
                            value={loginForm.password}
                            onChange={(e) => setLoginForm((p) => ({ ...p, password: e.target.value }))}
                            className={inputClass}
                        />
                        <button
                            type="submit"
                            disabled={loginMutation.isPending}
                            className="w-full bg-foreground text-background font-body text-xs tracking-[0.15em] uppercase py-3 hover:bg-foreground/90 transition-colors disabled:opacity-50"
                        >
                            {loginMutation.isPending ? "Signing In…" : "Sign In"}
                        </button>
                    </form>
                ) : (
                    <form onSubmit={handleRegister} className="space-y-4">
                        <input
                            name="name"
                            placeholder="Full Name"
                            required
                            minLength={3}
                            value={registerForm.name}
                            onChange={(e) => setRegisterForm((p) => ({ ...p, name: e.target.value }))}
                            className={inputClass}
                        />
                        <input
                            name="phone"
                            placeholder="Phone"
                            required
                            value={registerForm.phone}
                            onChange={(e) => setRegisterForm((p) => ({ ...p, phone: e.target.value }))}
                            className={inputClass}
                        />
                        <input
                            name="email"
                            type="email"
                            placeholder="Email"
                            required
                            value={registerForm.email}
                            onChange={(e) => setRegisterForm((p) => ({ ...p, email: e.target.value }))}
                            className={inputClass}
                        />
                        <input
                            name="password"
                            type="password"
                            placeholder="Password (min. 8 characters)"
                            required
                            minLength={8}
                            value={registerForm.password}
                            onChange={(e) => setRegisterForm((p) => ({ ...p, password: e.target.value }))}
                            className={inputClass}
                        />
                        <button
                            type="submit"
                            disabled={registerMutation.isPending}
                            className="w-full bg-foreground text-background font-body text-xs tracking-[0.15em] uppercase py-3 hover:bg-foreground/90 transition-colors disabled:opacity-50"
                        >
                            {registerMutation.isPending ? "Creating Account…" : "Create Account"}
                        </button>
                    </form>
                )}
            </DialogContent>
        </Dialog>
    );
}
