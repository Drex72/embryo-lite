import type { Pack } from "@/lib/types";

const comp = "P * (1 + r/100)^x";
const simple = "P * (1 + r*x/100)";
const at = (e: string, t: string) => `(${e.replace(/x/g, `(${t})`)})`;

export const compoundInterest: Pack = {
  id: "compound-interest",
  title: "Compound Interest: Why Savings Snowball and Phones Lose Value",
  subject: "Mathematics",
  week: "Week 10 · Financial and Applied Mathematics",
  summary: "₦200,000 growing at r% a year. Blue is compound (interest on interest), orange is simple (the same interest every year). Make r negative and the same formula becomes depreciation; logarithms find how many years it takes.",
  params: {
    P: { label: "P (principal, ₦)", min: 10000, max: 500000, step: 10000, value: 200000, meaning: "principal P in naira: the starting amount or the price when new" },
    r: { label: "r (% per year; negative = depreciation)", min: -30, max: 30, step: 1, value: 10, meaning: "rate r percent per annum; positive is interest, negative is depreciation" },
    n: { label: "n (years)", min: 0, max: 15, step: 1, value: 5, meaning: "number of years n; the green dot shows the compound amount after n years" },
  },
  blocks: [
    {
      type: "plot", x: [0, 15], y: [0, 1000000], xLabel: "time (years)", yLabel: "value (₦)",
      curves: [
        { expr: comp, color: "var(--c-sky)", label: "compound P(1 + r/100)ⁿ" },
        { expr: simple, color: "var(--c-orange)", label: "simple P(1 + rn/100)" },
      ],
      trace: "n",
      markers: [{ x: "n", y: at(comp, "n"), label: "after n years", id: "now" }],
    },
    {
      type: "readouts",
      items: [
        { label: "Compound amount (₦)", expr: at(comp, "n") },
        { label: "Simple-interest amount (₦)", expr: at(simple, "n") },
        { label: "Change in value A − P (₦)", expr: `${at(comp, "n")} - P` },
        { label: "Years to double (or halve)", expr: "r > 0 ? log(2)/log(1 + r/100) : r < 0 ? log(0.5)/log(1 + r/100) : NaN" },
      ],
    },
  ],
  steps: [
    {
      say: "Two hundred thousand naira saved at ten percent simple interest earns twenty thousand naira every year, no matter what. That is the straight orange line. After five years you have three hundred thousand.",
      latex: "A = P\\left(1 + \\dfrac{rn}{100}\\right) = 200\\,000(1 + 0.5) = 300\\,000",
      set: { P: 200000, r: 10, n: 0 }, highlight: "curve",
      beats: [{ set: { n: 5 }, ms: 6000, ease: "linear" }],
    },
    {
      say: "With compound interest, each year's interest is added before the next year's is worked out. So you earn interest on your interest. After five years the blue curve is at about three hundred and twenty-two thousand.",
      latex: "A = P\\left(1 + \\dfrac{r}{100}\\right)^n = 200\\,000(1.1)^5 \\approx 322\\,102", highlight: "now",
    },
    {
      say: "Give it ten years. Simple interest reaches four hundred thousand, but compound reaches about five hundred and nineteen thousand. The gap keeps widening: it is a G P against an A P.",
      latex: "200\\,000(1.1)^{10} \\approx 518\\,748 \\quad\\text{vs}\\quad 400\\,000", set: { n: 5 }, highlight: "now",
      beats: [{ set: { n: 10 }, ms: 6000, ease: "linear" }],
    },
    {
      say: "How long to double your money? Solve one point one to the power n equals two with logarithms. n is about seven point three, so the money doubles during the eighth year.",
      latex: "(1.1)^n = 2 \\Rightarrow n = \\dfrac{\\log 2}{\\log 1.1} \\approx 7.27", set: { n: 0 }, highlight: "now",
      beats: [{ set: { n: 8 }, ms: 6000, ease: "linear" }],
    },
    {
      say: "Now a phone bought for two hundred thousand naira loses twenty percent of its value every year. Same formula, with r equals negative twenty. After three years it is worth one hundred and two thousand, four hundred.",
      latex: "A = P\\left(1 - \\dfrac{20}{100}\\right)^n = 200\\,000(0.8)^3 = 102\\,400", set: { r: -20, n: 0 }, highlight: "now",
      beats: [{ set: { n: 3 }, ms: 4000, ease: "linear" }],
    },
    {
      say: "When is it worth less than half? Solve nought point eight to the n less than a half. n is greater than three point one, so after four whole years. The dot shows eighty-one thousand, nine hundred and twenty naira.",
      latex: "(0.8)^n < 0.5 \\Rightarrow n > \\dfrac{\\log 0.5}{\\log 0.8} \\approx 3.11 \\Rightarrow n = 4,\\; A = 81\\,920", set: { n: 3 }, highlight: "now",
      beats: [{ set: { n: 4 }, ms: 2500, ease: "linear" }],
    },
  ],
  keyIdeas: [
    "Simple interest I = PRT/100 is the same every year, so the amount grows as a straight line (an AP).",
    "Compound amount A = P(1 + r/100)ⁿ: interest is added each year and itself earns interest, so the amount grows as a GP.",
    "Depreciation at r% per year: A = P(1 − r/100)ⁿ. The value never reaches zero, it keeps falling by the same percentage.",
    "To find n, take logarithms: n = log(A/P) / log(1 + r/100). Round up to whole years when the question asks 'after how many years'.",
    "Compound interest earned = A − P; do not confuse the amount with the interest.",
  ],
  realLife: [
    "Savings in a bank or a fixed deposit earn compound interest; the interest rate is quoted per annum.",
    "Loan apps that charge a percentage per week compound fast, which is why small debts grow so quickly.",
    "Phones, laptops, keke and cars depreciate: a reducing-balance percentage each year.",
    "Inflation works like compound interest: if prices at the market rise 20% a year, a ₦10,000 basket costs ₦14,400 after two years.",
  ],
  misconceptions: [
    "Using the simple interest formula when the question says compound, or multiplying the first year's interest by n.",
    "Writing 1 + r instead of 1 + r/100 (e.g. 1 + 10 instead of 1.1).",
    "Giving the interest when the question asks for the amount, or vice versa.",
    "Premature rounding of 1.1ⁿ or the logarithms, which WAEC examiners flag; keep full calculator values and round only the final answer.",
  ],
  levelNotes: {
    SS1: "Percentages, simple interest I = PRT/100, and profit and loss with naira amounts.",
    SS2: "Compound interest and depreciation year by year in a table, then with the formula; link to GP.",
    SS3: "Solve for n or r using logarithms, compare simple and compound, and handle half-yearly compounding (n doubles, r halves).",
  },
  examTips: [
    "WAEC-style theory: 'A man invests ₦200,000 at 10% per annum compound interest. Find the amount after 3 years, correct to the nearest naira.' A = 200,000 × 1.1³ = ₦266,200. Show the formula with values substituted: the method mark is given even if the final arithmetic slips.",
    "WAEC-style: 'A machine bought for ₦500,000 depreciates by 15% each year. Find its value after 2 years.' 500,000 × 0.85² = ₦361,250.",
    "JAMB's Mathematics syllabus lists simple interest under percentages: 'Find the simple interest on ₦50,000 at 8% per annum for 3 years.' I = 50,000 × 8 × 3/100 = ₦12,000. Do it mentally: 8% of 50,000 is 4,000 per year.",
    "Half-yearly compounding: use r/2 per half-year and 2n periods. ₦100,000 at 10% p.a. compounded half-yearly for 1 year = 100,000 × 1.05² = ₦110,250.",
  ],
};
