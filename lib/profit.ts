import type { Transaction } from "./types";

export interface ProfitSummary {
  totalCredit: number;
  totalDebit: number;
  profit: number;
  orderRevenue: number;
  purchaseCost: number;
  adSpend: number;
  transactionCount: number;
}

export function calculateProfitSummary(
  transactions: Transaction[]
): ProfitSummary {
  let totalCredit = 0;
  let totalDebit = 0;
  let orderRevenue = 0;
  let purchaseCost = 0;
  let adSpend = 0;

  for (const t of transactions) {
    const credit = t.credit ?? 0;
    const debit = t.debit ?? 0;

    totalCredit += credit;
    totalDebit += debit;

    if (t.type === "Order") {
      orderRevenue += credit;
    } else if (t.type === "Item Purchase") {
      purchaseCost += debit;
    } else if (t.type === "Boost / Advertisement") {
      adSpend += t.expense ?? debit;
    }
  }

  return {
    totalCredit,
    totalDebit,
    profit: totalCredit - totalDebit,
    orderRevenue,
    purchaseCost,
    adSpend,
    transactionCount: transactions.length,
  };
}
