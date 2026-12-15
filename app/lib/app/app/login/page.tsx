
"use client";

import { useState } from "react";
import { supabase, envReady } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [signup, setSignup] = useState(false);
  const [message, setMessage] = useState("");
  const router = useRouter();

  async function submit(e: React.FormEvent) {
    e.preventDefault();

    if (!envReady()) {
      setMessage("Configure Supabase first.");
      return;
    }

    const result = signup
      ? await supabase.auth.signUp({
          email,
          password
        })
      : await supabase.auth.signInWithPassword({
          email,
          password
        });

    if (result.error) {
      setMessage(result.error.message);
      return;
    }

    if (signup && !result.data.session) {
      setMessage("Check your email to confirm registration.");
      return;
    }

    router.push("/dashboard");
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-6">

      <div className="panel w-full max-w-md">

        <Link href="/" className="text-2xl font-bold">
          <span className="text-cyan-400">AEGIS</span> BANK
        </Link>

        <h2 className="text-3xl font-bold mt-8">
          {signup ? "Create Account" : "Welcome Back"}
        </h2>

        <p className="muted mt-3">
          Demo banking authentication
        </p>

        <form onSubmit={submit} className="mt-6 space-y-4">

          <input
            type="email"
            placeholder="Email address"
            required
            value={email}
            onChange={e => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password (8+ characters)"
            minLength={8}
            required
            value={password}
            onChange={e => setPassword(e.target.value)}
          />

          <button className="primary w-full">
            {signup ? "Register" : "Login"}
          </button>

        </form>

        <button
          className="secondary w-full mt-4"
          onClick={() => setSignup(!signup)}
        >
          {signup
            ? "Already registered? Login"
            : "Create an account"}
        </button>

        {message && (
          <p className="text-cyan-300 mt-4">
            {message}
          </p>
        )}

        <p className="muted text-xs mt-6">
          Demo application. Never enter real bank credentials.
        </p>

      </div>
    </main>
  );
}
