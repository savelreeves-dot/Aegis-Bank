
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen p-8 bg-[#07111f] text-white">

      <nav className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-cyan-400">
          AEGIS BANK
        </h1>

        <Link
          href="/login"
          className="bg-cyan-500 text-black px-6 py-3 rounded-xl font-bold"
        >
          Login
        </Link>
      </nav>

      <section className="max-w-6xl mx-auto mt-20">

        <h2 className="text-5xl font-bold">
          Banking Made Simple.
        </h2>

        <p className="text-gray-400 mt-5 text-lg">
          Experience modern digital banking with
          Aegis Bank Demo.
        </p>

        <Link
          href="/login"
          className="inline-block mt-8 bg-cyan-500 text-black px-8 py-4 rounded-xl font-bold"
        >
          Open Dashboard
        </Link>

        <div className="bg-[#101f31] p-8 rounded-2xl mt-12">
          <p className="text-gray-400">
            Demo Account Balance
          </p>

          <h3 className="text-4xl font-bold mt-3">
            $2,500.00
          </h3>

          <p className="text-cyan-400 mt-3">
            USD Demo Wallet
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-10">

          <div className="bg-[#101f31] p-6 rounded-xl">
            <h3 className="text-xl font-bold">
              Online Banking
            </h3>
            <p className="text-gray-400 mt-3">
              View your demo account.
            </p>
          </div>

          <div className="bg-[#101f31] p-6 rounded-xl">
            <h3 className="text-xl font-bold">
              Transfers
            </h3>
            <p className="text-gray-400 mt-3">
              Explore transfer screens.
            </p>
          </div>

          <div className="bg-[#101f31] p-6 rounded-xl">
            <h3 className="text-xl font-bold">
              Cards
            </h3>
            <p className="text-gray-400 mt-3">
              Explore demo card controls.
            </p>
          </div>

        </div>

        <p className="text-gray-500 text-sm mt-12">
          Aegis Bank is a fictional demo bank.
          No real money or cards are connected.
        </p>

      </section>
    </main>
  );
}
