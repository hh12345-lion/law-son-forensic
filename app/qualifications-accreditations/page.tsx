import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Section, Prose } from "@/components/Section";
import { CTASection } from "@/components/CTASection";
import { photoFor } from "@/lib/page-photos";

export const metadata = buildMetadata({
  // Previously: title: "Qualifications & Accreditations | Lawson Forensic USA"
  title: "Expert Evidence Standards | Lawson Forensic USA",
  description:
    // Previously: listed professional credentials that are not held.
    "The rules our expert reports are prepared to: Federal Rule of Evidence 702, Federal Rule of Civil Procedure 26 and state expert evidence rules.",
  path: "/qualifications-accreditations",
});

export default function QualificationsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          {
            name: "Expert Evidence Standards",
            path: "/qualifications-accreditations",
          },
        ])}
      />
      <PageHero
        photo={photoFor("/qualifications-accreditations")}
        title="Expert Evidence Standards"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Expert Evidence Standards" },
        ]}
      />

      <Section>
        <Prose>
          {/* Removed 28 December 2026 at the owner's request: these credentials and memberships are not held.
          <h2>Professional Qualifications</h2>
          <h3>CPA (Certified Public Accountant)</h3>
          <p>
            The primary U.S. accounting credential and the baseline qualification
            for forensic accounting and expert witness work in federal and state
            proceedings.
          </p>
          <h3>CFF (Certified in Financial Forensics)</h3>
          <p>
            AICPA specialist credential for forensic accounting, demonstrating
            expertise in fraud investigation, litigation support, and dispute
            resolution.
          </p>
          <h3>CFE (Certified Fraud Examiner)</h3>
          <p>
            Awarded by the Association of Certified Fraud Examiners (ACFE), the
            primary global credential for fraud investigation and forensic
            accounting specialists.
          </p>
          <h3>ABV / CVA (Business Valuation)</h3>
          <p>
            Accredited in Business Valuation (ABV) or Certified Valuation Analyst
            (CVA) credentials supporting contentious and non-contentious business
            and equity valuations in litigation.
          </p>

          <h2>Professional Memberships</h2>
          <h3>AICPA</h3>
          <p>
            Member of the American Institute of Certified Public Accountants,
            adhering to professional standards for forensic and litigation
            support services.
          </p>
          <h3>ACFE</h3>
          <p>
            Member of the Association of Certified Fraud Examiners, with access
            to continuing education in fraud detection and investigation
            methodology.
          </p>
          <h3>NACVA</h3>
          <p>
            Affiliation with valuation and forensic accounting communities
            supporting court-facing business valuation work.
          </p>
          */}

          <h2>Court rules we work to</h2>
          <h3>Federal Rule of Evidence 702</h3>
          <p>
            Expert reports are prepared to meet FRE 702 and Daubert standards,
            with transparent methodology, reliable data, and conclusions tied to
            the facts of the case.
          </p>
          <h3>Federal Rule of Civil Procedure 26</h3>
          <p>
            In federal civil cases, an expert&apos;s written report must set out
            every opinion and the reasons for it, the facts considered, the
            expert&apos;s own qualifications, past testimony, and fees.
          </p>
          <h3>State Expert Evidence Rules</h3>
          <p>
            We comply with applicable state expert evidence rules and court
            requirements in the jurisdictions where we are retained.
          </p>
          <h2>Before you retain an expert</h2>
          <p>
            Ask for the CV of the person who would sign the report. Check any
            license or credential with the body that issued it, and ask about
            past testimony and conflicts of interest.
          </p>

          {/* Removed 28 December 2026: not confirmed.
          <h2>Continuing Professional Development</h2>
          <p>
            Lawson Forensic maintains active professional development, staying
            current with accounting standards, procedural rules, relevant case
            law, and forensic methodology developments.
          </p>
          */}
        </Prose>
      </Section>

      <CTASection />
    </>
  );
}
