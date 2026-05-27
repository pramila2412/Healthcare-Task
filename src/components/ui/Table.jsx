import { Table as MuiTable, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material";
import { cn } from "../../utils/cn";

export function Table({ columns, data, className, onRowClick }) {
  return (
    <TableContainer className={cn("rounded-xl", className)} sx={{ boxShadow: 'none', overflowX: 'auto' }}>
      <MuiTable size="small">
        <TableHead>
          <TableRow sx={{ borderBottom: '1px solid #e5e7eb' }}>
            {columns.map((col) => (
              <TableCell
                key={col.key}
                sx={{
                  color: "#6b7280",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  borderBottom: "none",
                  padding: "12px 16px",
                  whiteSpace: "nowrap"
                }}
              >
                {col.label}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((row, rowIndex) => (
            <TableRow
              key={row.id || rowIndex}
              onClick={() => onRowClick?.(row)}
              hover
              sx={{
                cursor: onRowClick ? "pointer" : "default",
                "&:last-child td, &:last-child th": { border: 0 },
                "& td": { borderBottom: "1px solid #f3f4f6" },
              }}
            >
              {columns.map((col) => (
                <TableCell
                  key={col.key}
                  sx={{
                    color: "#374151",
                    fontSize: "0.875rem",
                    padding: "14px 16px",
                    borderBottom: "none",
                    whiteSpace: "nowrap"
                  }}
                >
                  {col.render ? col.render(row[col.key], row) : row[col.key]}
                </TableCell>
              ))}
            </TableRow>
          ))}
          {data.length === 0 && (
            <TableRow>
              <TableCell colSpan={columns.length} align="center" sx={{ py: 6, color: "#9ca3af", borderBottom: "none" }}>
                No data available
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </MuiTable>
    </TableContainer>
  );
}
