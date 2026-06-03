"use client";

import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import IconButton from "@mui/material/IconButton";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import { EXCEL_COLUMNS } from "@/lib/fieldLabels";
import {
  formatCell,
  formatDisplayDate,
  formatMoney,
} from "@/lib/format";
import type { Transaction, TransactionType } from "@/lib/types";

interface TransactionTableProps {
  rows: Transaction[];
  onDelete: (id: string) => void;
}

const headerCellSx = {
  bgcolor: "primary.main",
  color: "primary.contrastText",
  fontWeight: 700,
  fontSize: "0.8125rem",
  whiteSpace: "nowrap",
  py: 1.75,
  px: 2,
};

const stickyActionHeaderSx = {
  ...headerCellSx,
  position: "sticky",
  right: 0,
  zIndex: 3,
  minWidth: 108,
  boxShadow: "-4px 0 8px rgba(0,0,0,0.08)",
};

const stickyActionCellSx = {
  position: "sticky",
  right: 0,
  zIndex: 1,
  minWidth: 108,
  bgcolor: "background.paper",
  boxShadow: "-4px 0 8px rgba(0,0,0,0.06)",
};

const COLUMN_MIN_WIDTH: Record<string, number> = {
  Date: 110,
  Type: 150,
  Product: 280,
  "Order Number": 200,
  Qty: 64,
  "Purchase Price": 120,
  "Selling Price": 120,
  Expense: 96,
  "Supplier / Order Name": 160,
  Credit: 96,
  Debit: 96,
  Actions: 108,
};

function formatSellingPrice(value: Transaction["sellingPrice"]): string {
  if (value === undefined || value === null || value === "") return "—";
  if (typeof value === "number") return formatMoney(value);
  return String(value);
}

function typeChipColor(
  type: TransactionType
): "success" | "info" | "warning" | "default" {
  switch (type) {
    case "Order":
      return "success";
    case "Item Purchase":
      return "info";
    case "Boost / Advertisement":
      return "warning";
    default:
      return "default";
  }
}

export default function TransactionTable({
  rows,
  onDelete,
}: TransactionTableProps) {
  if (rows.length === 0) {
    return (
      <Paper
        elevation={2}
        sx={{
          p: 6,
          textAlign: "center",
          borderRadius: 2,
          border: "1px dashed",
          borderColor: "divider",
        }}
      >
        <Typography variant="h6" color="text.secondary" gutterBottom>
          No transactions found
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Adjust your filters, import Excel, or add a new transaction.
        </Typography>
        <Box
          component={Link}
          href="/add"
          sx={{
            display: "inline-block",
            px: 2.5,
            py: 1,
            borderRadius: 1,
            bgcolor: "primary.main",
            color: "primary.contrastText",
            fontWeight: 600,
            fontSize: "0.875rem",
            textDecoration: "none",
            "&:hover": { bgcolor: "primary.dark" },
          }}
        >
          Add transaction
        </Box>
      </Paper>
    );
  }

  const columns = [...EXCEL_COLUMNS, "Actions"] as const;

  return (
    <TableContainer
      component={Paper}
      elevation={3}
      sx={{
        borderRadius: 2,
        overflowX: "auto",
        overflowY: "auto",
        width: "100%",
        maxHeight: { xs: "calc(100vh - 320px)", md: "calc(100vh - 260px)" },
      }}
    >
      <Table
        stickyHeader
        size="medium"
        sx={{
          minWidth: 1680,
          tableLayout: "auto",
          "& .MuiTableCell-root": {
            fontSize: "0.875rem",
            py: 1.25,
            px: 2,
          },
        }}
      >
        <TableHead>
          <TableRow>
            {columns.map((col) => (
              <TableCell
                key={col}
                align={
                  col === "Actions"
                    ? "center"
                    : ["Qty", "Purchase Price", "Selling Price", "Expense", "Credit", "Debit"].includes(
                          col
                        )
                      ? "right"
                      : "left"
                }
                sx={{
                  ...(col === "Actions" ? stickyActionHeaderSx : headerCellSx),
                  minWidth: COLUMN_MIN_WIDTH[col] ?? 100,
                }}
              >
                {col}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row, index) => (
            <TableRow
              key={row.id}
              hover
              sx={{
                bgcolor:
                  index % 2 === 0 ? "background.paper" : "action.hover",
              }}
            >
              <TableCell sx={{ whiteSpace: "nowrap" }}>
                {formatDisplayDate(row.date)}
              </TableCell>
              <TableCell>
                <Chip
                  label={row.type}
                  size="small"
                  color={typeChipColor(row.type)}
                  variant="outlined"
                />
              </TableCell>
              <TableCell
                sx={{
                  minWidth: COLUMN_MIN_WIDTH.Product,
                  maxWidth: 360,
                  whiteSpace: "normal",
                  wordBreak: "break-word",
                }}
              >
                <Typography variant="body2">{formatCell(row.product)}</Typography>
              </TableCell>
              <TableCell
                sx={{
                  fontFamily: "monospace",
                  fontSize: "0.8125rem",
                  whiteSpace: "nowrap",
                }}
              >
                {formatCell(row.orderNumber)}
              </TableCell>
              <TableCell align="right">{formatCell(row.qty)}</TableCell>
              <TableCell align="right">{formatMoney(row.purchasePrice)}</TableCell>
              <TableCell align="right">
                {formatSellingPrice(row.sellingPrice)}
              </TableCell>
              <TableCell align="right">{formatMoney(row.expense)}</TableCell>
              <TableCell sx={{ minWidth: COLUMN_MIN_WIDTH["Supplier / Order Name"] }}>
                {formatCell(row.supplierOrOrderName)}
              </TableCell>
              <TableCell
                align="right"
                sx={{ color: "success.main", fontWeight: 600 }}
              >
                {formatMoney(row.credit)}
              </TableCell>
              <TableCell
                align="right"
                sx={{ color: "error.main", fontWeight: 600 }}
              >
                {formatMoney(row.debit)}
              </TableCell>
              <TableCell
                align="center"
                sx={{
                  ...stickyActionCellSx,
                  bgcolor:
                    index % 2 === 0 ? "background.paper" : "action.hover",
                }}
              >
                <Box sx={{ display: "inline-flex", gap: 0.5 }}>
                  <Tooltip title="Edit">
                    <IconButton
                      component={Link}
                      href={`/edit/${row.id}`}
                      size="small"
                      color="primary"
                    >
                      <EditOutlinedIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Delete">
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => onDelete(row.id)}
                    >
                      <DeleteOutlinedIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </Box>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
