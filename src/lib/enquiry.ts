export const REQUIREMENT_OPTIONS = [
  "Sheet metal enclosure",
  "Electrical / control panel",
  "Laser cutting job work",
  "CNC bending job work",
  "Welding & fabrication",
  "Laser welding",
  "Structural assembly",
  "Railway / locomotive components",
  "Other manufacturing requirement",
] as const;

export type EnquiryInput = {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  requirement: string;
  message: string;
};

export type ValidatedEnquiry = EnquiryInput & { sourcePage?: string };

export const FIELD_LIMITS = {
  fullName: 120,
  company: 160,
  email: 200,
  phone: 40,
  requirement: 120,
  message: 4000,
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
const PHONE_PATTERN = /^[+\d][\d\s\-()]{6,24}$/;

function asText(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

/** Shared field validation used by the client form and the API route. */
export function validateEnquiry(input: unknown): {
  data?: ValidatedEnquiry;
  errors: Partial<Record<keyof EnquiryInput | "form", string>>;
} {
  const errors: Partial<Record<keyof EnquiryInput | "form", string>> = {};

  if (!input || typeof input !== "object") {
    return { errors: { form: "The enquiry form could not be read. Please try again." } };
  }

  const raw = input as Record<string, unknown>;
  const data: EnquiryInput = {
    fullName: asText(raw.fullName),
    company: asText(raw.company),
    email: asText(raw.email),
    phone: asText(raw.phone),
    requirement: asText(raw.requirement),
    message: asText(raw.message),
  };

  if (data.fullName.length < 2) {
    errors.fullName = "Please enter your full name.";
  } else if (data.fullName.length > FIELD_LIMITS.fullName) {
    errors.fullName = "Please keep the name under 120 characters.";
  }

  if (data.company.length < 2) {
    errors.company = "Please enter your company name.";
  } else if (data.company.length > FIELD_LIMITS.company) {
    errors.company = "Please keep the company name under 160 characters.";
  }

  if (!EMAIL_PATTERN.test(data.email)) {
    errors.email = "Please enter a valid business email address.";
  } else if (data.email.length > FIELD_LIMITS.email) {
    errors.email = "Please keep the email under 200 characters.";
  }

  if (!PHONE_PATTERN.test(data.phone)) {
    errors.phone = "Please enter a reachable phone number, including country code if required.";
  }

  if (!data.requirement || !REQUIREMENT_OPTIONS.some((option) => option === data.requirement)) {
    errors.requirement = "Please select a valid manufacturing requirement.";
  }

  if (data.message.length > FIELD_LIMITS.message) {
    errors.message = "Please keep the description under 4000 characters.";
  }

  const sourcePage = asText(raw.sourcePage).slice(0, 80);

  if (Object.keys(errors).length > 0) {
    return { errors };
  }

  return { data: { ...data, sourcePage: sourcePage || "contact" }, errors };
}

export function createReference(): string {
  const stamp = Date.now().toString(36).toUpperCase().slice(-6);
  const random = Math.random().toString(36).toUpperCase().slice(2, 6);
  return `DES-${stamp}${random}`;
}
