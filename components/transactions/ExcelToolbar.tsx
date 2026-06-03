"use client";

import FileDownloadIcon from "@mui/icons-material/FileDownload";
import FileUploadIcon from "@mui/icons-material/FileUpload";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Snackbar from "@mui/material/Snackbar";
import { useRef, useState } from "react";
import ImportExcelDialog from "@/components/transactions/ImportExcelDialog";
import { exportTransactionsToExcel, parseExcelBuffer } from "@/lib/excel";
import { formatImportSuccessMessage } from "@/lib/importMessages";
import type { ImportResult, Transaction, TransactionInput } from "@/lib/types";

interface ExcelToolbarProps {
  allTransactions: Transaction[];
  exportRows: Transaction[];
  onImport: (
    rows: TransactionInput[],
    mode: "merge" | "replace"
  ) => ImportResult;
}

export default function ExcelToolbar({
  allTransactions,
  exportRows,
  onImport,
}: ExcelToolbarProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [pendingImport, setPendingImport] = useState<TransactionInput[] | null>(
    null
  );
  const [snack, setSnack] = useState<{
    open: boolean;
    message: string;
    severity: "success" | "error";
  }>({ open: false, message: "", severity: "success" });

  const handleFile = async (file: File) => {
    try {
      const buffer = await file.arrayBuffer();
      const rows = parseExcelBuffer(buffer);
      if (rows.length === 0) {
        setSnack({
          open: true,
          message:
            "No valid rows found. Use the same column headers as your Meesho Excel sheet.",
          severity: "error",
        });
        return;
      }
      if (allTransactions.length > 0) {
        setPendingImport(rows);
      } else {
        const result = onImport(rows, "replace");
        setSnack({
          open: true,
          message: formatImportSuccessMessage(result),
          severity: "success",
        });
      }
    } catch {
      setSnack({
        open: true,
        message: "Could not read the file. Please upload a valid .xlsx or .xls file.",
        severity: "error",
      });
    } finally {
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const handleExport = () => {
    const label =
      exportRows.length === allTransactions.length
        ? "meesho-transactions"
        : "meesho-transactions-filtered";
    exportTransactionsToExcel(
      exportRows,
      `${label}-${new Date().toISOString().slice(0, 10)}.xlsx`
    );
    setSnack({
      open: true,
      message: `Exported ${exportRows.length} row(s) to Excel.`,
      severity: "success",
    });
  };

  return (
    <>
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 1.5,
          alignItems: "center",
        }}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".xlsx,.xls,.csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel"
          hidden
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) void handleFile(file);
          }}
        />
        <Button
          variant="outlined"
          startIcon={<FileUploadIcon />}
          onClick={() => inputRef.current?.click()}
        >
          Import Excel
        </Button>
        <Button
          variant="outlined"
          startIcon={<FileDownloadIcon />}
          onClick={handleExport}
          disabled={exportRows.length === 0}
        >
          Export table
        </Button>
      </Box>

      <ImportExcelDialog
        open={pendingImport !== null}
        rowCount={pendingImport?.length ?? 0}
        onClose={() => setPendingImport(null)}
        onMerge={() => {
          if (pendingImport) {
            const result = onImport(pendingImport, "merge");
            setSnack({
              open: true,
              message: formatImportSuccessMessage(result),
              severity: "success",
            });
          }
          setPendingImport(null);
        }}
        onReplace={() => {
          if (pendingImport) {
            const result = onImport(pendingImport, "replace");
            setSnack({
              open: true,
              message: formatImportSuccessMessage(result),
              severity: "success",
            });
          }
          setPendingImport(null);
        }}
      />

      <Snackbar
        open={snack.open}
        autoHideDuration={5000}
        onClose={() => setSnack((s) => ({ ...s, open: false }))}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity={snack.severity}
          onClose={() => setSnack((s) => ({ ...s, open: false }))}
        >
          {snack.message}
        </Alert>
      </Snackbar>
    </>
  );
}
