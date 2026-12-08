"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

function BounceShapes({ className }: { className?: string }) {
  return (
    <svg
      width="40"
      height="93"
      viewBox="0 0 40 93"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <circle cx="20.3846" cy="11.3855" r="10.3608" stroke="white" strokeWidth="2.04939" />
      <circle cx="20.2757" cy="81.6145" r="10.3608" stroke="white" strokeWidth="2.04939" />
      <rect
        x="1.60847"
        y="44.3438"
        width="31.5811"
        height="20.7509"
        transform="rotate(-28.7902 1.60847 44.3438)"
        stroke="white"
        strokeWidth="2.04939"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function StaffLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const ident = (email || "").trim().toLowerCase();
      let selected: {
        id?: string;
        fullName?: string;
        email?: string;
        regNo?: string;
        roleKey?: string;
        roleLabel?: string;
        avatarDataUrl?: string | null;
      } | null = null;

      try {
        const list = await fetch("/api/users", { cache: "no-store" }).then((r) => r.json());
        if (Array.isArray(list)) {
          selected =
            list.find(
              (u: { email?: string; regNo?: string; fullName?: string }) =>
                (u.email && String(u.email).toLowerCase() === ident) ||
                (u.regNo && String(u.regNo).toLowerCase() === ident) ||
                (u.fullName && String(u.fullName).toLowerCase() === ident)
            ) || null;
        }
      } catch {
        /* fall through to demo user */
      }

      const fallback = {
        id: "local-super-admin",
        fullName: "Demo Super Admin",
        email: "super@local",
        regNo: "FCEO/ADMIN/LOCAL",
        roleKey: "SUPER_ADMIN",
        roleLabel: "Super Admin",
        avatarDataUrl: null as string | null,
      };
      const current = selected || fallback;

      try {
        localStorage.setItem("fceo.currentUser", JSON.stringify(current));
      } catch {
        /* ignore */
      }

      if (!selected) {
        try {
          await fetch("/api/users", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...current, password: "admin123" }),
          });
        } catch {
          /* ignore */
        }
      }

      const role = String(current.roleKey || current.roleLabel || "").toUpperCase();
      const target = role.includes("SUPER_ADMIN")
        ? "/dashboard/super-admin"
        : role.includes("REGISTRAR")
          ? "/dashboard/registrar"
          : role.includes("ADMIN") ||
              role.includes("DIRECTOR") ||
              role.includes("DEAN") ||
              role.includes("HOD") ||
              role.includes("HEAD OF DEPARTMENT")
            ? "/dashboard/admin"
            : role.includes("LECTURER")
              ? "/dashboard/lecturer"
              : "/dashboard/super-admin";
      router.push(target);
    } catch {
      router.push("/dashboard/super-admin");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="h-screen w-full overflow-hidden flex bg-[#f4f6f5]">
      <aside className="staff-auth-panel relative hidden lg:flex w-[48%] h-screen flex-col justify-between overflow-hidden px-10 xl:px-14 py-10 text-white">
        <Image
          src="/images/home-banner.jpg"
          alt=""
          fill
          priority
          sizes="48vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#012a08]/92 via-[rgb(3,158,29)]/78 to-[#013d0c]/88" />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.45) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.45) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div
          aria-hidden
          className="staff-auth-glow pointer-events-none absolute -top-24 -left-16 h-72 w-72 rounded-full bg-white/15 blur-3xl"
        />
        <div
          aria-hidden
          className="staff-auth-glow-delayed pointer-events-none absolute bottom-10 right-0 h-64 w-64 rounded-full bg-emerald-200/20 blur-3xl"
        />

        <BounceShapes className="student-auth-bounce absolute top-10 right-10 z-20" />
        <BounceShapes className="student-auth-bounce-delayed absolute bottom-28 left-10 z-20" />

        <div className="relative z-10">
          <Link href="/" className="inline-flex items-center gap-3 group">
            <span className="relative h-12 w-12 overflow-hidden rounded-full ring-2 ring-white/35 shadow-lg">
              <Image src="/images/fceo-logo.jpg" alt="FCEO" fill className="object-cover" />
            </span>
            <span>
              <span className="block text-sm font-semibold tracking-wide group-hover:text-white/90 transition-colors">
                FCE Ofeme Ohuhu
              </span>
              <span className="block text-xs text-white/70">Staff Portal</span>
            </span>
          </Link>
        </div>

        <div className="relative z-10 staff-auth-copy max-w-md">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/70">
            Secure access
          </p>
          <h2 className="mt-3 text-3xl xl:text-4xl font-bold leading-tight tracking-tight">
            Manage college operations with confidence
          </h2>
          <p className="mt-4 text-sm xl:text-base text-white/80 leading-relaxed">
            Sign in to access administration tools, academic records, and institutional services.
          </p>
        </div>

        <div className="relative z-10 flex items-center gap-6 text-xs text-white/65">
          <span>Registry</span>
          <span className="h-1 w-1 rounded-full bg-white/40" />
          <span>Academics</span>
          <span className="h-1 w-1 rounded-full bg-white/40" />
          <span>ICT</span>
        </div>
      </aside>

      <main className="relative flex-1 h-screen overflow-hidden flex items-center justify-center px-5 sm:px-8">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(3,158,29,0.07),transparent_45%)]"
        />

        <div className="staff-auth-form-enter relative z-10 w-full max-w-[420px]">
          <div className="lg:hidden mb-6 flex justify-center">
            <Link href="/" className="inline-flex flex-col items-center gap-2">
              <span className="relative h-14 w-14 overflow-hidden rounded-full ring-4 ring-[rgb(3,158,29)]/15 shadow-md">
                <Image src="/images/fceo-logo.jpg" alt="FCEO" fill className="object-cover" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[rgb(3,158,29)]">
                Staff Portal
              </span>
            </Link>
          </div>

          <div className="hidden lg:block mb-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[rgb(3,158,29)]">
              Staff Portal
            </p>
            <h1 className="mt-2 text-2xl font-bold text-[#142034] tracking-tight">Welcome back</h1>
            <p className="mt-1.5 text-sm text-black/55">
              Enter your credentials to continue to the dashboard.
            </p>
          </div>

          <div className="lg:hidden text-center mb-5">
            <h1 className="text-xl font-bold text-[#142034]">Staff Login</h1>
            <p className="mt-1 text-sm text-black/55">Federal College of Education, Ofeme Ohuhu</p>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <label className="block">
              <span className="text-sm font-medium text-[#142034]">Staff email or ID</span>
              <input
                className="mt-1.5 w-full border border-black/12 bg-white px-3.5 py-2.5 text-[#142034] outline-none transition focus:border-[rgb(3,158,29)] focus:ring-2 focus:ring-[rgb(3,158,29)]/15"
                type="text"
                placeholder="staff@fceo.edu.ng"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="username"
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium text-[#142034]">Password</span>
              <div className="relative mt-1.5">
                <input
                  className="w-full border border-black/12 bg-white px-3.5 py-2.5 pr-16 text-[#142034] outline-none transition focus:border-[rgb(3,158,29)] focus:ring-2 focus:ring-[rgb(3,158,29)]/15"
                  type={showPwd ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPwd((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-black/50 hover:text-[rgb(3,158,29)] transition-colors"
                  aria-label={showPwd ? "Hide password" : "Show password"}
                >
                  {showPwd ? "Hide" : "Show"}
                </button>
              </div>
            </label>

            <div className="flex items-center justify-between text-sm">
              <label className="inline-flex items-center gap-2 text-black/65 cursor-pointer">
                <input type="checkbox" className="accent-[rgb(3,158,29)]" />
                Remember me
              </label>
              <a href="#" className="font-medium text-[rgb(3,158,29)] hover:underline underline-offset-4">
                Forgot password?
              </a>
            </div>

            {error && (
              <div className="border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full h-11 bg-[rgb(3,158,29)] text-white text-sm font-semibold transition hover:bg-[rgb(2,140,25)] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-md shadow-[rgb(3,158,29)]/20"
            >
              {loading && (
                <span className="animate-spin rounded-full h-4 w-4 border-2 border-white/30 border-t-white" />
              )}
              {loading ? "Signing in..." : "Sign in to dashboard"}
            </button>
          </form>

          <div className="mt-6 flex items-center justify-between gap-3 text-xs text-black/45">
            <Link href="/" className="hover:text-[rgb(3,158,29)] transition-colors">
              Back to home
            </Link>
            <Link href="/student-login" className="hover:text-[rgb(3,158,29)] transition-colors">
              Student login
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
