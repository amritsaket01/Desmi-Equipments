import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { COMPANY } from "@/content/company";

export default function NotFound() {
  return (
    <section className="section bg-navy pt-40 sm:pt-44">
      <div className="container-page">
        <div className="rise max-w-2xl rounded-xl bg-pearl p-8 shadow-xl sm:p-10">
          <p className="eyebrow">404 — Page not found</p>
          <h1 className="mt-4 text-[clamp(1.9rem,4vw,2.9rem)] leading-tight">
            This page is not part of our website.
          </h1>
          <p className="mt-4 text-[1rem] leading-relaxed text-ink">
            The page you followed may have moved or the address may be incorrect. Use the
            navigation above, or contact our team directly for manufacturing enquiries.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link href="/" className="btn-primary">
              Back to homepage
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/contact" className="btn-outline">
              Contact us
            </Link>
          </div>
          <a
            href={`tel:${COMPANY.phoneHref}`}
            className="mt-5 inline-flex items-center gap-2 text-[0.92rem] font-medium text-navy hover:text-sky-deep"
          >
            <Phone className="h-4 w-4 text-sky" aria-hidden="true" />
            {COMPANY.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
