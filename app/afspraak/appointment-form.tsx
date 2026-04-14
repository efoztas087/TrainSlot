"use client";

import { FormEvent, useState } from "react";

type Status = "idle" | "loading" | "error";

export function AppointmentForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string>("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");
    setError("");

    const formData = new FormData(event.currentTarget);

    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      service: String(formData.get("service") ?? ""),
      date: String(formData.get("date") ?? ""),
      notes: String(formData.get("notes") ?? ""),
      amount: Number(formData.get("amount") ?? "0")
    };

    const response = await fetch("/api/payments/mollie/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = (await response.json()) as { checkoutUrl?: string; error?: string };

    if (!response.ok || !data.checkoutUrl) {
      setStatus("error");
      setError(data.error ?? "Betaling kon niet worden gestart.");
      return;
    }

    window.location.href = data.checkoutUrl;
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3 rounded-xl border border-slate-200 bg-white p-5">
      <h2 className="text-xl font-semibold">Werkplaats afspraak</h2>

      <input required name="name" placeholder="Naam" className="w-full rounded-md border border-slate-300 p-2" />
      <input
        required
        type="email"
        name="email"
        placeholder="E-mailadres"
        className="w-full rounded-md border border-slate-300 p-2"
      />
      <input name="phone" placeholder="Telefoonnummer" className="w-full rounded-md border border-slate-300 p-2" />

      <select required name="service" className="w-full rounded-md border border-slate-300 p-2">
        <option value="">Kies dienst</option>
        <option value="Kleine beurt">Kleine beurt</option>
        <option value="Grote beurt">Grote beurt</option>
        <option value="Diagnose">Diagnose</option>
        <option value="Reparatie">Reparatie</option>
      </select>

      <input required type="date" name="date" className="w-full rounded-md border border-slate-300 p-2" />
      <textarea name="notes" rows={3} placeholder="Extra toelichting" className="w-full rounded-md border border-slate-300 p-2" />

      <div>
        <label className="mb-1 block text-sm text-slate-700">Aanbetaling (€)</label>
        <input
          required
          type="number"
          min="1"
          step="0.01"
          name="amount"
          defaultValue="25"
          className="w-full rounded-md border border-slate-300 p-2"
        />
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="rounded-md bg-orange-500 px-4 py-2 font-semibold text-white disabled:opacity-60"
      >
        {status === "loading" ? "Doorsturen naar iDEAL..." : "Plan afspraak & betaal met iDEAL"}
      </button>

      {status === "error" && <p className="text-sm text-red-600">{error}</p>}
    </form>
  );
}
