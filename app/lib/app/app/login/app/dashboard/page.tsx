
"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [balance, setBalance] = useState(2500);
  const [amount, setAmount] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function load() {
      const { data } = await supabase.auth.getUser();

      if (!data.user) {
        router.push("/login");
        return;
      }

      setEmail(data.user.email || "");
    }

    load();
  }, [router]);

  function transaction(type: "Credit" | "Debit") {
    const value = Number(amount);

    if (!value || value <= 0) {
      setMessage("Enter a valid amount.");
      return;
    }

    if (type === "Debit" && value > balance) {
      setMessage("Insufficient demo balance.");
      return;
    }

    setBalance(
      type === "Credit"
        ? balance + value
        : balance - value
    );

    setHistory(prev => [
      `${type}: $${value.toFixed(2)}`,
      ...prev
    ]);

    setAmount("");
    setMessage("Demo transaction successful.");
  }

  async function logout() {
    await supabase.auth.signOut();
    router.push("/login");
  }

  return (
    <main className="min-h-screen p-6 md:p-12 max-w-6xl mx-auto">

      <header className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-cyan-400">
          AEGIS BANK
        </h1>

        <button className="secondary" onClick={logout}>
          Logout
        </button>
      </header>

      <p className="muted mt-6">
        Welcome {email}
      </p>

      <div className="mt-6 p-8 rounded-2xl bg-[#101f31]">

        <p className="muted">
          Demo Account Balance
        </p>

        <h2 className="text-5xl font-bold mt-3">
          ${balance.toLocaleString("en-US", {
            minimumFractionDigits: 2
          })}
        </h2>

        <p className="text-cyan-400 mt-3">
          USD Demo Wallet
        </p>

      </div>

      <div className="grid md:grid-cols-2 gap-6 mt-8">

        <section className="panel">

          <h2 className="text-xl font-bold">
            Demo Credit / Debit
          </h2>

          <input
            className="mt-5"
            type="number"
            placeholder="Enter amount"
            value={amount}
            onChange={e => setAmount(e.target.value)}
          />

          <div className="flex gap-4 mt-5">

            <button
              className="primary flex-1"
              onClick={() => transaction("Credit")}
            >
              Credit Demo
            </button>

            <button
              className="secondary flex-1"
              onClick={() => transaction("Debit")}
            >
              Debit Demo
            </button>

          </div>

          {message && (
            <p className="text-cyan-300 mt-4">
              {message}
            </p>
          )}

        </section>

        <section className="panel">

          <h2 className="text-xl font-bold">
            Recent Activity
          </h2>

          <div className="mt-5 space-y-4">
            {history.length === 0
              ? <p className="muted">No activity yet.</p>
              : history.map((item, index) => (
                  <p key={index} className="border-b border-slate-700 pb-3">
                    {item}
                  </p>
                ))
            }
          </div>

        </section>

      </div>

      <p className="muted text-xs mt-8">
        All balances and transactions shown here are simulated.
      </p>

    </main>
  );
}
