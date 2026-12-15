
"use client";

import { useState } from "react";

export default function Transfers() {
  const [country, setCountry] = useState("United States");
  const [currency, setCurrency] = useState("USD");
  const [amount, setAmount] = useState("");
  const [recipient, setRecipient] = useState("");
  const [message, setMessage] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();

    if (Number(amount) <= 0) {
      setMessage("Enter a valid amount.");
      return;
    }

    setMessage(
      `Demo transfer prepared for ${recipient}, ${country}. No money was sent.`
    );
  }

  return (
    <main className="min-h-screen p-8 max-w-4xl mx-auto">

      <h1 className="text-3xl font-bold text-cyan-400">
        Aegis Bank
      </h1>

      <section className="panel mt-10">

        <h2 className="text-2xl font-bold">
          International Transfer
        </h2>

        <p className="muted mt-3">
          Simulated transfer form only.
        </p>

        <form onSubmit={submit} className="space-y-5 mt-8">

          <label className="block">
            Recipient name
            <input
              className="mt-2"
              required
              value={recipient}
              onChange={e => setRecipient(e.target.value)}
            />
          </label>

          <label className="block">
            Destination country
            <select
              className="mt-2"
              value={country}
              onChange={e => setCountry(e.target.value)}
            >
              <option>United States</option>
              <option>United Kingdom</option>
              <option>Canada</option>
              <option>Australia</option>
              <option>Germany</option>
              <option>France</option>
              <option>Nigeria</option>
              <option>Ghana</option>
            </select>
          </label>

          <label className="block">
            Currency
            <select
              className="mt-2"
              value={currency}
              onChange={e => setCurrency(e.target.value)}
            >
              <option>USD</option>
              <option>GBP</option>
              <option>EUR</option>
              <option>NGN</option>
            </select>
          </label>

          <label className="block">
            Amount
            <input
              className="mt-2"
              type="number"
              min="0.01"
              step="0.01"
              required
              value={amount}
              onChange={e => setAmount(e.target.value)}
            />
          </label>

          <button className="primary w-full">
            Prepare Demo Transfer
          </button>

        </form>

        {message && (
          <p className="text-cyan-300 mt-5">
            {message}
          </p>
        )}

      </section>
    </main>
  );
}
