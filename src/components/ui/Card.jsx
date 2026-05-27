import { cn } from "../../utils/cn";

import { Card as MuiCard } from "@mui/material";

export function Card({ className, children, ...props }) {
  return (
    <MuiCard className={className} {...props}>
      {children}
    </MuiCard>
  );
}
