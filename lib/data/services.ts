import type { FAQ } from "./faq";
import { depth } from "./depth";

export type ServiceContentBlock =
  | { type: "prose"; heading?: string; paragraphs: string[] }
  | { type: "list"; heading: string; items: string[] }
  | {
      type: "table";
      heading: string;
      columns: string[];
      rows: string[][];
    }
  | { type: "sources"; heading: string; links: { label: string; href: string }[] };

export type Service = {
  id: string;
  title: string;
  /** Page heading, when it should say more than the menu name. */
  h1?: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
  blocks: ServiceContentBlock[];
};

export const services: Service[] = [
  {
    id: "expert-witness",
    title: "Expert Witness Reports",
    h1: "Forensic accountant expert witness",
    description:
      "Independent forensic accounting expert witness reports for federal and state litigation, arbitration, and dispute resolution.",
    // Previously: metaTitle: "Expert Witness Reports | Lawson Forensic USA",
    metaTitle: "Forensic Accountant Expert Witness",
    metaDescription:
      // Previously: "Forensic accounting expert witness reports for U.S. civil, commercial, and family litigation. Daubert-ready methodology and clear courtroom testimony."
      "What a forensic accountant expert witness does, what a federal expert report must contain, and how Rule 702 and Daubert challenges work.",
    blocks: [
      {
        type: "prose",
        heading: "Court-Ready Expert Witness Reports",
        paragraphs: [
          "Lawson Forensic provides independent forensic accounting expert witness services for matters in U.S. federal and state courts. Our reports follow applicable procedural rules, including Federal Rule of Evidence 702 and state expert evidence standards, with transparent methodology and conclusions designed to withstand Daubert scrutiny and cross-examination.",
        ],
      },
      {
        type: "prose",
        heading: "Jointly Retained & Court-Appointed Experts",
        paragraphs: [
          "We accept party-retained and jointly retained expert appointments, as well as court-appointed expert roles where appropriate. In jointly retained matters, we maintain independence throughout and work from a clearly agreed scope of engagement.",
        ],
      },
      {
        type: "list",
        heading: "What Our Expert Reports Cover",
        items: [
          "Forensic accounting opinions and financial reconstruction",
          "Business and share valuation",
          "Shareholder and partnership dispute analysis",
          "Loss of profits and damages quantification",
          "Fraud loss and asset tracing support",
          "Marital dissolution business valuation and income analysis",
          "Lost earnings and economic damages (personal injury)",
          "Bankruptcy and solvency analysis",
        ],
      },
      {
        type: "table",
        heading: "The Expert Report Process",
        columns: ["Stage", "Lawson Forensic Action", "Typical Timeline"],
        rows: [
          // Previously: ["Initial inquiry", "Assess scope, check conflicts, confirm availability", "Same day"],
          ["Initial inquiry", "Assess scope, check conflicts, confirm availability", "Before retention"],
          // Previously: ["Engagement letter", "Review scope, raise queries if needed", "Within 2 days"],
          ["Engagement letter", "Review scope, raise queries if needed", "Before work starts"],
          ["Document review", "Analyze financial records and supporting materials", "1 to 4 weeks"],
          ["Draft report", "Prepare expert report for review", "2 to 4 weeks"],
          ["Finalize", "Incorporate factual corrections, finalize", "1 to 2 weeks"],
          ["Deposition & trial", "Testify and respond to discovery as directed", "As scheduled"],
        ],
      },
      {
        type: "prose",
        heading: "Independence & Objectivity",
        paragraphs: [
          "Our opinions reflect our honest independent view of the financial issues. We advise retaining counsel promptly if our preliminary view may be adverse to the retaining party, because early clarity supports better case strategy.",
        ],
      },
    ],
  },
  {
    id: "fraud-investigation",
    title: "Fraud Investigation",
    h1: "Fraud investigation for law firms and businesses",
    description:
      "Independent forensic investigations into suspected fraud, embezzlement, and financial misconduct for U.S. counsel and businesses.",
    // Previously: metaTitle: "Fraud Investigation | Lawson Forensic USA",
    metaTitle: "Fraud Investigation Accountant for Law Firms",
    metaDescription:
      // Previously: "Independent forensic fraud investigations for law firms and businesses, with evidence-quality reporting and attorney-client privilege where engaged through counsel."
      "How forensic accountants investigate fraud for law firms: common schemes and tests, first steps to protect evidence, and how the loss is measured.",
    blocks: [
      {
        type: "prose",
        heading: "Independent Forensic Investigations",
        paragraphs: [
          "Lawson Forensic conducts independent financial investigations for law firms, businesses, and insurers across the United States, working under attorney-client privilege where engaged through counsel to protect findings from premature disclosure.",
        ],
      },
      {
        type: "list",
        heading: "What We Investigate",
        items: [
          "Suspected employee fraud or embezzlement",
          "Unexplained financial transactions or irregularities",
          "Business disputes where financial records are contested",
          "Pre-litigation fact-finding to assess claim strength",
          "Insurance claim investigation (fraud or quantum)",
          "Internal investigations prior to regulatory or government engagement",
        ],
      },
      {
        type: "prose",
        heading: "Attorney-Client Privilege",
        paragraphs: [
          "Where engaged through counsel, investigation work may be protected by attorney-client privilege until the client decides to disclose, supporting informed strategy before litigation is filed.",
        ],
      },
      {
        type: "prose",
        heading: "Preliminary Assessments",
        paragraphs: [
          "In urgent situations, particularly where a temporary restraining order or preliminary injunction is being considered, we can provide a rapid preliminary assessment of the financial evidence.",
        ],
      },
    ],
  },
  {
    id: "asset-tracing",
    title: "Asset Tracing",
    h1: "Asset tracing and commingled funds",
    description:
      "Tracing diverted funds and reconstructing financial flows to support recovery and forfeiture proceedings.",
    // Previously: metaTitle: "Asset Tracing | Lawson Forensic USA",
    metaTitle: "Asset Tracing Expert: Commingled Funds and Hidden Assets",
    metaDescription:
      // Previously: "Forensic asset tracing and fund flow reconstruction for civil fraud recovery, bankruptcy, and commercial disputes in the United States."
      "How a forensic accountant traces commingled funds, with a worked example of three tracing methods, the records to request and signs of hidden assets.",
    blocks: [
      {
        type: "prose",
        paragraphs: [
          "Lawson Forensic traces diverted funds and reconstructs financial flows from primary records, supporting TRO and preliminary injunction applications, civil recovery actions, and bankruptcy-related claims.",
          "Our work includes bank statement analysis, identification of related-party transfers, and chronologies linking transactions to alleged misconduct.",
        ],
      },
      {
        type: "list",
        heading: "Typical retentions",
        items: [
          "Tracing corporate funds diverted to related accounts",
          "Identifying assets acquired with misappropriated funds",
          "Supporting civil fraud and recovery litigation",
          "Bankruptcy fraudulent transfer and preference analysis",
        ],
      },
    ],
  },
  {
    id: "business-valuation",
    title: "Business Valuation",
    h1: "Business valuation expert witness",
    description:
      "Contentious business and equity valuations with clear, litigation-ready methodology for disputes and marital dissolution.",
    // Previously: metaTitle: "Business Valuation | Lawson Forensic USA",
    metaTitle: "Business Valuation Expert Witness for Litigation",
    metaDescription:
      // Previously: "Contentious business, share, and partnership valuations with transparent, court-ready methodology for U.S. litigation."
      "How a business valuation expert witness works: fair value and fair market value, the three approaches, discounts, and a worked example.",
    blocks: [
      {
        type: "prose",
        paragraphs: [
          "We provide business and equity valuations for commercial disputes, shareholder and partnership claims, and marital dissolution proceedings across the United States.",
          "Methodology is selected for the specific matter and business type: income approach, discounted cash flow, or asset-based methods as appropriate, with clear explanation for the trier of fact.",
        ],
      },
      {
        type: "list",
        heading: "Matters we value",
        items: [
          "Closely held and owner-managed businesses",
          "Shareholder, oppression, and derivative disputes",
          "Marital dissolution business interests",
          "Purchase price adjustment and breach of warranty disputes",
          "Partnership buyout and dissolution matters",
        ],
      },
    ],
  },
  {
    id: "loss-quantification",
    title: "Loss & Damages Quantification",
    h1: "Lost profits and damages expert",
    description:
      "Loss of profits, business interruption, consequential damages, and commercial dispute quantum analysis.",
    // Previously: metaTitle: "Loss & Damages Quantification | Lawson Forensic USA",
    metaTitle: "Lost Profits Expert Witness and Damages Calculation",
    metaDescription:
      // Previously: "Loss of profits, business interruption, and damages quantification for commercial disputes and insurance claims in the United States."
      "How lost profits damages are calculated, with a worked example, the main methods, and the mistakes that get lost profits reports challenged.",
    blocks: [
      {
        type: "prose",
        paragraphs: [
          "Lawson Forensic quantifies financial loss and damages in commercial disputes, including loss of profits, business interruption, consequential damages, and additional costs arising from breach of contract or tort.",
          "Analysis is based on financial records, counterfactual scenarios, and assumptions stated transparently so the court or arbitrator can follow the reasoning.",
        ],
      },
      {
        type: "list",
        // Previously: heading: "Common instructions",
        heading: "Common assignments",
        items: [
          "Loss of profits following breach of contract",
          "Business interruption and consequential damages",
          "Shareholder and partnership dispute quantum",
          "Professional negligence damages quantification",
          "Insurance policy quantum and coverage disputes",
        ],
      },
    ],
  },
  {
    id: "family-matrimonial",
    title: "Family & Marital Dissolution Accounting",
    h1: "Forensic accountant for divorce",
    description:
      "Marital dissolution financial analysis, business valuation, income reconstruction, and hidden asset investigation.",
    // Previously: metaTitle: "Marital Dissolution Forensic Accounting | Lawson Forensic USA",
    metaTitle: "Divorce Forensic Accountant: Income and Business Value",
    metaDescription:
      // Previously: "Forensic accounting for marital dissolution: business valuation, income analysis, lifestyle review, and hidden asset investigation."
      "What a forensic accountant does in a divorce: finding real income, valuing a business, personal goodwill, and checking spending for hidden assets.",
    blocks: [
      {
        type: "prose",
        paragraphs: [
          "We provide forensic accounting in marital dissolution proceedings, including business valuation, income reconstruction, hidden asset and income investigation, add-backs analysis, and liquidity assessment.",
          "We accept party-retained and jointly retained expert appointments in family court matters.",
        ],
      },
      {
        type: "list",
        heading: "Services in family matters",
        items: [
          "Marital business valuation",
          "Income analysis and add-backs",
          "Financial disclosure review",
          "Lifestyle and cash flow analysis",
          "Liquidity and distribution planning support",
        ],
      },
    ],
  },
];

export function getService(id: string): Service | undefined {
  return services.find((s) => s.id === id);
}

/** Page content: the service's own blocks, then the guidance in depth.ts. */
export function getServiceBlocks(service: Service): ServiceContentBlock[] {
  return [...service.blocks, ...(depth[service.id]?.blocks ?? [])];
}

export function getServiceFaqs(id: string): FAQ[] {
  return depth[id]?.faqs ?? [];
}

export function servicePath(id: string): string {
  return `/services/${id}`;
}
