import { cn } from "../../utils/cn";

import { Button as MuiButton } from "@mui/material";

export function Button({ className, variant = "primary", size = "md", children, ...props }) {
  // Map our custom variants to MUI variants/colors
  let muiVariant = "contained";
  let muiColor = "primary"; // Teal #1CA7A6
  let sx = {
    boxShadow: "none",
    "&:hover": { boxShadow: "none" }
  };

  if (variant === "primary") {
    muiVariant = "contained";
    muiColor = "primary";
  } else if (variant === "secondary") {
    muiVariant = "contained";
    muiColor = "inherit";
    sx = { ...sx, backgroundColor: "#f3f4f6", color: "#111827", "&:hover": { backgroundColor: "#e5e7eb", boxShadow: "none" } };
  } else if (variant === "outline") {
    muiVariant = "outlined";
    muiColor = "inherit";
    sx = { ...sx, borderColor: "#e5e7eb", color: "#111827", "&:hover": { backgroundColor: "#f9fafb", borderColor: "#d1d5db" } };
  } else if (variant === "ghost") {
    muiVariant = "text";
    muiColor = "inherit";
    sx = { ...sx, color: "#374151", "&:hover": { backgroundColor: "#f9fafb" } };
  } else if (variant === "danger") {
    muiVariant = "contained";
    muiColor = "error";
  }

  // Map our custom sizes to MUI sizes
  let muiSize = "medium";
  if (size === "sm") muiSize = "small";
  if (size === "lg") muiSize = "large";
  
  if (size === "icon") {
    sx = { ...sx, minWidth: 40, width: 40, height: 40, padding: 0, borderRadius: "8px" };
  }

  return (
    <MuiButton
      variant={muiVariant}
      color={muiColor}
      size={muiSize}
      className={className}
      sx={sx}
      disableElevation
      {...props}
    >
      {children}
    </MuiButton>
  );
}
