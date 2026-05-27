import { cn } from "../../utils/cn";

import { Chip as MuiChip } from "@mui/material";

export function Badge({ className, variant = "default", size, children, ...props }) {
  // Map our custom variants to MUI Chip colors
  let color = "default";
  let sx = { fontWeight: 600, height: "24px", fontSize: "0.75rem" };

  if (variant === "default") {
    sx = { ...sx, backgroundColor: "#1f2937", color: "#fff" };
  } else if (variant === "primary") {
    sx = { ...sx, backgroundColor: "#ffedd5", color: "#c2410c" }; // orange-100/700
  } else if (variant === "success") {
    color = "success";
    sx = { ...sx, backgroundColor: "#d1fae5", color: "#047857" }; // emerald-100/700
  } else if (variant === "warning") {
    color = "warning";
    sx = { ...sx, backgroundColor: "#fef3c7", color: "#b45309" }; // amber-100/700
  } else if (variant === "danger") {
    color = "error";
    sx = { ...sx, backgroundColor: "#fee2e2", color: "#b91c1c" }; // red-100/700
  } else if (variant === "info") {
    color = "info";
    sx = { ...sx, backgroundColor: "#dbeafe", color: "#1d4ed8" }; // blue-100/700
  } else if (variant === "secondary") {
    sx = { ...sx, backgroundColor: "#f3f4f6", color: "#374151" }; // gray-100/700
  } else if (variant === "outline") {
    sx = { ...sx, backgroundColor: "transparent", border: "1px solid #e5e7eb", color: "#1f2937" };
  }

  return (
    <MuiChip 
      label={children} 
      size="small"
      className={className}
      sx={{ ...sx, "& .MuiChip-label": { paddingLeft: "8px", paddingRight: "8px" } }}
      {...props}
    />
  );
}
