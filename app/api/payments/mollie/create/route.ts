import { NextResponse } from "next/server";
import { z } from "zod";

const appointmentSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  service: z.string().min(2),
  date: z.string().min(4),
  notes: z.string().optional(),
  amount: z.number().positive()
});

const mollieUrl = "https://api.mollie.com/v2/payments";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = appointmentSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Ongeldige afspraakgegevens." }, { status: 400 });
  }

  const apiKey = process.env.MOLLIE_API_KEY;
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

  if (!apiKey) {
    return NextResponse.json(
      {
        error: "MOLLIE_API_KEY ontbreekt. Voeg deze toe in je omgeving om iDEAL-betalingen te activeren."
      },
      { status: 500 }
    );
  }

  const amountValue = parsed.data.amount.toFixed(2);
  const description = `MotoFix afspraak - ${parsed.data.service} (${parsed.data.date})`;

  const mollieResponse = await fetch(mollieUrl, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      amount: { currency: "EUR", value: amountValue },
      description,
      method: "ideal",
      redirectUrl: `${appUrl}/afspraak?status=betaald`,
      webhookUrl: `${appUrl}/api/payments/mollie/webhook`,
      metadata: {
        customerName: parsed.data.name,
        customerEmail: parsed.data.email,
        customerPhone: parsed.data.phone,
        service: parsed.data.service,
        date: parsed.data.date,
        notes: parsed.data.notes ?? ""
      }
    })
  });

  const payment = (await mollieResponse.json()) as {
    _links?: { checkout?: { href?: string } };
    detail?: string;
  };

  if (!mollieResponse.ok || !payment._links?.checkout?.href) {
    return NextResponse.json({ error: payment.detail ?? "Aanmaken betaling mislukt." }, { status: 500 });
  }

  return NextResponse.json({ checkoutUrl: payment._links.checkout.href });
}
