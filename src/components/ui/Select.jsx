import React from "react";
import { Select as MuiSelect, MenuItem, FormControl } from "@mui/material";
import { ChevronDown } from "lucide-react";
import { cn } from "../../utils/cn";

export function Select({ value, onChange, options, className }) {
  return (
    <FormControl className={cn("relative w-full", className)} size="small" variant="outlined">
      <MuiSelect
        value={value}
        onChange={(e) => onChange(e.target.value)}
        IconComponent={(props) => (
          <ChevronDown 
            {...props} 
            className={cn("w-4 h-4 text-gray-400 absolute right-3 pointer-events-none transition-transform", props.className)} 
          />
        )}
        sx={{
          backgroundColor: "#f9fafb",
          borderRadius: "0.5rem",
          fontSize: "0.875rem",
          color: "#374151",
          fontFamily: "inherit",
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: "#e5e7eb",
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "#e5e7eb",
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "#f97316",
            borderWidth: "1px",
            boxShadow: "0 0 0 1px #f97316",
          },
          "& .MuiSelect-select": {
            padding: "0.5rem 0.75rem",
            paddingRight: "2.5rem !important",
            display: "flex",
            alignItems: "center",
          }
        }}
        MenuProps={{
          PaperProps: {
            sx: {
              mt: 0.5,
              borderRadius: "0.5rem",
              boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
              border: "1px solid #e5e7eb"
            }
          }
        }}
      >
        {options.map((option) => (
          <MenuItem 
            key={option.value} 
            value={option.value}
            sx={{
              fontSize: "0.875rem",
              fontFamily: "inherit",
              color: value === option.value ? "#ef4444" : "#374151",
              fontWeight: value === option.value ? 600 : 400,
              backgroundColor: value === option.value ? "#fef2f2 !important" : "transparent",
              "&:hover": {
                backgroundColor: "#fef2f2",
                color: "#ef4444",
              }
            }}
          >
            {option.label}
          </MenuItem>
        ))}
      </MuiSelect>
    </FormControl>
  );
}
