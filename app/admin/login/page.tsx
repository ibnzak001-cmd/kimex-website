import { Lock } from "lucide-react";
import { site } from "@/lib/site";
import { login } from "./actions";

export const metadata = { title: "Admin login", robots: { index: false } };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <main className="flex min-h-[70vh] items-center justify-center p-6">
      <form
        action={login}
        className="w-full max-w-sm space-y-4 rounded-3xl bg-white p-8 shadow-xl ring-1 ring-slate-200"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white">
          <Lock aria-hidden className="h-6 w-6" />
        </span>
        <div>
          <h1 className="text-2xl font-extrabold">{site.name} Admin</h1>
          <p className="text-slate-600">
            Enter your password to manage bookings.
          </p>
        </div>

        {error && (
          <p role="alert" className="rounded-xl bg-red-50 p-3 text-red-700">
            Wrong password. Please try again.
          </p>
        )}

        <input
          type="password"
          name="password"
          required
          autoFocus
          autoComplete="current-password"
          placeholder="Password"
          className="w-full rounded-xl border border-slate-300 bg-white p-3 text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
        />
        <button className="w-full rounded-xl bg-accent-500 p-3 font-bold text-slate-950 hover:bg-accent-400">
          Sign in
        </button>
      </form>
    </main>
  );
}
