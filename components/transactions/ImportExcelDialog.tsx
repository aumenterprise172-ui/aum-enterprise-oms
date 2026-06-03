"use client";

import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";

interface ImportExcelDialogProps {
  open: boolean;
  rowCount: number;
  onClose: () => void;
  onMerge: () => void;
  onReplace: () => void;
}

export default function ImportExcelDialog({
  open,
  rowCount,
  onClose,
  onMerge,
  onReplace,
}: ImportExcelDialogProps) {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Import Excel data?</DialogTitle>
      <DialogContent>
        <DialogContentText>
          Found {rowCount} valid row(s). Choose whether to replace your current
          transactions or add these rows to the existing data.
        </DialogContentText>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2, flexWrap: "wrap", gap: 1 }}>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={onReplace} color="warning" variant="outlined">
          Replace all
        </Button>
        <Button onClick={onMerge} variant="contained">
          Add to existing
        </Button>
      </DialogActions>
    </Dialog>
  );
}
