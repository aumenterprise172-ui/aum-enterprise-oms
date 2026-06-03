import type { ImportResult } from "@/lib/types";

export function formatImportSuccessMessage(result: ImportResult): string {
  const { transactionCount, productsAdded } = result;
  const txPart = `${transactionCount} transaction${transactionCount === 1 ? "" : "s"}`;
  if (productsAdded === 0) {
    return `Imported ${txPart}.`;
  }
  const productPart = `${productsAdded} new product${productsAdded === 1 ? "" : "s"} added to catalog`;
  return `Imported ${txPart}. ${productPart}.`;
}
