"use client";

import { FormEvent, useState } from "react";

type SubmitState = "idle" | "loading" | "success" | "error";

export function ContactForm() {
  const [state, setState] = useState<SubmitState>("idle");

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setState("loading");

    const formData = new FormData(event.currentTarget);
    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      message: String(formData.get("message") ?? "")
    };

    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    if (response.ok) {
      setState("success");
      event.currentTarget.reset();
      return;
    }

    setState("error");
  };

  return (
    <form onSubmit={onSubmit} className="space-y-3 rounded-xl border border-slate-200 bg-white p-5">
      <h2 className="text-xl font-semibold">Contactformulier</h2>

      <input
        required
        name="name"
        placeholder="Naam"
        className="w-full rounded-md border border-slate-300 p-2"
      />
      <input
        required
        type="email"
        name="email"
        placeholder="E-mailadres"
        className="w-full rounded-md border border-slate-300 p-2"
      />
      <textarea
        required
        name="message"
        placeholder="Je vraag of bericht"
        rows={5}
        className="w-full rounded-md border border-slate-300 p-2"
      />

      <button
        type="submit"
        disabled={state === "loading"}
        className="rounded-md bg-orange-500 px-4 py-2 font-semibold text-white disabled:opacity-60"
      >
        {state === "loading" ? "Verzenden..." : "Verstuur bericht"}
      </button>

      {state === "success" && <p className="text-sm text-emerald-600">Bedankt! We nemen snel contact op.</p>}
      {state === "error" && <p className="text-sm text-red-600">Er ging iets mis. Probeer het opnieuw.</p>}
    </form>
  );
}
