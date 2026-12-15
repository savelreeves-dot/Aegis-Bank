
"use client";

import { useState } from "react";

export default function Cards() {
  const [frozen, setFrozen] = useState(false);

  return (
    <main className="min-h-screen p-8 max-w-5xl mx-auto">

      <h1 className="text-3xl font-bold text-cyan-400">
        Aegis Bank Cards
      </h1>

      <section className="mt-10 max-w-lg">

        <div className="rounded-3xl p-8 bg-gradient-to-br from-blue-950 to-cyan-700 shadow-xl">

          <h2 className="text-xl font-bold">
            AEGIS BANK
          </h2>

          <p className="mt-10 text-xl tracking-widest">
            DEMO •••• •••• •••• 4821
          </p>

          <div className="flex justify-between mt-8">
            <div>
              <p className="text-sm opacity-70">
                CARD HOLDER
              </p>
              <p className="font-bold mt-1">
                DEMO CUSTOMER
              </p>
            </div>

            <div>
              <p className="text-sm opacity-70">
                CARD TYPE
              </p>
              <p className="font-bold mt-1">
                DEMO
              </p>
            </div>
          </div>

        </div>

        <div className="panel mt-6">

          <h3 className="text-xl font-bold">
            Card Controls
          </h3>

          <p className="muted mt-3">
            Demo card status:
            {" "}{frozen ? "Frozen" : "Active"}
          </p>

          <button
            className="primary w-full mt-5"
            onClick={() => setFrozen(!frozen)}
          >
            {frozen ? "Unfreeze Demo Card" : "Freeze Demo Card"}
          </button>

          <p className="muted text-xs mt-4">
            This is a simulated card. It cannot be used
            at ATMs, stores, or payment terminals.
          </p>

        </div>

      </section>
    </main>
  );
}
