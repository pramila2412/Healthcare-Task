import { Dialog, DialogTitle, DialogContent, IconButton } from "@mui/material";
import { X } from "lucide-react";
import { cn } from "../../utils/cn";

export function Modal({ isOpen, onClose, title, children, className, size = "md", disableRestoreFocus = false }) {
  const sizes = {
    sm: "xs",
    md: "sm",
    lg: "md",
    xl: "lg",
  };

  return (
    <Dialog 
      open={!!isOpen} 
      onClose={onClose}
      maxWidth={sizes[size] || "sm"}
      fullWidth
      disableRestoreFocus={disableRestoreFocus}
      slotProps={{
        backdrop: {
          sx: {
            backgroundColor: "rgba(0, 0, 0, 0.4)",
            backdropFilter: "blur(4px)",
          }
        }
      }}
      PaperProps={{
        className: cn(className),
        sx: {
          borderRadius: "0.75rem",
          boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
          border: "1px solid #f3f4f6",
        }
      }}
    >
      {title && (
        <DialogTitle className="flex items-center justify-between px-6 py-4 border-b border-gray-100 m-0" sx={{ m: 0, p: "1rem 1.5rem" }}>
          <span className="text-lg font-semibold text-gray-800">{title}</span>
          <IconButton onClick={onClose} size="small" sx={{ color: "#9ca3af", "&:hover": { color: "#4b5563", bgcolor: "#f3f4f6" } }}>
            <X className="w-5 h-5" />
          </IconButton>
        </DialogTitle>
      )}
      <DialogContent sx={{ p: "1.5rem !important" }}>
        {children}
      </DialogContent>
    </Dialog>
  );
}
