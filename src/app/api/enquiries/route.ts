import { getDb } from "@/db";
import { enquiries } from "@/db/schema";
import { createReference, validateEnquiry } from "@/lib/enquiry";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let payload: Record<string, unknown>;

  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return Response.json(
        { ok: false, message: "The enquiry form could not be read. Please try again." },
        { status: 400 },
      );
    }
    payload = parsed as Record<string, unknown>;
  } catch {
    return Response.json(
      { ok: false, message: "The enquiry form could not be read. Please try again." },
      { status: 400 },
    );
  }

  // Silent accept for bot submissions that fill the hidden field.
  if (typeof payload.website === "string" && payload.website.trim().length > 0) {
    return Response.json({ ok: true, reference: createReference() }, { status: 201 });
  }

  const { data, errors } = validateEnquiry(payload);

  if (!data) {
    return Response.json(
      {
        ok: false,
        message: "Please review the highlighted fields and try again.",
        errors,
      },
      { status: 422 },
    );
  }

  const reference = createReference();

  try {
    const [saved] = await getDb()
      .insert(enquiries)
      .values({
        reference,
        fullName: data.fullName,
        company: data.company,
        email: data.email,
        phone: data.phone,
        requirement: data.requirement,
        message: data.message,
        sourcePage: data.sourcePage ?? "contact",
      })
      .returning({ reference: enquiries.reference, createdAt: enquiries.createdAt });

    return Response.json(
      { ok: true, reference: saved.reference, receivedAt: saved.createdAt },
      { status: 201 },
    );
  } catch (error) {
    console.error("Unable to store enquiry", error);
    return Response.json(
      {
        ok: false,
        message:
          "Your enquiry could not be saved right now. Please call +91 98190 09963 or email soumit@desmi.net so we can respond directly.",
      },
      { status: 503 },
    );
  }
}
