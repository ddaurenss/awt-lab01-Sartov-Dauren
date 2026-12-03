"use client";
import { useActionState } from "react";
import { login } from "./actions";

export default function LoginPage() {
  const [state, action, pending] = useActionState(login, undefined);
  return <section className="mx-auto max-w-md rounded-xl border bg-white p-8 shadow-sm">
    <h1 className="mb-2 text-2xl font-bold">Sign in</h1>
    <p className="mb-6 text-sm text-zinc-600">Use your course catalog account.</p>
    <form action={action} className="space-y-4">
      <label className="block text-sm font-medium">E-mail
        <input name="email" type="email" required autoComplete="username" defaultValue={state?.email}
          className="mt-1 block w-full rounded-md border px-3 py-2" />
      </label>
      <label className="block text-sm font-medium">Password
        <input name="password" type="password" required autoComplete="current-password"
          className="mt-1 block w-full rounded-md border px-3 py-2" />
      </label>
      {state?.error && <p role="alert" className="text-sm text-red-700">{state.error}</p>}
      <button disabled={pending} className="w-full rounded-md bg-red-600 px-4 py-2 font-semibold text-white disabled:opacity-60">
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  </section>;
}
