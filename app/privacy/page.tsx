import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/PageHero";
import { Section, Prose } from "@/components/Section";
import { SITE_EMAIL, SITE_NAME } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Privacy Policy | Lawson Forensic",
  description: "Privacy policy for Lawson Forensic website visitors and clients. U.S. privacy practices.",
  path: "/privacy",
  noindex: true,
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy Policy" breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy" }]} />
      <Section>
        <Prose>
          <p className="text-sm text-slate-muted">Last updated: June 2025</p>
          <h2>Who we are</h2>
          <p>
            {SITE_NAME} ({SITE_EMAIL}) is the data controller for personal data collected
            through this website and in connection with forensic accounting engagements.
          </p>
          <h2>What data we collect</h2>
          <p>
            We may collect: name, organization, email, phone, and matter details submitted
            via our contact form; technical data such as IP address and browser type when
            you use our website; and cookie data as described in our{" "}
            <Link href="/cookies" className="text-copper hover:underline">
              Cookie Policy
            </Link>
            .
          </p>
          <h2>Lawful basis and purposes</h2>
          <p>
            We process personal data to respond to inquiries (legitimate interests /
            pre-contract), to perform professional services you retain us for (contract), and to
            comply with legal obligations. We do not sell personal data.
          </p>
          <h2>Retention</h2>
          <p>
            Inquiry data is retained only as long as needed to assess and respond to your
            inquiry, and in line with professional record-keeping requirements where an
            engagement proceeds.
          </p>
          <h2>Your rights</h2>
          <p>
            Under applicable U.S. privacy laws you may have rights of access, correction,
            deletion, and opt-out where applicable. Contact {SITE_EMAIL} to exercise
            these rights.
          </p>
          <h2>International transfers</h2>
          <p>
            Data is processed within the United States where possible. If third-party tools process
            data outside the U.S., we use appropriate safeguards.
          </p>
          <h2>Contact</h2>
          <p>
            Questions: <a href={`mailto:${SITE_EMAIL}`} className="text-copper hover:underline">{SITE_EMAIL}</a>
          </p>
        </Prose>
      </Section>
    </>
  );
}
