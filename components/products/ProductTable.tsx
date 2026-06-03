"use client";

import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import Box from "@mui/material/Box";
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
import type { Product } from "@/lib/types";

const headerCellSx = {
  bgcolor: "primary.main",
  color: "primary.contrastText",
  fontWeight: 700,
  fontSize: "0.875rem",
  py: 1.5,
};

interface ProductTableProps {
  rows: Product[];
  onDelete: (id: string) => void;
}

export default function ProductTable({ rows, onDelete }: ProductTableProps) {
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
          No products yet
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Add products to use them in transaction dropdowns.
        </Typography>
        <ButtonLink href="/products/add" />
      </Paper>
    );
  }

  return (
    <TableContainer
      component={Paper}
      elevation={3}
      sx={{
        borderRadius: 2,
        overflow: "auto",
        maxHeight: { xs: "70vh", md: "none" },
      }}
    >
      <Table stickyHeader size="medium">
        <TableHead>
          <TableRow>
            <TableCell sx={{ ...headerCellSx, width: 72 }}>#</TableCell>
            <TableCell sx={headerCellSx}>Product name</TableCell>
            <TableCell sx={{ ...headerCellSx, width: 120 }} align="center">
              Actions
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row, index) => (
            <TableRow
              key={row.id}
              hover
              sx={{
                "&:nth-of-type(even)": { bgcolor: "action.hover" },
                transition: "background-color 0.15s",
              }}
            >
              <TableCell>{index + 1}</TableCell>
              <TableCell>
                <Typography variant="body2" sx={{ fontWeight: 500 }}>
                  {row.name}
                </Typography>
              </TableCell>
              <TableCell align="center">
                <Box sx={{ display: "inline-flex", gap: 0.5 }}>
                  <Tooltip title="Edit">
                    <IconButton
                      component={Link}
                      href={`/products/edit/${row.id}`}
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

function ButtonLink({ href }: { href: string }) {
  return (
    <Box
      component={Link}
      href={href}
      sx={{
        display: "inline-block",
        px: 2,
        py: 1,
        borderRadius: 1,
        bgcolor: "primary.main",
        color: "primary.contrastText",
        fontSize: "0.875rem",
        fontWeight: 600,
        textDecoration: "none",
        "&:hover": { bgcolor: "primary.dark" },
      }}
    >
      Add product
    </Box>
  );
}
