
"use client";

import { useState } from "react";

export default function Admin() {
  const [users] = useState(12);
  const [transactions] = useState(48);

  return (
    <main className="min-h-screen p-8 max-w-6xl mx-auto">

      <h1 className="text-3xl font-bold text-cyan-400">
        Aegis Bank Admin Demo
      </h1>

      <p className="muted mt-4">
        Illustrative administration dashboard.
      </p>

      <div className="grid md:grid-cols-3 gap-6 mt-10">

        <div className="panel">
          <p className="muted">Demo Users</p>
          <h2 className="text-4xl font-bold mt-3">
            {users}
          </h2>
        </div>

        <div className="panel">
          <p className="muted">Demo Transactions</p>
          <h2 className="text-4xl font-bold mt-3">
            {transactions}
          </h2>
        </div>

        <div className="panel">
          <p className="muted">System Status</p>
          <h2 className="text-2xl font-bold mt-3 text-cyan-400">
            Demo Online
          </h2>
        </div>

      </div>

      <section className="panel mt-10">
        <h2 className="text-xl font-bold">
          Administration
        </h2>

        <p className="muted mt-4">
          This page displays sample statistics only.
          It does not manage real users, funds, or bank
          accounts. Production admin access must be
          protected by server-side authorization.
        </p>
      </section>

    </main>
  );
}
