"use client";

import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import { formatCurrency } from "@/lib/format";
import type { ProfitSummary as ProfitSummaryData } from "@/lib/profit";

interface ProfitSummaryProps {
  summary: ProfitSummaryData;
  filtered?: boolean;
}

function SummaryCard({
  title,
  value,
  subtitle,
  color,
  icon,
}: {
  title: string;
  value: string;
  subtitle?: string;
  color: string;
  icon: React.ReactNode;
}) {
  return (
    <Card
      elevation={2}
      sx={{
        height: "100%",
        borderRadius: 2,
        borderLeft: 4,
        borderColor: color,
      }}
    >
      <CardContent sx={{ py: 2, "&:last-child": { pb: 2 } }}>
        <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1.5 }}>
          <Box
            sx={{
              color,
              bgcolor: `${color}14`,
              borderRadius: 1,
              p: 1,
              display: "flex",
            }}
          >
            {icon}
          </Box>
          <Box sx={{ minWidth: 0, flex: 1 }}>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {title}
            </Typography>
            <Typography variant="h6" sx={{ fontWeight: 700 }} noWrap>
              {value}
            </Typography>
            {subtitle && (
              <Typography variant="caption" color="text.secondary">
                {subtitle}
              </Typography>
            )}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}

export default function ProfitSummary({
  summary,
  filtered = false,
}: ProfitSummaryProps) {
  const profitPositive = summary.profit >= 0;

  return (
    <Box>
      <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1.5 }}>
        {filtered
          ? "Summary for filtered transactions"
          : "Summary for all transactions"}
        {" · "}
        Profit = Total Credit − Total Debit
      </Typography>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <SummaryCard
            title="Total credit (income)"
            value={formatCurrency(summary.totalCredit)}
            subtitle={`Orders: ${formatCurrency(summary.orderRevenue)}`}
            color="#2e7d32"
            icon={<TrendingUpIcon />}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <SummaryCard
            title="Total debit (outflow)"
            value={formatCurrency(summary.totalDebit)}
            subtitle={`Purchases: ${formatCurrency(summary.purchaseCost)} · Ads: ${formatCurrency(summary.adSpend)}`}
            color="#c62828"
            icon={<TrendingDownIcon />}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <SummaryCard
            title="Net profit"
            value={formatCurrency(summary.profit)}
            subtitle={profitPositive ? "In profit" : "In loss"}
            color={profitPositive ? "#1b5e20" : "#b71c1c"}
            icon={<AccountBalanceWalletIcon />}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <SummaryCard
            title="Transactions"
            value={String(summary.transactionCount)}
            subtitle="Rows in current view"
            color="#1565c0"
            icon={<AccountBalanceWalletIcon />}
          />
        </Grid>
      </Grid>
    </Box>
  );
}
