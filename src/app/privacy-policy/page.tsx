import type { Metadata } from "next";
import { contactConfig } from "@/config/contact";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/metadata";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "How True Star Dry Cleaners handles contact enquiry details, communication consent, and optional analytics.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="border-b border-line bg-surface-soft py-14 md:py-20">
        <PageContainer>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Privacy Policy", href: "/privacy-policy" },
            ]}
          />
          <SectionHeading
            as="h1"
            eyebrow="Legal & Privacy"
            title="Privacy Policy"
            subtitle="Clear information about what details you share through this website and how they are used."
          />
        </PageContainer>
      </section>

      <section className="bg-white py-16 md:py-24">
        <PageContainer className="max-w-3xl space-y-10 text-base leading-[1.75] text-ink-secondary">
          <div>
            <h2 className="font-display text-2xl font-bold text-brand-black">
              1. Information You Provide
            </h2>
            <p className="mt-3">
              When you contact {siteConfig.name} by telephone, email, or our
              enquiry form, we collect only the details necessary to respond to
              your cleaning request—such as your name, mobile number, locality,
              service category, and optional item descriptions.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-brand-black">
              2. How Enquiry Forms Work
            </h2>
            <p className="mt-3">
              If automated email delivery is not configured on the hosting
              server, our enquiry and complaint forms prepare a local email
              draft inside your browser without saving personal data to a
              website database.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-brand-black">
              3. Use &amp; Sharing of Information
            </h2>
            <p className="mt-3">
              We use your contact details solely to provide estimates, confirm
              service suitability, or resolve garment-care enquiries. We do not
              sell customer details to third-party advertisers.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-brand-black">
              4. Analytics &amp; External Links
            </h2>
            <p className="mt-3">
              Optional measurement scripts (such as Google Analytics) are only
              loaded when explicitly configured by the business owner. External
              links—such as Google Maps directions—operate under their own
              privacy policies.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-brand-black">
              5. Contact Regarding Privacy
            </h2>
            <p className="mt-3">
              Questions about this policy may be emailed to{" "}
              <a
                href={contactConfig.emailHref}
                className="font-medium text-brand-black underline underline-offset-4"
              >
                {contactConfig.email}
              </a>{" "}
              or directed to our Mandi Road store address: {siteConfig.address.oneLine}.
            </p>
          </div>
        </PageContainer>
      </section>
    </>
  );
}
