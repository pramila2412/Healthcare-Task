import { cn } from "../../utils/cn";

import { TextField, InputAdornment } from "@mui/material";

export function Input({ className, icon: Icon, label, error, ...props }) {
  return (
    <div className="space-y-1.5 w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700">
          {label}
        </label>
      )}
      <TextField
        fullWidth
        variant="outlined"
        error={!!error}
        helperText={error}
        className={className}
        InputProps={{
          startAdornment: Icon ? (
            <InputAdornment position="start">
              <Icon className="w-4 h-4 text-gray-400" />
            </InputAdornment>
          ) : null,
        }}
        sx={{
          "& .MuiOutlinedInput-root": {
            backgroundColor: "#f9fafb",
            borderRadius: "0.5rem",
            fontSize: "0.875rem",
            color: "#1f2937",
            "& fieldset": { borderColor: "#e5e7eb" },
            "&:hover fieldset": { borderColor: "#e5e7eb" },
            "&.Mui-focused fieldset": { borderColor: "#1CA7A6", borderWidth: "1px", boxShadow: "0 0 0 1px #1CA7A6" },
          },
          "& .MuiOutlinedInput-input": {
            padding: "0.625rem 1rem",
            height: "auto",
          },
          "& .MuiFormHelperText-root": {
            marginLeft: 0,
            marginTop: "0.25rem",
            fontSize: "0.75rem",
            color: "#ef4444",
          }
        }}
        {...props}
      />
    </div>
  );
}
