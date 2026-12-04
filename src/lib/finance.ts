export type AmortizationSystem = "sac" | "price";

export type SimulationInput = {
  propertyValue: number;
  downPaymentPct: number; // 0–100
  years: number;
  annualRatePct: number; // taxa efetiva ao ano
  system: AmortizationSystem;
};

export type YearRow = { year: number; interest: number; amortization: number; avgInstallment: number; balance: number };

export type SimulationResult = {
  financed: number;
  downPayment: number;
  firstInstallment: number;
  lastInstallment: number;
  totalInterest: number;
  totalPaid: number;
  suggestedIncome: number; // parcela ≤ 30% da renda
  years: YearRow[];
};

/** Simulação ilustrativa (sem seguros, taxas administrativas ou TR). */
export function simulate({ propertyValue, downPaymentPct, years, annualRatePct, system }: SimulationInput): SimulationResult {
  const downPayment = propertyValue * (downPaymentPct / 100);
  const financed = Math.max(0, propertyValue - downPayment);
  const n = years * 12;
  const i = Math.pow(1 + annualRatePct / 100, 1 / 12) - 1;

  let balance = financed;
  let totalInterest = 0;
  let firstInstallment = 0;
  let lastInstallment = 0;
  const pricePmt = i === 0 ? financed / n : (financed * i) / (1 - Math.pow(1 + i, -n));
  const sacAmort = financed / n;
  const rows: YearRow[] = [];

  for (let y = 0; y < years; y++) {
    let yInterest = 0;
    let yAmort = 0;
    for (let m = 0; m < 12; m++) {
      const interest = balance * i;
      const amort = system === "sac" ? sacAmort : pricePmt - interest;
      const installment = amort + interest;
      if (y === 0 && m === 0) firstInstallment = installment;
      lastInstallment = installment;
      balance = Math.max(0, balance - amort);
      yInterest += interest;
      yAmort += amort;
    }
    totalInterest += yInterest;
    rows.push({ year: y + 1, interest: yInterest / 12, amortization: yAmort / 12, avgInstallment: (yInterest + yAmort) / 12, balance });
  }

  return {
    financed,
    downPayment,
    firstInstallment,
    lastInstallment,
    totalInterest,
    totalPaid: financed + totalInterest,
    suggestedIncome: firstInstallment / 0.3,
    years: rows,
  };
}
