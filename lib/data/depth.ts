import type { FAQ } from "./faq";
import type { ServiceContentBlock } from "./services";

/**
 * Main guidance for the service and practice pages, added 28 December 2026.
 * Every worked example uses made-up figures and says so. Statutes were checked at law.cornell.edu on that date.
 */
const LII = "https://www.law.cornell.edu";
const FRE702 = { label: "Federal Rule of Evidence 702", href: `${LII}/rules/fre/rule_702` };

export type Depth = { blocks: ServiceContentBlock[]; faqs: FAQ[] };

export const depth: Record<string, Depth> = {
  "asset-tracing": {
    blocks: [
      {
        type: "prose",
        heading: "How asset tracing works",
        paragraphs: [
          "Asset tracing follows money from where it started to where it is now. The accountant lists every deposit and withdrawal, matches transfers between accounts, and links payments to the assets they bought.",
          "The result is a schedule that lets a judge follow each dollar from one record to the next. Where a record is missing, the report should say so and explain what that does to the conclusion.",
        ],
      },
      {
        type: "table",
        heading: "Tracing commingled funds: three common methods",
        columns: ["Method", "What it assumes", "Where it can be attacked"],
        rows: [
          ["Lowest intermediate balance", "The account holder spends their own money first. The claim cannot be more than the lowest balance after the disputed deposit.", "Later deposits do not refill the claim, so the result depends on complete daily balances."],
          ["First in, first out", "Money leaves the account in the order it arrived.", "The answer can change with the order of same-day transactions."],
          ["Pro rata", "Each withdrawal takes a share of every source in the account.", "It can seem fair to several victims, but it needs a new calculation at each step."],
        ],
      },
      {
        type: "prose",
        paragraphs: ["Courts do not all use the same method. State law and the type of claim matter, so counsel should confirm the method before the work is finished."],
      },
      {
        type: "table",
        heading: "Worked example with made-up figures",
        columns: ["Event", "Amount", "Balance"],
        rows: [
          ["Opening balance, the holder's own money", "$40,000", "$40,000"],
          ["Diverted money paid in", "+$100,000", "$140,000"],
          ["Withdrawal to buy a car", "-$60,000", "$80,000"],
          ["Salary paid in", "+$50,000", "$130,000"],
          ["Transfer to another account", "-$100,000", "$30,000"],
        ],
      },
      {
        type: "list",
        heading: "How much of the last $30,000 is diverted money?",
        items: [
          "Lowest intermediate balance: $30,000, because the balance never fell below that after the diverted deposit.",
          "First in, first out: nothing, because the diverted money had already left. It can be followed into the car and the other account instead.",
          "Pro rata: about $13,187.",
        ],
      },
      {
        type: "list",
        heading: "Records to ask for early",
        items: [
          "Full bank and card statements, including the pages that look blank",
          "Wire details, check images and deposit slips",
          "Loan applications and personal financial statements, which often list assets left out elsewhere",
          "Tax returns, property records and entity filings",
          "Accounting system exports that include the audit trail",
        ],
      },
      {
        type: "list",
        heading: "Signs of hidden assets",
        items: [
          "Transfers in round amounts to an account that has not been disclosed",
          "Payments for insurance, storage, taxes or utilities on property nobody has listed",
          "Loans to relatives or related companies with no repayments",
          "Interest or dividends on a tax return with no matching account",
        ],
      },
    ],
    faqs: [
      { question: "Can money be traced after it is mixed with other funds?", answer: "Often, yes. The accountant applies a tracing method, such as the lowest intermediate balance rule, to the full account history. The method allowed depends on the court and the claim." },
      { question: "What if bank statements are missing?", answer: "The gap can sometimes be filled from the other side of a transfer, a bank subpoena, tax records or accounting files. If it cannot, the report should state the gap and its effect." },
      { question: "Is asset tracing the same as an asset search?", answer: "No. An asset search looks for what a person owns now. Tracing shows how particular money moved and what it became." },
    ],
  },
  "loss-quantification": {
    blocks: [
      {
        type: "prose",
        heading: "How lost profits are calculated",
        paragraphs: [
          "Lost profits are the sales the business would have made, less the costs it would have paid to make them. The comparison is between what happened and what would have happened without the breach.",
          "Damages must be proved with reasonable certainty. That does not mean an exact figure. It means the assumptions rest on evidence, such as past results, signed orders or the performance of similar businesses.",
        ],
      },
      {
        type: "table",
        heading: "Ways to estimate the lost sales",
        columns: ["Method", "How it works", "Best when"],
        rows: [
          ["Before and after", "Compares results before, during and after the event", "The business has a steady history"],
          ["Yardstick", "Compares it with a similar business or location that was not affected", "There is a fair comparison"],
          ["Projection", "Builds a forecast from orders, capacity and market data", "The business was new or changing"],
          ["Contract terms", "Uses the volumes and prices in the agreement", "The contract sets them"],
        ],
      },
      {
        type: "table",
        heading: "Worked example with made-up figures",
        columns: ["Step", "Amount"],
        rows: [
          ["Sales lost because of the breach", "$1,200,000"],
          ["Less costs that were avoided, at 65% of sales", "-$780,000"],
          ["Lost profit before mitigation", "$420,000"],
          ["Less profit from replacement work", "-$90,000"],
          ["Lost profits", "$330,000"],
        ],
      },
      {
        type: "prose",
        paragraphs: ["Rent and other fixed costs are not deducted here, because the business still had to pay them. Deducting them by mistake is a common way to understate a claim. Losses in future years also need to be discounted to today's value."],
      },
      {
        type: "list",
        heading: "Where lost profits reports are challenged",
        items: [
          "Using gross sales instead of profit",
          "Blaming the defendant for a fall that began earlier or hit the whole market",
          "Assuming growth the business had never achieved",
          "Leaving out replacement work or other mitigation",
          "Claiming both lost profits and the lost value of the same business",
        ],
      },
      {
        type: "sources",
        heading: "Read our guide",
        links: [{ label: "How to assess a lost profits damages model in commercial litigation", href: "/blog/how-to-assess-lost-profits-damages-model-commercial" }],
      },
    ],
    faqs: [
      { question: "Can a new business claim lost profits?", answer: "In many states it can, if there is enough evidence. The expert may use signed contracts, the owner's record in similar businesses or a comparable company. Counsel should check the rule in the state concerned." },
      { question: "Are lost profits based on gross or net profit?", answer: "Usually on the sales lost less the costs avoided. Fixed costs that continued are normally not deducted, so the result is often different from the net profit in the accounts." },
      { question: "What records does a lost profits expert need?", answer: "At least three years of financial statements and tax returns where they exist, monthly sales, customer and order data, budgets made before the dispute, and evidence of any replacement work." },
    ],
  },
  "business-valuation": {
    blocks: [
      {
        type: "prose",
        heading: "Start with the standard of value",
        paragraphs: [
          "The same business can have different values for different legal purposes. Before any calculation, counsel and the expert need to agree on the standard of value, the valuation date and the interest being valued.",
        ],
      },
      {
        type: "table",
        heading: "Fair market value and fair value",
        columns: ["Standard", "Meaning", "Often used in"],
        rows: [
          ["Fair market value", "The price between a willing buyer and a willing seller, neither forced to act and both informed", "Tax matters and many divorce cases"],
          ["Fair value", "Set by state statute and case law. Many states limit or refuse discounts for a minority stake", "Shareholder oppression and dissenting shareholder cases"],
          ["Investment value", "The value to one particular owner or buyer", "Some divorce cases and deal disputes"],
        ],
      },
      {
        type: "table",
        heading: "Forensic valuation methods",
        columns: ["Approach", "What it uses", "Main weakness"],
        rows: [
          ["Income", "Expected cash flow and a rate that reflects risk", "Small changes in the rate or growth move the answer a lot"],
          ["Market", "Sales of similar companies or shares", "Good comparisons are hard to find for small private businesses"],
          ["Asset", "The value of assets less debts", "Can miss goodwill in a profitable service business"],
        ],
      },
      {
        type: "table",
        heading: "Worked example with made-up figures",
        columns: ["Step", "Amount"],
        rows: [
          ["Reported cash flow", "$250,000"],
          ["Add owner's pay above the market rate", "+$120,000"],
          ["Add personal costs paid by the business", "+$30,000"],
          ["Normalized cash flow", "$400,000"],
          ["Next year, with 3% growth", "$412,000"],
          ["Divide by 17% (20% discount rate less 3% growth)", "$2,423,529"],
          ["Value of a 40% interest, no discount", "$969,412"],
          ["The same interest with a 20% marketability discount", "$775,529"],
        ],
      },
      {
        type: "prose",
        paragraphs: ["In this example, whether the discount applies changes the result by almost $194,000. That is often a legal question, so it should be settled before the report is finished."],
      },
      {
        type: "list",
        heading: "Questions to ask the other side's valuation expert",
        items: [
          "Why was this valuation date used?",
          "Which adjustments to earnings came from documents, and which came from the owner?",
          "How was the discount rate built up?",
          "Are the comparable companies close in size and type of work?",
          "Does the conclusion fit any past offers, loans or buy-sell agreements?",
        ],
      },
    ],
    faqs: [
      { question: "What does a business valuation expert witness do?", answer: "They value the business or the shares, explain the method in a written report, and answer questions at deposition and trial. They also review the other side's valuation." },
      { question: "Which valuation method will the court accept?", answer: "There is no single method. The expert must show that the method is reliable, fits the business and has been applied properly to the facts." },
      { question: "Does a minority shareholding get a discount?", answer: "It depends on the state and the type of case. Under fair market value a discount is common. Many states do not allow a minority discount in shareholder oppression cases." },
    ],
  },
  "family-matrimonial": {
    blocks: [
      {
        type: "prose",
        heading: "What a forensic accountant does in a divorce",
        paragraphs: [
          "The work usually answers three questions: what does each spouse really earn, what is the business worth, and is anything missing from the financial disclosure?",
          "Rules differ by state. Some states divide community property and others use equitable distribution. States also differ on goodwill and on the valuation date, so the accountant needs directions from counsel on each point.",
        ],
      },
      {
        type: "table",
        heading: "Finding real income: worked example with made-up figures",
        columns: ["Item", "Amount"],
        rows: [
          ["Income shown on the business owner's tax return", "$110,000"],
          ["Personal vehicle, travel and phone paid by the business", "+$35,000"],
          ["One-time legal cost that will not repeat", "+$15,000"],
          ["Income available, before tax", "$160,000"],
        ],
      },
      {
        type: "prose",
        heading: "Checking income against spending",
        paragraphs: [
          "A lifestyle analysis compares what the household spent with the money it says it had. If a couple spent $190,000 in a year but could show only $160,000 coming in, there is at least $30,000 to explain.",
          "The answer may be a loan, a gift, savings or income that was not declared. The gap is a reason to ask more questions. It does not prove that income was hidden.",
        ],
      },
      {
        type: "table",
        heading: "Personal goodwill and enterprise goodwill",
        columns: ["Type", "What it depends on", "Why it matters"],
        rows: [
          ["Personal", "The owner's own skill, name and relationships", "Many states leave it out of the marital estate"],
          ["Enterprise", "Staff, location, systems, brand and contracts", "Usually counted as part of the business value"],
        ],
      },
      {
        type: "list",
        heading: "Common ways income or assets are hidden",
        items: [
          "Delaying invoices, bonuses or contracts until after the divorce",
          "Paying a friend or relative for work that was not done",
          "Overpaying taxes or suppliers to collect a refund later",
          "Keeping cash sales out of the books",
          "Moving money through a business or an account the other spouse does not know about",
        ],
      },
    ],
    faqs: [
      { question: "When should a divorce attorney bring in a forensic accountant?", answer: "Early, if one spouse owns a business, is self-employed or controls the finances. The accountant can help draft document requests before records become harder to get." },
      { question: "Can both spouses use the same accountant?", answer: "Yes, if both agree on one neutral expert. It costs less than two experts, but neither side can direct the work or speak with the expert privately about the case." },
      { question: "Can separate property be traced after it is mixed with marital money?", answer: "Sometimes. It depends on the account records and the tracing method the state accepts. Our asset tracing page explains the main methods." },
    ],
  },
  "fraud-investigation": {
    blocks: [
      {
        type: "table",
        heading: "Types of fraud and how they are tested",
        columns: ["Scheme", "Warning sign", "Test"],
        rows: [
          ["Fake vendors", "New supplier with no website and round invoice amounts", "Compare vendor addresses and bank details with employee records"],
          ["Payroll fraud", "Pay to someone who has left or never worked there", "Match payroll with HR files, time records and logins"],
          ["Check or payment tampering", "Payee in the ledger differs from the cleared check", "Compare bank images with the books"],
          ["Skimming cash sales", "Sales fall but stock use does not", "Compare stock, register data and deposits"],
          ["False financial statements", "Sales jump just before a period ends", "Check shipping, returns and later cash receipts"],
        ],
      },
      {
        type: "list",
        heading: "First steps when fraud is suspected",
        items: [
          "Speak with counsel before confronting anyone, so that privilege and employment issues are considered",
          "Preserve email, accounting data, phones and access logs, and stop automatic deletion",
          "Take away payment access without changing or deleting records",
          "Check the notice deadline in any crime or fidelity insurance policy",
          "Write down who found what, and when",
        ],
      },
      {
        type: "prose",
        heading: "Measuring the loss",
        paragraphs: [
          "The amount stolen is only the starting point. The report should separate proven transactions from suspected ones, credit any money paid back, and show investigation costs on their own line.",
          "Where thousands of transactions are involved, a sample may be used. The report must then explain how the sample was chosen and how the result was applied to the rest.",
        ],
      },
      {
        type: "prose",
        heading: "What the report should not say",
        paragraphs: ["A forensic accountant can show what the records prove, who had access and how the money moved. Whether a person is guilty of fraud is for the judge or jury."],
      },
    ],
    faqs: [
      { question: "Is a fraud investigation privileged?", answer: "It may be, when counsel retains the accountant to help give legal advice. It is not automatic, and it can be lost if the accountant later testifies or the report is shared. Counsel should set up the engagement." },
      { question: "Can the same accountant investigate and testify?", answer: "Yes, but an expert who testifies has to disclose what they relied on. Some legal teams use one accountant as a private adviser and another as the witness." },
      { question: "What evidence supports a fraud loss claim?", answer: "Bank records, invoices, accounting entries with user names and dates, approval records and access logs. A schedule should link each loss to its documents." },
    ],
  },
  "expert-witness": {
    blocks: [
      {
        type: "prose",
        heading: "What Rule 702 asks for",
        paragraphs: [
          "Under Federal Rule of Evidence 702, the party calling the expert must show that it is more likely than not that the testimony will help the court, rests on enough facts, uses reliable methods and applies them reliably to the case. This is the test behind a Daubert challenge. Some state courts use a different test.",
        ],
      },
      {
        type: "list",
        heading: "What a federal expert report must contain",
        items: [
          "Every opinion the expert will give, with the reasons",
          "The facts or data the expert considered",
          "Any exhibits that will be used",
          "The expert's qualifications and publications from the past 10 years",
          "Cases in which the expert testified in the past four years",
          "What the expert is being paid",
        ],
      },
      { type: "sources", heading: "Sources", links: [FRE702, { label: "Federal Rule of Civil Procedure 26(a)(2)(B)", href: `${LII}/rules/frcp/rule_26` }] },
    ],
    faqs: [
      { question: "What is a Daubert challenge?", answer: "It is a request to keep an expert's testimony out because the method is not reliable or does not fit the case. For an accountant, the attack is often on unsupported assumptions." },
      { question: "What makes a good forensic accountant expert witness?", answer: "Relevant experience, a method that others can repeat, and clear answers under pressure. Ask for a CV, a list of past testimony and any court decision that limited their evidence." },
      { question: "What is the difference between a consulting and a testifying expert?", answer: "A consulting expert helps the legal team privately. A testifying expert gives evidence, so their report and what they relied on are disclosed to the other side." },
    ],
  },
  "insolvency-administration": {
    blocks: [
      {
        type: "table",
        heading: "Three ways to test solvency",
        columns: ["Test", "Question"],
        rows: [
          ["Balance sheet", "Were the debts greater than the property, at a fair valuation?"],
          ["Capital", "Was the business left with unreasonably small capital?"],
          ["Cash flow", "Did it take on debts beyond its ability to pay as they came due?"],
        ],
      },
      {
        type: "table",
        heading: "Worked example with made-up figures",
        columns: ["Item", "In the books", "At a fair valuation"],
        rows: [
          ["Money owed by customers", "$1,400,000", "$900,000"],
          ["Inventory", "$1,100,000", "$600,000"],
          ["Equipment", "$1,200,000", "$1,500,000"],
          ["Goodwill", "$1,500,000", "$0"],
          ["Total property", "$5,200,000", "$3,000,000"],
          ["Debts", "$3,600,000", "$3,600,000"],
          ["Result", "$1,600,000 surplus", "$600,000 shortfall"],
        ],
      },
      { type: "prose", paragraphs: ["The books show a healthy company, but the fair valuation shows an insolvent one. This is why a retrospective solvency opinion should not simply repeat the balance sheet."] },
      {
        type: "table",
        heading: "Fraudulent transfers and preferences",
        columns: ["Claim", "Look-back period", "What the accountant tests"],
        rows: [
          ["Fraudulent transfer, 11 U.S.C. § 548", "2 years before the petition", "Whether the debtor received reasonably equivalent value, and one of the financial tests above. Actual intent to defraud is a separate route."],
          ["Preference, 11 U.S.C. § 547", "90 days, or up to 1 year for insiders", "Insolvency at the time, an earlier debt, and whether the creditor received more than it would in a Chapter 7 case"],
          ["State law claim through 11 U.S.C. § 544(b)", "Set by state law, often longer", "The state's own tests for value and solvency"],
        ],
      },
      {
        type: "list",
        heading: "Records that help fix the date of insolvency",
        items: [
          "Monthly balance sheets and lists of unpaid bills",
          "Loan agreements, covenant reports and default letters",
          "Cash flow forecasts made at the time",
          "Appraisals, offers and sales of similar assets",
          "Board minutes and emails about paying suppliers late",
        ],
      },
      {
        type: "sources",
        heading: "Sources",
        links: [
          { label: "11 U.S.C. § 101(32), meaning of insolvent", href: `${LII}/uscode/text/11/101` },
          { label: "11 U.S.C. § 544", href: `${LII}/uscode/text/11/544` },
          { label: "11 U.S.C. § 547", href: `${LII}/uscode/text/11/547` },
          { label: "11 U.S.C. § 548", href: `${LII}/uscode/text/11/548` },
        ],
      },
    ],
    faqs: [],
  },
};
