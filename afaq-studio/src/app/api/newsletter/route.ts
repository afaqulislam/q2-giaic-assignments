import { NextResponse } from "next/server";

type NewsletterPayload = {
  email?: unknown;
};

export async function POST(request: Request) {
  let payload: NewsletterPayload;

  try {
    payload = (await request.json()) as NewsletterPayload;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const email = typeof payload.email === "string" ? payload.email.trim() : "";

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: "A valid email is required." },
      { status: 400 }
    );
  }

  // This is where a production app would add the address to a mailing list.
  // The form is wired end-to-end so validation and submission can be tested.

  return NextResponse.json({ ok: true });
}
