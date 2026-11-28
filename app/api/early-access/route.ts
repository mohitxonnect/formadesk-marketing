import { NextResponse } from "next/server";
import { z } from "zod";

const reservationSchema = z.object({
  email: z.string().trim().email("Enter a valid email address.").max(254),
  interest: z.enum(["early-access", "spec-sheet"]),
});

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ message: "Please submit a valid form." }, { status: 400 });
  }

  const result = reservationSchema.safeParse(payload);
  if (!result.success) {
    return NextResponse.json(
      { message: result.error.issues[0]?.message ?? "Please check your details and try again." },
      { status: 400 },
    );
  }

  const firstName = result.data.email.split("@")[0];
  return NextResponse.json({
    message:
      result.data.interest === "spec-sheet"
        ? `Thanks, ${firstName}. Your FormaDesk Pro spec sheet is on its way.`
        : `You’re on the list, ${firstName}. We’ll be in touch when the first batch is ready.`,
  });
}
