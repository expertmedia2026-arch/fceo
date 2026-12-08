"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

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

export default function StudentLoginPage() {
  const [identInput, setIdentInput] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [showInstructions, setShowInstructions] = useState(false);
  const router = useRouter();

  return (
    <div className="h-screen flex bg-[var(--auth-background,#f7f8f6)] overflow-hidden">
      <main className="flex-1 h-screen flex items-center justify-center px-5 py-6 sm:px-8 overflow-hidden">
        <div className="student-auth-form-enter w-full max-w-[480px] max-h-[calc(100vh-2rem)] overflow-y-auto border border-black/10 bg-white rounded-lg px-6 py-6 sm:px-8 sm:py-7 shadow-sm">
          <div className="text-center">
            <Link href="/" className="inline-flex justify-center">
              <Image
                src="/images/fceo-logo.jpg"
                alt="FCE Ofeme Ohuhu logo"
                width={64}
                height={64}
                className="rounded-full object-cover ring-4 ring-[rgb(3,158,29)]/15"
              />
            </Link>
            <h1 className="mt-4 text-lg sm:text-xl font-bold text-[#142034] leading-snug">
              Federal College of Education, Ofeme Ohuhu
            </h1>
            <p className="mt-1.5 text-sm text-black/60">Login to gain access</p>
          </div>

          <form
            className="mt-6 space-y-4 text-left"
            onSubmit={async (e) => {
              e.preventDefault();
              setError(null);
              setLoading(true);
              try {
                const ident = (identInput || "").trim().toLowerCase();
                if ((password || "").trim().toLowerCase() !== ident) {
                  setError("Invalid credentials");
                  return;
                }
                let match: any = null;
                try {
                  const list = await fetch("/api/students", { cache: "no-store" }).then((r) => r.json());
                  if (Array.isArray(list)) {
                    match = list.find((s: any) => (s?.regNo || "").toString().trim().toLowerCase() === ident) || null;
                  }
                } catch {}
                if (!match) {
                  try {
                    const raw = localStorage.getItem("fceo.students");
                    if (raw) {
                      const arr = JSON.parse(raw);
                      if (Array.isArray(arr)) {
                        match = arr.find((s: any) => (s?.regNo || "").toString().trim().toLowerCase() === ident) || null;
                      }
                    }
                  } catch {}
                }
                if (!match) {
                  setError("Student not found");
                  return;
                }
                const fullName = [match.firstName, match.middleName, match.surname]
                  .filter(Boolean)
                  .join(" ")
                  .trim() || match.regNo;
                const current = {
                  id: match.id || "local-student",
                  fullName,
                  email: match.email || undefined,
                  regNo: match.regNo,
                  programme: match.programme || undefined,
                  roleKey: undefined,
                  roleLabel: "Student",
                  avatarDataUrl: match.avatarDataUrl || undefined,
                };
                try { localStorage.setItem("fceo.currentUser", JSON.stringify(current)); } catch {}
                router.push("/dashboard/student");
              } catch {
                setError("Login error. Try again.");
              } finally {
                setLoading(false);
              }
            }}
          >
            <label className="block">
              <span className="text-sm font-medium text-[#142034]">Username</span>
              <input
                className="mt-1.5 w-full border border-black/15 bg-white px-3.5 py-2.5 text-[#142034] outline-none transition focus:border-[rgb(3,158,29)]"
                type="text"
                placeholder="Enter username"
                value={identInput}
                onChange={(e) => setIdentInput(e.target.value)}
                required
                autoComplete="username"
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium text-[#142034]">Password</span>
              <div className="relative mt-1.5">
                <input
                  className="w-full border border-black/15 bg-white px-3.5 py-2.5 pr-16 text-[#142034] outline-none transition focus:border-[rgb(3,158,29)]"
                  type={showPwd ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  required
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPwd((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-black/55 hover:text-[rgb(3,158,29)]"
                  aria-label={showPwd ? "Hide password" : "Show password"}
                >
                  {showPwd ? "Hide" : "Show"}
                </button>
              </div>
            </label>

            <div className="flex items-center justify-between text-sm">
              <label className="inline-flex items-center gap-2 text-black/70">
                <input type="checkbox" className="accent-[rgb(3,158,29)]" />
                Remember me
              </label>
              <a href="#" className="font-medium text-[rgb(3,158,29)] hover:underline">
                Forgot Password?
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
              className="w-full bg-[rgb(3,158,29)] py-2.5 text-sm font-semibold text-white transition hover:bg-[rgb(2,140,25)] disabled:opacity-70"
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <div className="mt-5 border-t border-black/[.08] pt-4">
            <button
              type="button"
              onClick={() => setShowInstructions((v) => !v)}
              className="flex w-full items-center justify-between text-left text-sm font-medium text-[#142034]"
            >
              <span>Registration instructions</span>
              <span className="text-black/40">{showInstructions ? "−" : "+"}</span>
            </button>
            {showInstructions && (
              <ol className="mt-3 list-decimal space-y-1.5 ps-5 text-sm text-black/70 leading-relaxed text-left">
                <li>Visit the College ICT Centre to obtain your PIN Card.</li>
                <li>
                  Log on to{" "}
                  <a
                    className="text-[rgb(3,158,29)] hover:underline"
                    href="http://www.fceo.edu.ng"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    www.fceo.edu.ng
                  </a>
                </li>
                <li>Click on the Portal.</li>
                <li>Use your JAMB / Matric / Pre-NCE Admission number as your Username and Password to login.</li>
                <li>Enter the PIN and Serial number of the PIN Card to activate your account.</li>
                <li>Click on Payment to generate payment RRR.</li>
              </ol>
            )}
          </div>

          <p className="mt-5 text-center text-xs text-black/45">
            <Link href="/" className="hover:text-[rgb(3,158,29)]">
              Back to home
            </Link>
            <span className="mx-2">·</span>
            <Link href="/staff-login" className="hover:text-[rgb(3,158,29)]">
              Staff login
            </Link>
          </p>
        </div>
      </main>

      <aside className="student-auth-panel relative hidden xl:flex w-[46%] h-screen items-center justify-center overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />

        <div className="relative z-10 flex h-full w-full max-w-[640px] flex-col items-center justify-center px-10 py-8">
          <BounceShapes className="student-auth-bounce absolute top-10 left-8 z-20" />
          <BounceShapes className="student-auth-bounce-delayed absolute bottom-28 right-10 z-20" />

          <div className="relative w-full flex-1 max-h-[58vh] overflow-hidden rounded-xl shadow-2xl shadow-black/25 ring-1 ring-white/20 bg-black/10">
            <Image
              src="/images/student-login.png"
              alt="FCE Ofeme Ohuhu student"
              fill
              priority
              className="object-contain object-center"
              sizes="40vw"
            />
          </div>

          <div className="mt-6 shrink-0 text-center text-white">
            <h2 className="text-lg font-semibold tracking-wide">
              Excellence is the Reward of Hard Work
            </h2>
            <p className="mt-1.5 text-sm text-white/85 max-w-md mx-auto leading-relaxed">
              Success isn&apos;t built on dreams alone—it&apos;s earned through dedication and hard work.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}
